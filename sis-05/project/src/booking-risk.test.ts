import { expect, test } from 'vitest';
import { canBook } from './booking';

test('R2 rejects an existing booking with an invalid endpoint', () => {
  expect(canBook({
    start: 660,
    end: 720,
    now: 540,
    blocked: false,
    bookings: [{ start: 600, end: Number.NaN }],
  })).toBe(false);
});
