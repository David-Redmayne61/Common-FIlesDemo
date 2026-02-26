import { selectDates, DateRange } from '../common/datePicker';

// Imagine this is "Hotel B"'s booking flow.
// Hotel B handles invalid dates more gracefully and returns a code.
export function bookHotelB(range: DateRange, baseRatePerNight: number): number | 'INVALID_DATES' {
  const result = selectDates(range);

  if (!result.success || !result.nights) {
    return 'INVALID_DATES';
  }

  return result.nights * baseRatePerNight;
}
