import redisClient from "../config/redis.js";
import User from "../models/userModel.js";

export default async function checkAuth(req, res, next) {
  const { sid } = req.signedCookies;

  if (!sid) {
    res.clearCookie("sid");
    return res.status(401).json({ message: "1 Not logged in!" });
  }

  const session = await redisClient.json.get(`session:${sid}`);

  if (!session) {
    res.clearCookie("sid");
    return res.status(401).json({ message: "2 Not logged in!" });
  }

  // const user = await User.findOne({ _id: session.userId }).lean();
  // if (!user) {
  //   return res.status(401).json({ message: "3 Not logged in!" });
  // }

  // saved extra db call by setting userId and rootDirId in redis
  req.user = { _id: session.userId, rootDirId: session.rootDirId };
  next();
}

export const checkNotRegularUser = (req, res, next) => {
  if (req.user.role !== "User") return next();
  return res
    .status(403)
    .json({ error: "You don't have permission to access users" });
};

export const checkIsAdminUser = (req, res, next) => {
  if (req.user.role === "Admin") return next();
  return res
    .status(403)
    .json({ error: "You don't have permission to delete users" });
};
