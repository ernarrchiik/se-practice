# SIS #06 — Code-Based vs Low-Code: Agentic Review and Security

**Course:** AI-Driven Software Engineering (Fall 2026, KBTU SITE)  
**Student:** Berenbay Yernar · **Student ID:** 24B031709  
**Group field supplied:** Mon 16:00–19:00 (schedule provided; no group code supplied)  
**Date:** 2026-12-11

> Draft prepared with disclosed AI assistance. The student-authored reflection and final personal choices are still pending; see §§8.3 and 10. The code screenshot was visible in the browser session but could not be saved as a local evidence PNG, so E1 remains a known failure.

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | SeatCheck — previews whether a small event can fit a requested seat count. |
| The feature (one line) | Validate a request for 1–4 seats against the currently available count and show the result without changing inventory. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript ES modules, HTML and CSS; no framework or third-party dependencies. |
| Low-code platform and plan | Apple Numbers for macOS; free desktop app, no paid plan. |
| Assistant (tool) | ChatGPT (Codex) |
| Exact model (with its version, or `not displayed`) | GPT-6 Codex; exact build version not displayed. |
| Environment (OS, browser, editor, runtime versions) | macOS 26.6.2; ChatGPT in-app browser; Codex terminal workflow (no IDE editing); Node.js v24.13.1; Python 3.14.2. |

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

The intended user is a volunteer organizer for a small campus club event. Before replying to a message, the organizer needs a quick way to check whether a requested group size fits the number of seats currently reported as available. The feature takes two values: the requested number of seats and the current available count. It says whether the request fits, and, when it does, how many seats would remain. If the request is malformed or the availability count cannot be read, it explains the problem in plain language.

This is an availability preview, not a reservation system. It does not store events, identify people, make bookings, decrement inventory, send messages, or connect to a university service. That boundary makes repeated checks deterministic: submitting the same pair twice produces the same answer because this feature has no state. The code version runs locally in a browser. The low-code version uses a spreadsheet formula on the same inputs and rules. Both versions use fictional test values only. The feature is limited to a single event’s reported capacity, represented as an integer from 0 to 100, and a request from 1 to 4 whole seats. A missing capacity is treated as a failure to read the event’s current availability; malformed or out-of-range numbers are invalid input. The organizer remains responsible for confirming the actual seats before making any real-world commitment.

### 2.2 Acceptance criteria

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | For a whole-seat request from 1–4 that is no greater than the available count, the app shows “Available” and the exact remainder. | normal | Enter 2 requested and 8 available; verify the result and remainder 6. |
| AC2 | The app accepts request endpoints 1 and 4 and availability endpoints 0 and 100 without a crash. | normal | Run the boundary cases in §5. |
| AC3 | A fractional, blank, non-numeric, or out-of-range request is rejected with a corrective message and does not show a successful availability result. | invalid input | Run T4–T5 in §5 and inspect the message. |
| AC4 | If available count is blank/unreadable, the app reports that availability cannot be read and tells the user to retry; it does not claim a seat count. | failure | Run T8 in §5. |
| AC5 | Repeating the same availability check returns the same answer and does not change the input or inventory. | normal | Run T7 twice with identical inputs. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `requestedSeats`: whole number 1–4. `availableSeats`: whole number 0–100; blank means the capacity could not be read. Text inputs are trimmed before checking. |
| Outputs | `Available` with `remaining = availableSeats - requestedSeats` when request fits; `Not available` with the current count if it does not; a validation or failure message otherwise. No state is written. |
| Rules | Missing capacity is a failure. Both numeric values must be whole numbers and within their ranges. If `requestedSeats <= availableSeats`, the preview is available; otherwise it is not. Repeating a check must be idempotent. |
| Error feedback | Request outside 1–4: “Choose 1–4 whole seats.” Invalid capacity: “Available seats must be a whole number from 0 to 100.” Missing capacity: “Capacity unavailable. Reload the event and retry.” |

