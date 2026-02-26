import { selectDates, DateRange } from '../common/datePicker';

// Imagine this is "Hotel A"'s booking flow.
// Hotel A throws an error if the selected dates are invalid.
export function bookHotelA(range: DateRange, baseRatePerNight: number): number {
  const result = selectDates(range);

  if (!result.success || !result.nights) {
    throw new Error(`Hotel A date selection failed: ${result.message}`);
  }

  return result.nights * baseRatePerNight;
}
