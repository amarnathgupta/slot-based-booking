import type { Response } from "express";
import {
  dateToDay,
  errorResponse,
  isPastDateTime,
  parseSlotId,
  successResponse,
  validateDateFormat,
  validateTimeFormat,
} from "../../utils";
import {
  AppointmentRepository,
  AvailabilityRepository,
  ServiceRepository,
} from "../../repositories";
import type { AuthRequest } from "../../middlewares";
import { AppointmentStatus } from "../../generated/prisma/enums";
import { prisma } from "../../lib/prisma";

export const createAppointmentController = async (
  req: AuthRequest,
  res: Response,
) => {
  // User cant book their own services appointment
  if (!req.user) return errorResponse(res, "Unauthorized", 401);
  const { slotId } = req.body;
  if (!slotId) return errorResponse(res, "Slot id is required", 400);
  try {
    const { serviceId, date, startTime } = parseSlotId(slotId) as {
      serviceId: string;
      date: string;
      startTime: string;
    };
    if (
      !validateTimeFormat(startTime) ||
      !validateDateFormat(date) ||
      !isPastDateTime(date, startTime)
    )
      return errorResponse(res, "Invalid slot id", 400);

    const service = await ServiceRepository.findServiceById(serviceId);
    if (!service) return errorResponse(res, "Service not found", 404);

    if (service.providerId === req.user.id) {
      return errorResponse(res, "You can't book your own service", 400);
    }

    const availability =
      await AvailabilityRepository.findAvailabilityByServiceIdAndDayOfWeek(
        serviceId,
        dateToDay(date),
      );

    const slot = availability.find((item) => item.startTime === startTime);
    if (!slot) return errorResponse(res, "Slot not found", 404);

    const existingAppointment =
      await AppointmentRepository.findAppointmentBySlotId(slotId);
    if (existingAppointment?.status === AppointmentStatus.BOOKED)
      return errorResponse(res, "Slot already booked", 409);

    const appointment = await AppointmentRepository.create({
      userId: req.user.id,
      serviceId,
      slotId,
      date,
      startTime,
      endTime: slot.endTime,
      status: AppointmentStatus.BOOKED,
    });
    if (!appointment) return errorResponse(res, "Internal server error", 500);
    return successResponse(res, "Appointment created successfully", 201, {
      id: appointment.id,
      slotId: appointment.slotId,
      status: appointment.status,
    });
  } catch (error) {
    const e = error as { code: string };
    if (e.code === "P2002")
      return errorResponse(res, "Slot already booked", 409);
    return errorResponse(res, "Internal server error", 500);
  }
};

export const getAppointmentController = async (
  req: AuthRequest,
  res: Response,
) => {
  if (!req.user) return errorResponse(res, "Unauthorized", 401);
  try {
    const appointments = await prisma.appointment.findMany({
      where: {
        userId: req.user.id,
      },
      select: {
        date: true,
        startTime: true,
        endTime: true,
        status: true,
        service: {
          select: {
            name: true,
            type: true,
          },
        },
      },
    });
    const result = appointments.map((item) => ({
      serviceName: item.service.name,
      type: item.service.type,
      date: item.date,
      startTime: item.startTime,
      endTime: item.endTime,
      status: item.status,
    }));
    return successResponse(res, "Appointments found successfully", 200, result);
  } catch (error) {
    return errorResponse(res, "Internal server error", 500);
  }
};
