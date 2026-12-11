import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { validateSeatInput } from "./validate.js";
import { checkAvailability } from "./logic.js";

const cases = JSON.parse(await readFile(new URL("../tests/cases.json", import.meta.url), "utf8"));
const results = [];

function run(input) {
  const validation = validateSeatInput(input);
  if (!validation.ok) {
    return { status: validation.kind, message: validation.message };
  }
  return checkAvailability(validation.requestedSeats, validation.availableSeats);
}

for (const testCase of cases) {
  const first = run(testCase.input);
  const actual = testCase.category === "repeated"
    ? (assert.deepEqual(run(testCase.input), first), first)
    : first;
  for (const key of Object.keys(testCase.expected)) {
    assert.equal(actual[key], testCase.expected[key], `${testCase.id}: ${key}`);
  }
  results.push(`${testCase.id} ${testCase.category}: PASS`);
}
console.log(results.join("\n"));
console.log(`${results.length}/${results.length} code cases PASS`);
