import { Router } from "express";
import { loginController, registerController } from "./auth.controllers";

const authRouter = Router();

authRouter.post("/register", registerController);
authRouter.post("/login", loginController);

export default authRouter;
