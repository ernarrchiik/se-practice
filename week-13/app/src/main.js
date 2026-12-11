import { BOOKINGS, checkAvailability, feedbackFor } from './booking.js';

const form = document.querySelector('#booking-form');
const result = document.querySelector('#result');
const reasonCode = document.querySelector('#reason-code');
const resultMessage = document.querySelector('#result-message');

function toMinutes(value) {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return Number.NaN;
  return Number(match[1]) * 60 + Number(match[2]);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const outcome = checkAvailability({
    start: toMinutes(document.querySelector('#start-time').value),
    durationMinutes: Number(document.querySelector('#duration').value),
    now: toMinutes(document.querySelector('#current-time').value),
    blocked: document.querySelector('#room-blocked').checked,
    bookings: BOOKINGS,
  });

  reasonCode.textContent = outcome.reasonCode;
  resultMessage.textContent = feedbackFor(
    outcome.reasonCode,
    Number(document.querySelector('#duration').value),
  );
  result.hidden = false;
});