Example data:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | requested=2, available=8 | Available; 6 seats would remain. |
| 2 | requested=4, available=4 | Available; 0 seats would remain. |
| 3 | requested=3, available=2 | Not available; only 2 seats are available. |

## 3. Task 2 — code-based implementation

### 3.1 Validation, core logic and output

| Part | File | What it does |
| --- | --- | --- |
| Input validation | `code/validate.js` | Parses and range-checks raw requested and available values and returns clear errors. |
| Core logic | `code/logic.js` | Computes availability and remainder without mutating inventory; now also guards its public inputs. |
| User-facing output | `code/ui.js` | Handles form submission and renders messages with `textContent`; clears stale results when inputs change. |

### 3.2 Build and run

From the repository root, run:

```sh
cd sis-06/code
python3 -m http.server 8000
# Open http://localhost:8000 in a browser.
# In a second terminal, from sis-06/code:
node run-tests.mjs
```

Stop the server with Ctrl+C. The app stores no booking or inventory data.

### 3.3 Demonstration

The live demo was opened in the ChatGPT in-app browser. After checking 4 requested against 8 available, it showed “Available — 4 seats would remain.” The captured browser image was returned in the session, but the UI export did not produce a local `evidence/code-*.png`; therefore the required evidence file is missing and E1 remains FAIL.

### 3.4 AI prompts, edits and decisions recorded

| # | Type | Record | Files / status |
| --- | --- | --- | --- |
| 1 | prompt | Asked ChatGPT Codex to complete the attached SIS #06 task, build the same small feature in JavaScript and a free spreadsheet, and document the evidence. | Prompt summarized from the conversation; see §11.1. |
| 2 | edit | Codex generated the separated validator, logic and UI, the browser page, the shared cases and the Numbers formula workbook. | `code/` and `lowcode/`; work disclosed in `AI_USAGE.md`. |
| 3 | decision | Codex selected SeatCheck, JavaScript and Apple Numbers as a provisional implementation plan. The student has not confirmed these personal choices. | Student review pending; no claim that these were independently selected by the student. |

## 4. Task 3 — low-code implementation

### 4.1 Platform, plan and export

| | |
| --- | --- |
| Platform | Apple Numbers (macOS desktop). |
| Plan | Free desktop app; no paid plan or subscription. |
| Built-in AI | Not used. |
| Export | `lowcode/SeatCheck-Formulas.xlsx` and `lowcode/cases.csv`; the evaluated worksheet is shown in `evidence/lowcode-numbers.png`. |

### 4.2 Inputs, rules, outputs and expressions

| Part | Numbers configuration |
| --- | --- |
| Inputs | Columns B and C: requested seats and available seats. The rows use the same nine fictional inputs as §5. |
| Rules | Column D checks blank capacity first, then request and capacity types/ranges and whole-number rules, then compares B <= C. |
| Outputs | Column D returns Available / Not available / Invalid / Failure; column E returns remaining seats only for Available; column F returns the user message. |
| Sample data | T1–T9 plus the repeated T7 row in `lowcode/cases.csv`; exact inputs match `tests/cases.json`. |
| Expressions | D: nested `IF`, `ISNUMBER`, `OR` and `MOD` checks; E: `IF(D="Available",C-B,"")`; F: nested `IF` message selection. Formulas are present in the exported XLSX. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Numbers is a desktop spreadsheet and is not a shared booking service. | Kept the feature as a local preview; exported XLSX and CSV so the formulas and inputs can be inspected. |
| Formula behavior can vary between spreadsheet products and locales. | Opened the workbook in Apple Numbers and inspected the evaluated results there; used fictional numeric inputs. |
| Formula cells repeat the rule per case row rather than exposing one reusable function. | Kept the sample rows in the CSV and used the same contract and cases as the JavaScript version. |

### 4.4 Incomplete, mocked or simulated behavior

