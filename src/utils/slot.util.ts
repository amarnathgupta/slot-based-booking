import { validateDateFormat, validateTimeFormat } from "./time.util";

// date format: YYYY-MM-DD | time format: HH:MM
export function generateSlotId(
  serviceId: string,
  date: string,
  startTime: string,
) {
  if (!serviceId) {
    throw new Error("serviceId is required");
  }
  if (!validateDateFormat(date)) {
    throw new Error("date is invalid");
  }
  if (!validateTimeFormat(startTime)) {
    throw new Error("startTime is invalid");
  }
  return `${serviceId}_${date}_${startTime}`;
}

export function parseSlotId(slotId: string) {
  const parts = slotId.split("_");
  if (parts.length !== 3) {
    throw new Error("slotId is invalid");
  }
  const [serviceId, date, startTime] = parts;
  if (!serviceId) {
    throw new Error("serviceId is required");
  }
  if (!validateDateFormat(date)) {
    throw new Error("date is invalid");
  }
  if (!validateTimeFormat(startTime)) {
    throw new Error("startTime is invalid");
  }
  return { serviceId, date, startTime };
}
