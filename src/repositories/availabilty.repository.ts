import { prisma } from "../lib/prisma";

export const AvailabilityRepository = {
  create: async (data: {
    startTime: string;
    endTime: string;
    dayOfWeek: number;
    serviceId: string;
  }) => {
    return await prisma.availability.create({ data });
  },
  findAvailabilitiesByServiceId: async (serviceId: string) => {
    return await prisma.availability.findMany({ where: { serviceId } });
  },
  findAvailabilityByServiceIdAndDayOfWeek: async (
    serviceId: string,
    dayOfWeek: number,
  ) => {
    return await prisma.availability.findMany({
      where: { serviceId, dayOfWeek },
    });
  },
  findAvailabilityByServiceIdAndDayOfWeek: async (
    serviceId: string,
    dayOfWeek: number,
  ) => {
    return await prisma.availability.findMany({
      where: { serviceId, dayOfWeek },
    });
  },
};