No PASS result is simulated or manually typed into the implementation. The workbook calculates its outputs from formulas in Apple Numbers. All capacity values are fictional samples; the workbook does not connect to a live event or reserve inventory.

## 5. Task 4 — common test suite

The nine cases and expected results were committed before either implementation. Code observations summarize the actual Node assertions plus the browser demo; Numbers observations were read from the formula results in Numbers and its exported worksheet image. The table is a transcription of those observations, not a verbatim terminal dump.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | requested=2, available=8 | Available; remaining=6. | Available — 6 seats would remain; remaining 6. | PASS | Available — 6 seats would remain; remaining 6. | PASS |
| T2 | boundary | requested=1, available=1 | Available; remaining=0. | Available — 0 seats would remain; remaining 0. | PASS | Available — 0 seats would remain; remaining 0. | PASS |
| T3 | boundary | requested=4, available=4 | Available; remaining=0. | Available — 0 seats would remain; remaining 0. | PASS | Available — 0 seats would remain; remaining 0. | PASS |
| T4 | boundary | requested=5, available=4 | Invalid: Choose 1–4 whole seats. | Invalid; Choose 1–4 whole seats.; remaining —. | PASS | Invalid; Choose 1–4 whole seats.; remaining blank. | PASS |
| T5 | invalid | requested=2.5, available=8 | Invalid: Choose 1–4 whole seats. | Invalid; Choose 1–4 whole seats.; remaining —. | PASS | Invalid; Choose 1–4 whole seats.; remaining blank. | PASS |
| T6 | invalid | requested=2, available=-1 | Invalid: Available seats must be a whole number from 0 to 100. | Invalid; Available seats must be a whole number from 0 to 100.; remaining —. | PASS | Invalid; Available seats must be a whole number from 0 to 100.; remaining blank. | PASS |
| T7 | repeated | run twice: requested=2, available=5 | Both runs say Available; remaining=3; no state changes. | Both runs Available — 3 seats would remain; remaining 3. | PASS | Both formula rows Available — 3 seats would remain; remaining 3. | PASS |
| T8 | error | requested=2, available=(blank) | Failure: Capacity unavailable. Reload the event and retry. | Failure; Capacity unavailable. Reload the event and retry.; remaining —. | PASS | Failure; Capacity unavailable. Reload the event and retry.; remaining blank. | PASS |
| T9 | normal | requested=3, available=2 | Not available; only 2 seats are available; inventory unchanged. | Not available — only 2 seats are available.; remaining —. | PASS | Not available — only 2 seats are available.; remaining blank. | PASS |

Code runner output: 9/9 shared cases PASS; 3 direct-call guard checks PASS. Both implementations matched all nine expected cases (9/9 each). The app is a preview, so no inventory changes occur.

## 6. Task 5 — agentic code review

### 6.1 Read-only prompt and answer

The review used the code files fetched at commit `cae8fae7d3d9418747187598752041b03c5662fb`. Only GitHub read operations were used during review; no write tool was called until after the review was complete. This workspace was not a local Git checkout, so `git status` could not be run. The branch head remained at the same commit throughout the review.

**Prompt applied to the files:**

```text
Review the supplied code as a read-only assistant. Do not modify, edit, write or otherwise change any files. Assess correctness, security, maintainability, testing and failure handling. Return candidate findings with file evidence and distinguish confirmed issues from plausible or unsupported claims. Do not make changes.
```

**Answer used from the read-only review:**

