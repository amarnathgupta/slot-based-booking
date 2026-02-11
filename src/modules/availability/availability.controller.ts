import type { Response } from "express";
import {
  dateToDay,
  errorResponse,
  generateSlotId,
  isPastDateTime,
  overlaps,
  successResponse,
  toMinutes,
  validateDateFormat,
  validateSlotDuation,
  validateTimeFormat,
} from "../../utils";
import type { AuthRequest } from "../../middlewares";
import { CreateAvailabilityInputSchema } from "./availability.validation";
import { AvailabilityRepository, ServiceRepository } from "../../repositories";

export const createAvailabilityController = async (
  req: AuthRequest,
  res: Response,
) => {
  if (!req.user) {
    return errorResponse(res, "Unauthorized", 401);
  }
  const serviceId = req.params.serviceId as string;
  const body = req.body;

  const result = CreateAvailabilityInputSchema.safeParse(body);
  if (!result.success) return errorResponse(res, result.error.message, 400);

  const { startTime, endTime, dayOfWeek } = result.data;
  try {
    if (!validateTimeFormat(startTime) || !validateTimeFormat(endTime)) {
      return errorResponse(res, "Invalid time format", 400);
    }
    if (dayOfWeek < 0 || dayOfWeek > 6) {
      return errorResponse(res, "Invalid day of week", 400);
    }
    if (!validateSlotDuation(toMinutes(endTime) - toMinutes(startTime))) {
      return errorResponse(
        res,
        "Minimum duration is 30 minutes and maximum is 2 hours",
        400,
      );
    }

    const service = await ServiceRepository.findServiceById(serviceId);
    if (!service) return errorResponse(res, "Service not found", 404);

    if (service.providerId !== req.user.id) {
      return errorResponse(res, "Unauthorized", 403);
    }

    const existingAvailability =
      await AvailabilityRepository.findAvailabilityByServiceIdAndDayOfWeek(
        serviceId,
        dayOfWeek,
      );

    const hasOverlap = existingAvailability.some((availability) => {
      return overlaps(
        availability.startTime,
        availability.endTime,
        startTime,
        endTime,
      );
    });
    if (hasOverlap) {
      return errorResponse(res, "Availability overlaps", 409);
    }

    const availability = await AvailabilityRepository.create({
      startTime,
      endTime,
      dayOfWeek,
      serviceId,
    });

    return successResponse(res, "Availability created successfully", 201, {
      id: availability.id,
      serviceId: availability.serviceId,
      startTime: availability.startTime,
      endTime: availability.endTime,
      dayOfWeek: availability.dayOfWeek,
    });
  } catch (error) {
    const e = error as { code: string };
    if (e.code === "P2002") {
      return errorResponse(res, "Availability already exists", 409);
    }
    return errorResponse(res, "Internal server error", 500);
  }
};

export const getAvailabilityController = async (
  req: AuthRequest,
  res: Response,
) => {
  if (!req.user) {
    return errorResponse(res, "Unauthorized", 401);
  }
  const date = req.query.date as string;
  if (!date || !validateDateFormat(date) || isPastDateTime(date, "00:00")) {
    return errorResponse(res, "Invalid date or format", 400);
  }
  const serviceId = req.params.serviceId as string;
  try {
    const service = await ServiceRepository.findServiceById(serviceId);
    if (!service) return errorResponse(res, "Service not found", 404);
    const availability =
      await AvailabilityRepository.findAvailabilityByServiceIdAndDayOfWeek(
        serviceId,
        dateToDay(date),
      );

    return successResponse(res, "Availability found successfully", 200, {
      serviceId,
      date,
      slots: availability.map((item) => ({
        slotId: generateSlotId(serviceId, date, item.startTime),
        startTime: item.startTime,
        endTime: item.endTime,
      })),
    });
  } catch (error) {
    return errorResponse(res, "Internal server error", 500);
  }
};
