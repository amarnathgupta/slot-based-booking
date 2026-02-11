import z from "zod";

export const CreateAvailabilityInputSchema = z.object({
  startTime: z.string(),
  endTime: z.string(),
  dayOfWeek: z.number(),
});
