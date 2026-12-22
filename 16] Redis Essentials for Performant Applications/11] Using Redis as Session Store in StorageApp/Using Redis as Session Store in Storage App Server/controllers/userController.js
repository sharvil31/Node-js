import User from "../models/userModel.js";
import Directory from "../models/directoryModel.js";
import mongoose, { Types } from "mongoose";
import Session from "../models/sessionModel.js";
import OTP from "../models/otpModel.js";
import redisClient from "../config/redis.js";

export const register = async (req, res, next) => {
  const { name, email, password, otp } = req.body;

  const user = await User.findOne({ email }).lean();

  if (user && user.deleted) {
    return res.status(403).json({
      error: "Your account has been deleted. Contact app admin to recover.",
    });
  }

  const otpRecord = await OTP.findOne({ email, otp });

  if (!otpRecord) {
    return res.status(400).json({ error: "Invalid or Expired OTP!" });
  }

  // delete otp record after register
  await otpRecord.deleteOne();

  const session = await mongoose.startSession();

  try {
    const rootDirId = new Types.ObjectId();
    const userId = new Types.ObjectId();

    // startTransaction()
    session.startTransaction();

    await Directory.insertOne(
      {
        _id: rootDirId,
        name: `root-${email}`,
        parentDirId: null,
        userId,
      },
      { session },
    );

    await User.insertOne(
      {
        _id: userId,
        name,
        email,
        password,
        rootDirId,
      },
      { session },
    );

    // transaction will not commit if error occurs
    session.commitTransaction();

    res.status(201).json({ message: "User Registered" });
  } catch (err) {
    session.abortTransaction();
    console.log(err);
    // field validation error
    if (err.code === 121) {
      res.status(400).json({
        error: "Invalid value, Please enter valid details",
        details: err,
      });
    } else if (err.code === 11000) {
      if (err.keyValue.email) {
        return res.status(409).json({
          error: "User already exists",
          message:
            "A user with this email address already exists. Please try logging in or use a different email.",
        });
      }
    } else {
      next(err);
    }
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({ error: "Invalid Credentials" });
  }

  if (user.deleted) {
    return res.status(403).json({
      error: "Your account has been deleted. Contact app admin to recover.",
    });
  }

  console.log("User:", user);
  console.log("Candidate Password:", password);
  console.log("Stored Password:", user.password);

  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    return res.status(404).json({ error: "Invalid Credentials" });
  }

  // Restricting Multiple Device Access
  // const allSessions = await Session.find({ userId: user.id });

  // if (allSessions.length >= 2) {
  //   await allSessions[0].deleteOne();
  // }

  // setting session in Redis
  const sessionId = crypto.randomUUID();
  const redisKey = `session:${sessionId}`;
  await redisClient.json.set(redisKey, "$", {
    userId: user._id,
    rootDirId: user.rootDirId, // Auto converts to normal id from ObjectId when set in json
  });

  const sessionExpiryTime = 60 * 1000 * 60 * 24 * 7;

  await redisClient.expire(redisKey, sessionExpiryTime / 1000);

  res.cookie("sid", sessionId, {
    httpOnly: true,
    signed: true,
    maxAge: sessionExpiryTime,
  });
  res.json({ message: "logged in" });
};

export const getCurrentUser = async (req, res) => {
  const user = await User.findById(req.user._id).lean();
  res.status(200).json({
    name: user.name,
    email: user.email,
    picture: user.picture,
    role: user.role,
  });
};

export const getAllUsers = async (req, res) => {
  const allUsers = await User.find({ deleted: false }).lean();
  const allSessions = await Session.find().lean();
  const allSessionsUserId = allSessions.map(({ userId }) => userId.toString());
  const allSessionsUserIdSet = new Set(allSessionsUserId);

  const transformedUsers = allUsers.map(({ _id, name, email, role }) => ({
    id: _id,
    name,
    email,
    role,
    isLoggedIn: allSessionsUserIdSet.has(_id.toString()),
  }));
  res.status(200).json(transformedUsers);
};

export const logout = async (req, res) => {
  const { sid } = req.signedCookies;
  await redisClient.del(`session:${sid}`);
  res.clearCookie("sid");
  res.status(204).end();
};

export const logoutUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.userId).lean();
    console.log(user);
    if (user.role === "Admin") {
      return res
        .status(403)
        .json({ error: "You are not authorized to logout this user" });
    }

    await Session.deleteMany({ userId: req.params.userId });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

export const logoutAll = async (req, res) => {
  const { sid } = req.signedCookies;
  const session = await Session.findById(sid);
  await Session.deleteMany({ userId: session.userId });
  res.clearCookie("sid");
  res.status(204).end();
};

// export const deleteUserById = async (req, res, next) => {
//   const { userId } = req.params;
//   const { _id } = req.user;
//   try {
//     console.log(req.user._id)
//     const user = await User.findById(userId).lean();
//     console.log(user);

//     if (userId === _id.toString()) {
//       return res.status(403).json({ error: "You cannot delete yourself" });
//     }

//     if (user.role === "Admin") {
//       return res
//         .status(403)
//         .json({ error: "You are not authorized to delete this user" });
//     }

//     await Session.deleteMany({ userId });
//     await File.deleteMany({ userId });
//     await Directory.deleteMany({ userId });
//     await User.findByIdAndDelete(userId);
//     res.status(204).end();
//   } catch (error) {
//     next(error);
//   }
// };

export const deleteUserById = async (req, res, next) => {
  const { userId } = req.params;
  const { _id } = req.user;
  try {
    const user = await User.findById(userId).lean();

    if (userId === _id.toString()) {
      return res.status(403).json({ error: "You cannot delete yourself" });
    }

    if (user.role === "Admin") {
      return res
        .status(403)
        .json({ error: "You are not authorized to delete this user" });
    }

    await Session.deleteMany({ userId });
    await User.findByIdAndUpdate(userId, { deleted: true });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};
