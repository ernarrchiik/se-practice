import { validateSeatInput } from "./validate.js";
import { checkAvailability } from "./logic.js";

const form = document.querySelector("#seat-check-form");
const output = document.querySelector("#result");
const remaining = document.querySelector("#remaining");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const validation = validateSeatInput({
    requestedSeats: document.querySelector("#requested-seats").value,
    availableSeats: document.querySelector("#available-seats").value,
  });

  if (!validation.ok) {
    output.textContent = validation.message;
    output.dataset.state = validation.kind;
    remaining.textContent = "—";
    return;
  }

  const result = checkAvailability(
    validation.requestedSeats,
    validation.availableSeats,
  );
  output.textContent = result.message;
  output.dataset.state = result.status;
  remaining.textContent = result.remaining === null ? "—" : String(result.remaining);
});
