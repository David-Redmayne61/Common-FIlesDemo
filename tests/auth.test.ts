import { test, expect } from '@playwright/test';
import { selectDates } from '../src/common/datePicker';

test.describe('Shared datePicker.selectDates helper', () => {
  test('accepts a valid date range and calculates nights', () => {
    const result = selectDates({
      checkIn: '2026-02-01',
      checkOut: '2026-02-04',
    });

    expect(result.success).toBe(true);
    expect(result.nights).toBe(3);
  });

  test('rejects a range where check-out is before check-in', () => {
    const result = selectDates({
      checkIn: '2026-02-10',
      checkOut: '2026-02-08',
    });

    expect(result.success).toBe(false);
    expect(result.message).toBe('Check-out must be after check-in');
  });
});
