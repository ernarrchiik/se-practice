import assert from 'node:assert/strict';
import test from 'node:test';
import { BOOKINGS, checkAvailability, feedbackFor } from '../src/booking.js';

const NOW = 9 * 60;
const at = (hour, minute = 0) => hour * 60 + minute;

test('C1: zero duration is invalid_time', () => {
  assert.equal(checkAvailability({ start: at(11, 30), durationMinutes: 0, now: NOW }).reasonCode, 'invalid_time');
});

test('C2: the 120-minute limit is available', () => {
  assert.equal(checkAvailability({ start: at(11, 30), durationMinutes: 120, now: NOW }).reasonCode, 'available');
});

test('C3: 121 minutes is too_long and says the limit', () => {
  const result = checkAvailability({ start: at(11, 30), durationMinutes: 121, now: NOW });
  assert.equal(result.reasonCode, 'too_long');
  assert.equal(
    feedbackFor(result.reasonCode, 121),
    '121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.',
  );
});

test('C4: overlapping booking is unavailable', () => {
  assert.equal(checkAvailability({ start: at(10, 30), durationMinutes: 60, now: NOW }).reasonCode, 'overlap');
});

test('C5: blocked room is unavailable', () => {
  assert.equal(checkAvailability({ start: at(11, 30), durationMinutes: 60, now: NOW, blocked: true }).reasonCode, 'room_blocked');
});

test('C6: an interval adjacent to B2 is available', () => {
  assert.equal(checkAvailability({ start: at(13), durationMinutes: 60, now: NOW }).reasonCode, 'available');
});

test('C7: booking data remains unchanged across C1–C6', () => {
  const before = structuredClone(BOOKINGS);
  const inputs = [
    { start: at(11, 30), durationMinutes: 0, now: NOW },
    { start: at(11, 30), durationMinutes: 120, now: NOW },
    { start: at(11, 30), durationMinutes: 121, now: NOW },
    { start: at(10, 30), durationMinutes: 60, now: NOW },
    { start: at(11, 30), durationMinutes: 60, now: NOW, blocked: true },
    { start: at(13), durationMinutes: 60, now: NOW },
  ];
  for (const input of inputs) checkAvailability(input);
  assert.deepEqual(BOOKINGS, before);
});
