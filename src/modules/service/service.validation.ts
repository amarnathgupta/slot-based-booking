import z from "zod";
import { ServiceType } from "../../generated/prisma/enums";

export const CreateServiceInputSchema = z.object({
  name: z.string(),
  type: z.enum(ServiceType),
  durationMinutes: z.number(),
});

export const ServiceTypeSchema = z.enum(ServiceType);
