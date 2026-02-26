export interface DateRange {
  checkIn: string; // ISO date: YYYY-MM-DD
  checkOut: string; // ISO date: YYYY-MM-DD
}

export interface DateSelectionResult {
  success: boolean;
  message: string;
  nights?: number;
}

function toDate(value: string): Date {
  return new Date(value + 'T00:00:00');
}

export function selectDates(range: DateRange): DateSelectionResult {
  const { checkIn, checkOut } = range;

  const inDate = toDate(checkIn);
  const outDate = toDate(checkOut);

  if (isNaN(inDate.getTime()) || isNaN(outDate.getTime())) {
    return { success: false, message: 'Invalid date format' };
  }

  if (outDate <= inDate) {
    return { success: false, message: 'Check-out must be after check-in' };
  }

  const MS_PER_NIGHT = 24 * 60 * 60 * 1000;
  const nights = Math.round((outDate.getTime() - inDate.getTime()) / MS_PER_NIGHT);

  if (nights > 30) {
    return { success: false, message: 'Stay cannot be longer than 30 nights' };
  }

  return { success: true, message: 'Dates accepted', nights };
}
