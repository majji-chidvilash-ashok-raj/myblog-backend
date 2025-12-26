import express from 'express'
import { registerUser,loginUser,logoutUser } from '../controllers/userController.js'
import { authenticationToken } from '../middleware/Auth.js';


const userRouter = express.Router();

userRouter.post('/register',registerUser);
userRouter.post('/login',loginUser);
userRouter.post("/logout", authenticationToken, logoutUser);

export default userRouter