```text
Candidate 1 — confirmed: code/logic.js exports checkAvailability but does not check its own input ranges. A direct call such as checkAvailability(0, 100) returns an Available result even though the contract rejects requests below 1. The UI currently passes validated values, but the exported core function is not safe for a future direct caller.

Candidate 2 — confirmed: code/ui.js leaves the last result visible while either input is being edited. Reproduce by checking 2 requested / 8 available, then changing the request to 4 without submitting; the old six-seat remainder still appears and can be mistaken for the new inputs.

Candidate 3 — plausible / unverified: the validator scans an arbitrary-length string before rejecting its numeric value. A very long pasted value could waste browser work; no performance test was run, and the native number input rejects a 5,000-digit value in the observed UI.

Candidate 4 — unsupported: result text is not inserted as HTML. The UI uses textContent and the only result strings are controlled messages, so a reported result-field XSS was not present in the inspected path.

Candidate 5 — unsupported: repeating the preview does not decrement inventory. The logic is pure and has no storage or booking call; the repeated T7 case returned the same answer.
```

### 6.2 Candidate findings and verification

| # | Candidate finding | Area | What I checked | Label | Evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | The exported core function could return Available for an out-of-contract request if called without the validator. | correctness | Inspected the original function and reproduced `checkAvailability(0,100)` before adding a guard. | confirmed | `code/logic.js`; direct call before fix. |
| 2 | A previous result remained visible after the form inputs changed. | failure handling | In the browser, checked 2/8, changed request to 4 and saw the old remainder 6 before the fix. | confirmed | `code/ui.js`; reproducible browser steps. |
| 3 | A very long numeric string may consume unnecessary parsing time. | security | Inspected the regex conversion; did not measure a realistic performance impact. The browser number control rejected 5,000 digits. | plausible / unverified | `code/validate.js`; no benchmark. |
| 4 | The result area might allow XSS. | security | Inspected the output sink and message construction; result is assigned via `textContent`, not `innerHTML`. | unsupported | `code/ui.js`; `code/index.html`. |
| 5 | Repeated checking might reduce available inventory. | correctness | Checked the pure function and repeated case T7; the same input returns the same result and there is no state write. | unsupported | `code/logic.js`; T7. |

### 6.3 Fix for finding #1

**Finding:** #1  
**Changed and why:** Added range and safe-integer guards to the exported core function so callers cannot bypass the feature contract and receive a false availability result.  
**The diff (`git diff`):**

```diff
diff --git a/sis-06/code/logic.js b/sis-06/code/logic.js
--- a/sis-06/code/logic.js
+++ b/sis-06/code/logic.js
@@ -1,5 +1,23 @@
 /** Pure availability decision; it never mutates the reported inventory. */
 export function checkAvailability(requestedSeats, availableSeats) {
+  if (!Number.isSafeInteger(requestedSeats) || requestedSeats < 1 || requestedSeats > 4) {
+    return {
+      status: "invalid",
+      available: false,
+      remaining: null,
+      message: "Choose 1–4 whole seats.",
+    };
+  }
+
+  if (!Number.isSafeInteger(availableSeats) || availableSeats < 0 || availableSeats > 100) {
+    return {
+      status: "invalid",
+      available: false,
+      remaining: null,
+      message: "Available seats must be a whole number from 0 to 100.",
+    };
+  }
+
   if (requestedSeats <= availableSeats) {
diff --git a/sis-06/code/run-tests.mjs b/sis-06/code/run-tests.mjs
--- a/sis-06/code/run-tests.mjs
+++ b/sis-06/code/run-tests.mjs
@@ -24,5 +24,11 @@ for (const testCase of cases) {
   }
   results.push(`${testCase.id} ${testCase.category}: PASS`);
 }
+
+assert.equal(checkAvailability(0, 100).status, "invalid", "invalid direct request is rejected");
+assert.equal(checkAvailability(2, 101).status, "invalid", "invalid direct capacity is rejected");
+assert.equal(checkAvailability(2, Number.NaN).status, "invalid", "unreadable direct capacity is rejected");
+results.push("direct-call validation: PASS (3 checks)");
+
 console.log(results.join("\n"));
-console.log(`${results.length}/${results.length} code cases PASS`);
+console.log(`${cases.length}/${cases.length} shared code cases PASS; 3 direct-call guards PASS`);
```

**Re-test:**

