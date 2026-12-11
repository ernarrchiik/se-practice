/** Pure availability decision; it never mutates the reported inventory. */
export function checkAvailability(requestedSeats, availableSeats) {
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
