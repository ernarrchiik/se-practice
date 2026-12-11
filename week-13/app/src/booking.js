export const BOOKINGS = Object.freeze([
  Object.freeze({ id: 'B1', start: 10 * 60, end: 11 * 60 }),
  Object.freeze({ id: 'B2', start: 14 * 60, end: 15 * 60 }),
]);

const MAX_DURATION_MINUTES = 120;

export function checkAvailability({
  start,
  durationMinutes,
  now,
  blocked = false,
  bookings = BOOKINGS,
}) {
  if (!Number.isInteger(start) || start < 0 || start >= 24 * 60 ||
      !Number.isInteger(durationMinutes) || durationMinutes <= 0) {
    return { reasonCode: 'invalid_time' };
  }
  if (!Number.isInteger(now) || start <= now) {
    return { reasonCode: 'past_time' };
  }
  if (durationMinutes > MAX_DURATION_MINUTES) {
    return { reasonCode: 'too_long' };
  }

  const end = start + durationMinutes;
  if (end > 24 * 60) return { reasonCode: 'invalid_time' };
  if (blocked) return { reasonCode: 'room_blocked' };

  const overlap = bookings.some((booking) => start < booking.end && end > booking.start);
  if (overlap) return { reasonCode: 'overlap' };
  return { reasonCode: 'available' };
}

export function feedbackFor(reasonCode, durationMinutes) {
  switch (reasonCode) {
    case 'invalid_time': return 'Enter a valid future start time and a positive duration.';
    case 'past_time': return 'The start time must be in the future.';
    case 'too_long': return `${durationMinutes} minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.`;
    case 'room_blocked': return 'Room A-101 is blocked and cannot be booked.';
    case 'overlap': return 'This time overlaps an existing booking.';
    case 'available': return 'Room A-101 is available for this time.';
    default: return 'The request could not be checked.';
  }
}