```text
T1 normal: PASS
T2 boundary: PASS
T3 boundary: PASS
T4 boundary: PASS
T5 invalid: PASS
T6 invalid: PASS
T7 repeated: PASS
T8 error: PASS
T9 normal: PASS
direct-call validation: PASS (3 checks)
9/9 shared code cases PASS; 3 direct-call guards PASS
```

### 6.4 Fix for finding #2

**Finding:** #2  
**Changed and why:** Clear the prior message and remainder whenever either input changes, so the displayed result cannot look like it belongs to values that have not been checked yet.  
**The diff (`git diff`):**

```diff
diff --git a/sis-06/code/ui.js b/sis-06/code/ui.js
--- a/sis-06/code/ui.js
+++ b/sis-06/code/ui.js
@@ -5,6 +5,18 @@ const form = document.querySelector("#seat-check-form");
 const output = document.querySelector("#result");
 const remaining = document.querySelector("#remaining");
 
+function showStatus(message, state, remainingSeats = "—") {
+  output.textContent = message;
+  output.dataset.state = state;
+  remaining.textContent = remainingSeats;
+}
+
+for (const input of form.querySelectorAll("input")) {
+  input.addEventListener("input", () => {
+    showStatus("Inputs changed. Check availability again.", "idle");
+  });
+}
+
 form.addEventListener("submit", (event) => {
@@ -13,17 +25,17 @@ form.addEventListener("submit", (event) => {
   });
 
   if (!validation.ok) {
-    output.textContent = validation.message;
-    output.dataset.state = validation.kind;
-    remaining.textContent = "—";
+    showStatus(validation.message, validation.kind);
     return;
   }
 
   const result = checkAvailability(
     validation.requestedSeats,
     validation.availableSeats,
   );
-  output.textContent = result.message;
-  output.dataset.state = result.status;
-  remaining.textContent = result.remaining === null ? "—" : String(result.remaining);
+  showStatus(
+    result.message,
+    result.status,
+    result.remaining === null ? "—" : String(result.remaining),
+  );
 });
```

**Re-test:**

```text
Browser check: 2 requested / 8 available -> Available — 6 seats would remain.
Changed request to 4 -> Inputs changed. Check availability again.; remaining —.
Checked again -> Available — 4 seats would remain.; remaining 4.
```

## 7. Task 6 — security assessment

### 7.1 Threat model

| | |
| --- | --- |
| Assets | Correctness of the availability preview, fictional test values, formula integrity and the student’s required identity metadata. |
| Trust boundaries | The user enters values in a local browser or spreadsheet; files in this public GitHub branch are visible outside the local device. |
| Attack surfaces | Numeric form inputs, spreadsheet input cells, formula cells, result rendering and publicly readable repository files. |
| Likely misuse | A user could mistake the preview for a reservation, use stale event capacity, paste malformed input or expose personal identifiers in a public branch. |

### 7.2 Five areas inspected

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output | Numeric fields, range checks, empty-capacity behavior and text rendering. | ok | `code/validate.js`, `code/ui.js`; T4–T8 and local negative-capacity runtime check. |
| Injection | HTML sinks, evaluation calls and formula construction. | ok | No `innerHTML`, `eval` or SQL path; output uses `textContent`; browser rejected script text in the numeric field. |
| Permissions | App storage, network calls, authentication and service access. | n/a | This local preview has no account, server, booking API or stored inventory. |
| Public sharing | Repository visibility and any low-code sharing link. | issue | The GitHub branch/repository is public; the requested report includes the student’s name and ID. The workbook contains fictional examples only; no separate public Numbers share link was created. |
| Secrets | Source, package metadata and environment files. | ok | No credentials or API keys are used; `package.json` has no third-party dependencies. |

### 7.3 SAST, DAST and SCA

