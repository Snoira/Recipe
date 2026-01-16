import Express from "express";
import { loginUser } from "../controllers/auth.controller.js";
import { getUser } from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const authRouter = Express.Router();

authRouter.post("/login", loginUser);
authRouter.get("/user", authMiddleware, getUser);

export default authRouter;
