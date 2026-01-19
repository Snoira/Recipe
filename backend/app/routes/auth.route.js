import Express from "express";
import { login, register, logout } from "../controllers/auth.controller.js";
import { getUser, changePassword } from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const authRouter = Express.Router();

authRouter.post("/login", login);
authRouter.post("/register", register);
authRouter.post("/logout", authMiddleware, logout);
authRouter.get("/user", authMiddleware, getUser);
authRouter.post("/user/change-password", authMiddleware, changePassword);

export default authRouter;
