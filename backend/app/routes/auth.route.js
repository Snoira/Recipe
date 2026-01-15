import Express from 'express';
import { loginUser } from '../controllers/auth.controller.js';

const authRouter = Express.Router();

authRouter.post('/login', loginUser);

export default authRouter;
