import { test, expect } from '@playwright/test';
import { bookHotelA } from '../src/features/featureA';

test.describe('Hotel A booking (using shared date picker)', () => {
  test('calculates price for a valid stay', () => {
    const total = bookHotelA(
      { checkIn: '2026-02-01', checkOut: '2026-02-04' },
      100,
    );

    expect(total).toBe(300); // 3 nights * 100
  });

  test('throws for invalid date range', () => {
    expect(() =>
      bookHotelA(
        { checkIn: '2026-02-10', checkOut: '2026-02-08' },
        100,
      ),
    ).toThrow('Hotel A date selection failed: Check-out must be after check-in');
  });
});
