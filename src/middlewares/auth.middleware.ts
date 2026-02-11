import type { NextFunction, Request, Response } from "express";
import type { Role } from "../generated/prisma/enums";
import { errorResponse } from "../utils";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: Role;
  };
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer "))
    return errorResponse(res, "Unauthorized", 401);

  const token = authHeader.split(" ")[1];
  if (!token) return errorResponse(res, "Unauthorized ", 401);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
    if (typeof decoded !== "object" || decoded === null) {
      return errorResponse(res, "Unauthorized", 401);
    }

    const { id, role } = decoded as Record<string, unknown>;
    if (typeof id !== "string" || typeof role !== "string") {
      return errorResponse(res, "Unauthorized", 401);
    }
    req.user = { id, role: role as Role };
    next();
  } catch (error) {
    return errorResponse(res, "Unauthorized", 401);
  }
};

export function requireRole(role: Role) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (req.user?.role !== role) {
      return errorResponse(res, "Unauthorized", 401);
    }
    next();
  };
}
