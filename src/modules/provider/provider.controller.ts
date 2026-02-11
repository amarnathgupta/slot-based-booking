import type { Response } from "express";
import type { AuthRequest } from "../../middlewares";
import {
  errorResponse,
  successResponse,
  validateDateFormat,
} from "../../utils";
import { prisma } from "../../lib/prisma";
import { AppointmentStatus } from "../../generated/prisma/enums";

export const getScheduleController = async (
  req: AuthRequest,
  res: Response,
) => {
  if (!req.user) return errorResponse(res, "Unauthorized", 401);
  const { date } = req.query as { date: string };
  if (!date || !validateDateFormat(date))
    return errorResponse(res, "Date invalid", 400);
  try {
    const services = await prisma.service.findMany({
      where: {
        providerId: req.user.id,
      },
      select: {
        id: true,
        name: true,
        appointments: {
          where: {
            date,
            status: AppointmentStatus.BOOKED,
          },
          select: {
            id: true,
            startTime: true,
            endTime: true,
            status: true,
            user: {
              select: {
                name: true,
              },
            },
          },
          orderBy: {
            startTime: "asc",
          },
        },
      },
    });
    const formatted = {
      date,
      services: services.map((service) => ({
        serviceId: service.id,
        serviceName: service.name,
        appointments: service.appointments.map((appt) => ({
          appointmentId: appt.id,
          userName: appt.user.name,
          startTime: appt.startTime,
          endTime: appt.endTime,
          status: appt.status,
        })),
      })),
    };
    return successResponse(res, "Schedule found successfully", 200, formatted);
  } catch (error) {
    return errorResponse(res, "Internal server error", 500);
  }
};
