import type { ServiceType } from "../generated/prisma/enums";
import { prisma } from "../lib/prisma";

export const ServiceRepository = {
  create: async (data: {
    name: string;
    type: ServiceType;
    providerId: string;
    durationMinutes: number;
  }) => {
    return await prisma.service.create({
      data,
    });
  },
  findServicesByProviderId: async (providerId: string) => {
    return await prisma.service.findMany({ where: { providerId } });
  },
  findServiceById: async (id: string) => {
    return await prisma.service.findUnique({ where: { id } });
  },
  findServicesByType: async (type: ServiceType) => {
    return await prisma.service.findMany({ where: { type } });
  },
};
