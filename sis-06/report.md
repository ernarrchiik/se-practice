# SIS #06 — Report

**Name:** `[ENTER NAME AS IN THE UNIVERSITY REGISTER]`  
**Group:** `[ENTER GROUP CODE]`  
**Date:** 2026-12-11

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | SeatCheck — previews whether a small event can fit a requested seat count. |
| The feature (one line) | Validate a request for 1–4 seats against the currently available count and show the result without changing inventory. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript ES modules, HTML and CSS; no framework or third-party dependencies. |
| Low-code platform and plan | Apple Numbers for macOS, free desktop app; no paid plan. |
| Assistant (tool) | ChatGPT (Codex) |
| Exact model (with its version, or `not displayed`) | GPT-6 Codex; exact build version not displayed. |
| Environment (OS, browser, editor, runtime versions) | macOS 26.6.2; ChatGPT in-app browser; Codex terminal editor workflow; Node.js v24.13.1; Python 3.14.2. |

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

The intended user is a volunteer organizer for a small campus club event. Before replying to a message, the organizer needs a quick way to check whether a requested group size fits the number of seats currently reported as available. The feature takes two values: the requested number of seats and the current available count. It says whether the request fits, and, when it does, how many seats would remain. If the request is malformed or the availability count cannot be read, it explains the problem in plain language.

This is an availability preview, not a reservation system. It does not store events, identify people, make bookings, decrement inventory, send messages, or connect to a university service. That boundary makes repeated checks deterministic: submitting the same pair twice produces the same answer because this feature has no state. The code version runs locally in a browser. The low-code version uses a spreadsheet formula on the same inputs and rules. Both versions use fictional test values only. The feature is limited to a single event's reported capacity, represented as an integer from 0 to 100, and a request from 1 to 4 whole seats. A missing capacity is treated as a failure to read the event's current availability; malformed or out-of-range numbers are invalid input. The organizer remains responsible for confirming the actual seats before making any real-world commitment.

### 2.2 Acceptance criteria

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | For a whole-seat request from 1–4 that is no greater than the available count, the app shows “Available” and the exact remainder. | normal | Enter 2 requested and 8 available; verify the result and remainder 6. |
| AC2 | The app accepts the allowed request endpoints (1 and 4) and available-count endpoints (0 and 100) without a crash. | normal | Run the boundary cases in §5. |
| AC3 | A fractional, blank, non-numeric, or out-of-range request is rejected with a corrective message and does not show a successful availability result. | invalid input | Run the invalid cases in §5. |
| AC4 | If the available count is blank/unreadable, the app reports that availability cannot be read and tells the user to retry; it does not claim a seat count. | failure | Run T8 in §5. |
| AC5 | Repeating the same availability check returns the same answer and does not change the input or inventory. | normal | Run T7 twice with identical inputs. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `requestedSeats`: whole number 1–4. `availableSeats`: whole number 0–100; blank means the capacity could not be read. Text inputs are trimmed before checking. |
| Outputs | `Available` with `remaining = availableSeats - requestedSeats` when request fits; `Not available` with the current count if it does not; a validation or failure message otherwise. No state is written. |
| Rules | Missing capacity is a failure. Both numeric values must be whole numbers and within their ranges. If `requestedSeats <= availableSeats`, the preview is available; otherwise it is not. Repeating a check must be idempotent. |
| Error feedback | Request outside 1–4: “Choose 1–4 whole seats.” Invalid capacity: “Available seats must be a whole number from 0 to 100.” Missing capacity: “Capacity unavailable. Reload the event and retry.” |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | requested=2, available=8 | Available; 6 seats would remain. |
| 2 | requested=4, available=4 | Available; 0 seats would remain. |
| 3 | requested=3, available=2 | Not available; only 2 seats are available. |

## 5. Task 4 — common test suite

These cases and expected results were written before either implementation was built.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | requested=2, available=8 | Available; remaining=6. | NOT RUN — implementation not built yet. | NOT RUN | NOT RUN — implementation not built yet. | NOT RUN |
| T2 | boundary | requested=1, available=1 | Available; remaining=0. | NOT RUN — implementation not built yet. | NOT RUN | NOT RUN — implementation not built yet. | NOT RUN |
| T3 | boundary | requested=4, available=4 | Available; remaining=0. | NOT RUN — implementation not built yet. | NOT RUN | NOT RUN — implementation not built yet. | NOT RUN |
| T4 | boundary | requested=5, available=4 | Invalid: Choose 1–4 whole seats. | NOT RUN — implementation not built yet. | NOT RUN | NOT RUN — implementation not built yet. | NOT RUN |
| T5 | invalid | requested=2.5, available=8 | Invalid: Choose 1–4 whole seats. | NOT RUN — implementation not built yet. | NOT RUN | NOT RUN — implementation not built yet. | NOT RUN |
| T6 | invalid | requested=2, available=-1 | Invalid: Available seats must be a whole number from 0 to 100. | NOT RUN — implementation not built yet. | NOT RUN | NOT RUN — implementation not built yet. | NOT RUN |
| T7 | repeated | run twice: requested=2, available=5 | Both runs say Available; remaining=3; no state changes. | NOT RUN — implementation not built yet. | NOT RUN | NOT RUN — implementation not built yet. | NOT RUN |
| T8 | error | requested=2, available=(blank) | Failure: Capacity unavailable. Reload the event and retry. | NOT RUN — implementation not built yet. | NOT RUN | NOT RUN — implementation not built yet. | NOT RUN |
| T9 | normal | requested=3, available=2 | Not available; only 2 seats are available; inventory unchanged. | NOT RUN — implementation not built yet. | NOT RUN | NOT RUN — implementation not built yet. | NOT RUN |
