import type { Request, Response } from "express";
import {
  CreateServiceInputSchema,
  ServiceTypeSchema,
} from "./service.validation";
import {
  errorResponse,
  successResponse,
  validateSlotDuation,
} from "../../utils";
import { ServiceRepository } from "../../repositories";
import type { AuthRequest } from "../../middlewares";
import type { ServiceType } from "../../generated/prisma/enums";

export const createServiceController = async (
  req: AuthRequest,
  res: Response,
) => {
  const body = req.body;
  if (!req.user) {
    return errorResponse(res, "Unauthorized", 401);
  }
  const result = CreateServiceInputSchema.safeParse(body);
  if (!result.success) {
    return errorResponse(res, result.error.message, 400);
  }
  const { name, type, durationMinutes } = result.data;
  try {
    if (!validateSlotDuation(durationMinutes)) {
      return errorResponse(res, "Invalid duration", 400);
    }
    const service = await ServiceRepository.create({
      name,
      type,
      providerId: req.user.id,
      durationMinutes,
    });
    return successResponse(res, "Service created successfully", 201, {
      id: service.id,
      name: service.name,
      type: service.type,
      durationMinutes: service.durationMinutes,
    });
  } catch (error) {
    return errorResponse(res, "Internal server error", 500);
  }
};

export const getServicesController = async (
  req: AuthRequest,
  res: Response,
) => {
  if (!req.user) {
    return errorResponse(res, "Unauthorized", 401);
  }
  const result = ServiceTypeSchema.safeParse(req.query.type);
  if (!result.success) {
    return errorResponse(res, " Invalid service type", 400);
  }
  const type = result.data;
  try {
    const services = await ServiceRepository.findServicesByType(type);
    return successResponse(res, "Services found successfully", 200, services);
  } catch (error) {
    return errorResponse(res, "Internal server error", 500);
  }
};
