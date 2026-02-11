import type { Response } from "express";

export const successResponse = (
  res: Response,
  message: string,
  statusCode: number,
  data?: object | undefined,
) => {
  return res.status(statusCode).json({ message, data });
};

export const errorResponse = (
  res: Response,
  message: string,
  statusCode: number,
) => {
  return res.status(statusCode).json({ message });
};
