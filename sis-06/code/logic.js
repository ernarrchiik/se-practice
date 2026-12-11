/** Pure availability decision; it never mutates the reported inventory. */
export function checkAvailability(requestedSeats, availableSeats) {
  if (!Number.isSafeInteger(requestedSeats) || requestedSeats < 1 || requestedSeats > 4) {
    return {
      status: "invalid",
      available: false,
      remaining: null,
      message: "Choose 1–4 whole seats.",
    };
  }

  if (!Number.isSafeInteger(availableSeats) || availableSeats < 0 || availableSeats > 100) {
    return {
      status: "invalid",
      available: false,
      remaining: null,
      message: "Available seats must be a whole number from 0 to 100.",
    };
  }

  if (requestedSeats <= availableSeats) {
    const remaining = availableSeats - requestedSeats;
    return {
      status: "available",
      available: true,
      remaining,
      message: `Available — ${remaining} seats would remain.`,
    };
  }

  return {
    status: "not-available",
    available: false,
    remaining: null,
    message: `Not available — only ${availableSeats} seats are available.`,
  };
}
