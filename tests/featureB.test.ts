import { test, expect } from '@playwright/test';
import { bookHotelB } from '../src/features/featureB';

test.describe('Hotel B booking (using shared date picker)', () => {
  test('calculates price for a valid stay', () => {
    const totalOrCode = bookHotelB(
      { checkIn: '2026-03-01', checkOut: '2026-03-05' },
      150,
    );

    expect(totalOrCode).toBe(600); // 4 nights * 150
  });

  test('returns a code for invalid date range instead of throwing', () => {
    const totalOrCode = bookHotelB(
      { checkIn: '2026-03-10', checkOut: '2026-03-08' },
      150,
    );

    expect(totalOrCode).toBe('INVALID_DATES');
  });
});
