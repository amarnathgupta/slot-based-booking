import type { Request, Response } from "express";
import { loginInputSchema, RegisterInputSchema } from "./auth.validation";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { errorResponse, successResponse } from "../../utils";
import { UserRepository } from "../../repositories";

export const registerController = async (req: Request, res: Response) => {
  const body = req.body;
  const result = RegisterInputSchema.safeParse(body);
  if (!result.success) return errorResponse(res, result.error.message, 400);
  const { name, email, password, role } = result.data;
  try {
    const passwordHash = await bcrypt.hash(password, 10);

    const user = await UserRepository.create({
      name,
      email,
      passwordHash,
      role,
    });

    return successResponse(
      res,
      `User created successfully with id ${user.id}`,
      201,
    );
  } catch (error: unknown) {
    const e = error as { code: string };
    if (e.code === "P2002") {
      return errorResponse(res, "Email already exists", 409);
    }
    return errorResponse(res, "Something went wrong", 500);
  }
};

export const loginController = async (req: Request, res: Response) => {
  const body = req.body;
  const result = loginInputSchema.safeParse(body);
  if (!result.success) {
    return errorResponse(res, result.error.message, 400);
  }
  const { email, password } = result.data;
  try {
    const user = await UserRepository.findByEmail(email);
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      return errorResponse(res, "Invalid credentials", 401);
    }
    const payload = {
      id: user.id,
      role: user.role,
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
      expiresIn: "1d",
    });
    return successResponse(res, "User logged in successfully", 200, {
      token,
    });
  } catch (error) {
    console.log(error);
    return errorResponse(res, "Internal server error", 500);
  }
};