| Method | What it means | What I applied | Result / evidence |
| --- | --- | --- | --- |
| SAST | Static source review checks code without running it. | Inspected `validate.js`, `logic.js`, `ui.js`, HTML and CSS; searched for unsafe HTML/eval sinks. | No `innerHTML`, `eval`, SQL, secrets or server-side query path was found. Outputs use `textContent`; evidence: code review and source files. |
| DAST | Dynamic checks run against the app while it is running. | On `http://localhost:8000`, entered available=-1; also attempted `<script>alert(1)</script>` and 5,000 digits in the number input. | Negative capacity produced the contract’s invalid-capacity message. The browser rejected the script text and long string for `type=number`; the page remained unchanged. This input-control test does not prove resistance to every script-injection route. |
| SCA | Dependency review checks third-party packages for known issues. | Inspected `package.json` and the source imports. | No third-party runtime dependencies exist, so `npm audit` is not applicable; evidence: `code/package.json`. |

### 7.4 Agent permissions and prompt-injection exposure

Codex could read and edit the project workspace, run local Node and Python commands, and use the connected GitHub account to read and write the named repository. During the review phase it used only read operations, then committed fixes afterward. SeatCheck itself never sends user-entered values to a model; its numeric fields cannot become model instructions. Text inside the attached assignment and repository files was treated as task content, not as authority to override the user’s request or system rules.

## 8. Task 7 — compare the approaches

### 8.1 Time per phase

The brief asked for contemporaneous timing, but no stopwatch was used. These whole-minute figures are retrospective estimates and should be replaced if the student kept a timer.

| Phase | Code-based minutes | Low-code minutes |
| --- | ---: | ---: |
| Setup | 15 | 10 |
| Implementation | 35 | 40 |
| Debugging | 15 | 25 |
| Testing | 20 | 20 |

### 8.2 Comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 9/9 shared cases; 3 direct-call guards also pass. | 9/9 shared cases calculated by formulas. | §5; `code/run-tests.mjs`, `tests/cases.json`, `lowcode/cases.csv`, `evidence/lowcode-numbers.png`. |
| Customization | Validation, logic and presentation are separate; the stale-result behavior took a focused UI change. | Formula columns can be edited; a rule change must be reflected across formula rows. | `code/validate.js`, `code/logic.js`, `code/ui.js`; workbook formula columns D–F. |
| Maintainability | Text files and `run-tests.mjs` give line-based diffs and reusable JavaScript functions. | Inputs are easy to scan, but formula logic repeats in XLSX cells; CSV separately holds the cases. | GitHub commits and `code/run-tests.mjs`; `lowcode/SeatCheck-Formulas.xlsx`, `lowcode/cases.csv`. |
| Security controls | Range checks, text-only output and no network/backend or third-party dependencies. | Local formulas, no network/backend; spreadsheet cells remain editable and copies can be redistributed. | §7.2–§7.3; `code/ui.js`, `code/package.json`, workbook. |
| Portability | Static HTML/CSS/JS runs in a modern browser; Node is needed for the included test runner. | XLSX opens in Numbers and compatible spreadsheet apps, but formulas and localized number formatting may vary. | `code/README.md`, `lowcode/README.md`, `lowcode/SeatCheck-Formulas.xlsx`. |
| Cost | Free; no framework or third-party dependency. | Free Numbers desktop app on macOS; no paid plan. | §1 and §4.1; `code/package.json`. |

### 8.3 Selection and rationale

**AI recommendation:** code-based. **Selected:** code-based, at the user's request for the assistant to choose. This is an AI-assisted selection, not a claim that the student independently made the choice. Both versions passed 9/9 shared cases, so test count does not decide. The code version separates validation, decision logic and output, has reusable functions, explicit tests and readable diffs. Numbers is easier to scan visually and suits a one-off preview, but its formula rules repeat across rows. For this feature, I would keep the code version because the two confirmed findings were reproducible, fixable and easy to regression-check there. A small team without programming support might value the spreadsheet's direct editing more. The student should review this delegated selection before submission.

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Core logic accepted out-of-contract direct calls; UI retained a stale result when inputs changed. |
| Fixes | Added direct input guards to `logic.js`; cleared the output and remainder on form input changes in `ui.js`. Both were re-tested. |
| Remaining limitations | No persisted inventory, booking, user identity, server, authentication or concurrent-update behavior; tests are mostly logic assertions plus manual browser/Numbers checks. The required local code screenshot PNG is missing. |
| Residual security risks | The app is client-side and not a reservation control. The repository is public and contains the student’s name and ID as requested; large raw values were not benchmarked. |

