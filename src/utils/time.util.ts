// time format: HH:MM
export function validateTimeFormat(time: string) {
  const regex = /^(0[0-9]|1[0-9]|2[0-3]):(00|30)$/;
  return regex.test(time);
}

// time format: HH:MM
export function toMinutes(time: string) {
  const [hour, minute] = time.split(":");
  return parseInt(hour, 10) * 60 + parseInt(minute, 10);
}

// minutes: number
export function toTime(minutes: number) {
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
}

// start/end time format: HH:MM
export function validateBooking(startTime: string, endTime: string) {
  return toMinutes(endTime) > toMinutes(startTime);
}

// time format: HH:MM | minutes: number
export function addMinutes(time: string, minutes: number): string | null {
  const minute = toMinutes(time) + minutes;
  if (minute >= 24 * 60) {
    return null;
  }
  return toTime(minute);
}

export function validateDateFormat(dateString: string) {
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(dateString)) return false;
  const date = new Date(dateString);
  return date.toISOString().slice(0, 10) === dateString;
}

// date format: new Date()
export function dateFormat(date: Date) {
  // YYYY-MM-DD
  return date.toISOString().split("T")[0];
}

// date format: YYYY-MM-DD | time format: HH:MM
export function isPastDateTime(date: string, time: string) {
  const customDate = new Date(`${date}T${time}`);
  const now = new Date();
  return customDate.getTime() < now.getTime();
}

export function overlaps(
  start1: string,
  end1: string,
  start2: string,
  end2: string,
) {
  return (
    toMinutes(start1) < toMinutes(end2) && toMinutes(start2) < toMinutes(end1)
  );
}

export function validateSlotDuation(minutes: number) {
  if (minutes < 30 || minutes > 120) return false;
  return minutes % 30 === 0;
}

export function dateToDay(date: string) {
  const day = new Date(date).getDay();
  return day;
}
