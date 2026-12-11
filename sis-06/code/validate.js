/** Validate the raw values a user enters in the two form fields. */
function toWholeNumber(value) {
  if (typeof value === "number") {
    return Number.isSafeInteger(value) ? value : null;
  }
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!/^-?\d+$/.test(trimmed)) return null;
  const number = Number(trimmed);
  return Number.isSafeInteger(number) ? number : null;
}

export function validateSeatInput(raw) {
  const capacityText = typeof raw?.availableSeats === "string"
    ? raw.availableSeats.trim()
    : raw?.availableSeats;

  if (capacityText === "" || capacityText === null || capacityText === undefined) {
    return {
      ok: false,
      kind: "failure",
      message: "Capacity unavailable. Reload the event and retry.",
    };
  }

  const requestedSeats = toWholeNumber(raw?.requestedSeats);
  if (requestedSeats === null || requestedSeats < 1 || requestedSeats > 4) {
    return {
      ok: false,
      kind: "invalid",
      message: "Choose 1–4 whole seats.",
    };
  }

  const availableSeats = toWholeNumber(capacityText);
  if (availableSeats === null || availableSeats < 0 || availableSeats > 100) {
    return {
      ok: false,
      kind: "invalid",
      message: "Available seats must be a whole number from 0 to 100.",
    };
  }

  return { ok: true, requestedSeats, availableSeats };
}
