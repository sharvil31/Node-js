import express from "express";
import checkAuth, {
  checkIsAdminUser,
  checkNotRegularUser,
} from "../middlewares/authMiddleware.js";
import {
  deleteUserById,
  getAllUsers,
  getCurrentUser,
  login,
  logout,
  logoutAll,
  logoutUserById,
  register,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/user/register", register);
router.post("/user/login", login);
router.get("/user", checkAuth, getCurrentUser);
router.post("/user/logout", logout);
router.post("/user/logout-all", logoutAll);

router.get("/users", checkAuth, checkNotRegularUser, getAllUsers);
router.post(
  "/users/:userId/logout",
  checkAuth,
  checkNotRegularUser,
  logoutUserById,
);
router.delete(
  "/users/:userId/delete",
  checkAuth,
  checkIsAdminUser,
  deleteUserById,
);

export default router;
