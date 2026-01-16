import Express from "express";
import { login, register } from "../controllers/auth.controller.js";
import { getUser } from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const authRouter = Express.Router();

authRouter.post("/login", login);
authRouter.post("/register", register);
authRouter.get("/user", authMiddleware, getUser);

export default authRouter;