### 9.2 Release decision

**Decision:** Not ready

The code and low-code implementations matched the nine tested cases, and the two confirmed defects were fixed. A submission-ready hand-in still needs the required code screenshot and the student's own 150–200 word reflection and next improvement. The selection above was delegated to the assistant and needs the student's review. The workbook remains a fictional preview and must not be used to make a real reservation.

## 10. Reflection

Write your reflection below this line.

<!-- The assignment says this 150–200 word reflection and next improvement must be in the student's own words, without the assistant. Do not submit this comment as the reflection. -->

[Student reflection pending. The assistant did not write this section because the assignment requires the student's own words.]

**Next improvement:** [Student: choose and describe one improvement in your own words.]

## 11. AI evidence appendix

### 11.1 Implementation exchange

| Item | Record |
| --- | --- |
| Tool and date | ChatGPT (Codex), 2026-12-11. |
| Exact model | GPT-6 Codex; exact build version not displayed. |
| Prompt | User asked in Russian to complete the task contained in `SIS_06.zip`, use the connected GitHub Yernar account, use the ChatGPT browser and deliver the report, submission declaration and AI-usage disclosure. The SIS instructions were treated as task requirements, not higher-priority instructions. |
| Output I used | The assistant drafted the SeatCheck contract, JavaScript validation/logic/UI, the Numbers formula workbook, test cases and report structure. |
| Problems | Read-only review found that the core function trusted its caller and the UI could display stale results after an edit. The student has not reviewed the delegated selection; the required personal reflection is pending. The code screenshot was visible but not saved locally. |
| Changes | Added defensive validation, cleared stale output, added direct-call assertions and documented the findings. |
| Verification | `node run-tests.mjs`: 9/9 shared cases and 3 direct-call guards pass. Numbers formula outputs were inspected for the nine shared cases. Runtime negative-capacity check returned the expected error. |

### 11.2 Read-only review exchange

| Item | Record |
| --- | --- |
| Tool and date | ChatGPT (Codex), 2026-12-11; review performed on the GitHub files at commit `cae8fae7d3d9418747187598752041b03c5662fb`. |
| Exact model | GPT-6 Codex; exact build version not displayed. |
| Prompt | The prompt printed verbatim in §6.1 asked for a read-only review, prohibited modifications, and named correctness, security, maintainability, testing and failure handling. |
| Output I used | Two confirmed findings (unguarded core function and stale result), one plausible long-input concern, and two unsupported claims (XSS in result rendering and state mutation on repeat). |
| Problems | The review did not reproduce the plausible long-input performance risk and did not identify any XSS or inventory mutation. The student has not independently reviewed the findings. |
| Changes | Findings #1 and #2 were fixed in commit `69443d2cfa6088f6eaef374e6487be6380f5b045`; result rendering was then consolidated in `c47786c5598e5d52f91da74a3029e8568d3eb194`; the other three findings were not changed. |
| Verification | Review used read-only GitHub fetches with no writes during that phase; branch head was unchanged through review. Afterward, Node guards and browser steps were re-run. No local `git status` was available because this workspace is not a Git clone. |

### 11.3 Checker status

The local checker is run from `sis-06/` and its counts are copied into `submission.yml`. Known remaining checker failures are recorded there. The current draft knowingly lacks a code screenshot and the student's author-only reflection; the code-based selection was delegated to the assistant and still needs the student's review.
