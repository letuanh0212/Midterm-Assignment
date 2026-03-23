import express from "express";
import { login,register , refreshToken ,logout} from "../controllers/userController.js";
import { protect } from "../middleware/userMiddleware.js";


const userRouter = express.Router();

userRouter.post("/login",login);
userRouter.post("/register",register);

userRouter.post("/refresh-token", refreshToken);
userRouter.post("/logout", protect,logout);

export default userRouter; 