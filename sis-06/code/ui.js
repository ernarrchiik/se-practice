import { validateSeatInput } from "./validate.js";
import { checkAvailability } from "./logic.js";

const form = document.querySelector("#seat-check-form");
const output = document.querySelector("#result");
const remaining = document.querySelector("#remaining");

function showStatus(message, state, remainingSeats = "—") {
  output.textContent = message;
  output.dataset.state = state;
  remaining.textContent = remainingSeats;
}

for (const input of form.querySelectorAll("input")) {
  input.addEventListener("input", () => {
    showStatus("Inputs changed. Check availability again.", "idle");
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const validation = validateSeatInput({
    requestedSeats: document.querySelector("#requested-seats").value,
    availableSeats: document.querySelector("#available-seats").value,
  });

  if (!validation.ok) {
    showStatus(validation.message, validation.kind);
    return;
  }

  const result = checkAvailability(
    validation.requestedSeats,
    validation.availableSeats,
  );
  showStatus(
    result.message,
    result.status,
    result.remaining === null ? "—" : String(result.remaining),
  );
});
