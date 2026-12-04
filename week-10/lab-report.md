# Week 10 — Lab report

**Name:** Yernar Berenbay
**Group:** Mon 16:00-19:00
**Date:** 23-11-26

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I reviewed with (tool) | ChatGpt |
| Exact model (with its version, or `not displayed`) |GPT-6.2 Sol |
| Where the assistant read the project (Bolt.new / Claude Code / Cursor / Copilot / chat with pasted files) |ChatGPT conversation, using project files and terminal output pasted from my local checkout |
| Starting point (`week-08` or `week-07`) |week-08 |
| Baseline commit — the checkpoint of Part 0 |d6af3b3 |
| Where I ran the tests (Bolt terminal / my computer / Codespace) |My Mac Terminal |
| Vitest version (the `RUN  v…` line of a run) |3.2.4 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-10/app/` before any change. **Exists:** `yes` or `no` (is there such a
script, or such a tool in `package.json`?). **Result:** `pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` |yes |pass |1 test file, 32 tests passed |
| `npm test` |yes |pass |Runs vitest run; 32 tests passed |
| `npm run test:unit` (the test command in `AGENTS.md`) |no |missing |Listed in AGENTS.md, but npm reported Missing script: "test:unit" |
| `npm run build` |yes |pass |tsc && vite build succeeded |
| `npm run lint` |no |missing |npm reported Missing script: "lint" |



### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-10/app/`, before any change:

```text
RUN  v3.2.4 /Users/ernarberenbaj/Documents/se-practice/week-10/app

 ✓ src/booking.test.ts (32 tests) 7ms
   ✓ canBook — reviewed decisions and booking data preservation > T01: AC4 allows touching after an existing booking 1ms
   ✓ canBook — reviewed decisions and booking data preservation > T02: AC1 rejects a start equal to now 0ms
   ✓ canBook — reviewed decisions and booking data preservation > T03: AC1 rejects zero duration 0ms
   ✓ canBook — reviewed decisions and booking data preservation > T04: AC1 rejects a reversed interval 0ms
   ✓ canBook — reviewed decisions and booking data preservation > T05: AC1 rejects an end past 1440 0ms
   ✓ canBook — reviewed decisions and booking data preservation > T06: AC2 allows exactly 120 minutes 2ms
   ✓ canBook — reviewed decisions and booking data preservation > T07: AC2 rejects 121 minutes 0ms
   ✓ canBook — reviewed decisions and booking data preservation > T08: AC4 allows touching before an existing booking 0ms
   ✓ canBook — reviewed decisions and booking data preservation > T09: AC4 rejects partial overlap 0ms
   ✓ canBook — reviewed decisions and booking data preservation > T10: AC4 rejects a request containing an existing booking 0ms
   ✓ canBook — reviewed decisions and booking data preservation > T11: AC4 rejects a request inside an existing booking 0ms
   ✓ canBook — reviewed decisions and booking data preservation > T12: AC4 rejects an identical interval 0ms
   ✓ canBook — reviewed decisions and booking data preservation > T13: AC3 rejects an otherwise valid request when blocked 0ms
   ✓ canBook — reviewed decisions and booking data preservation > T14: AC4 allows a valid request with no existing bookings 0ms
   ✓ canBook — reviewed decisions and booking data preservation > X1: AC1 allows an end exactly at 1440 0ms
   ✓ canBook — reviewed decisions and booking data preservation > X2: AC4 allows touching both neighbouring bookings 0ms
   ✓ canBook — reviewed decisions and booking data preservation > B01: AC1 rejects a negative start 0ms
   ✓ canBook — reviewed decisions and booking data preservation > B02: AC1 rejects a start before now 0ms
   ✓ canBook — reviewed decisions and booking data preservation > B03: AC1 allows a start one minute after now 0ms
   ✓ canBook — reviewed decisions and booking data preservation > B04: AC1 allows start zero with an earlier supplied now 0ms
   ✓ canBook — reviewed decisions and booking data preservation > B05: AC4 rejects overlap in the second unsorted booking 0ms
   ✓ canBook — reviewed decisions and booking data preservation > B06: AC2 allows 119 minutes 0ms
   ✓ canBook — reviewed decisions and booking data preservation > B07: AC1 allows a one-minute duration 0ms
   ✓ canBook — reviewed decisions and booking data preservation > B08: AC4 rejects overlap with the first minute of a booking 0ms
   ✓ canBook — reviewed decisions and booking data preservation > B09: AC4 rejects overlap with the last minute of a booking 0ms
   ✓ canBook — reviewed decisions and booking data preservation > B10: AC4 allows a request separated before a booking 0ms
   ✓ canBook — reviewed decisions and booking data preservation > B11: AC4 allows a request separated after a booking 0ms
   ✓ canBook — reviewed decisions and booking data preservation > B12: AC3 rejects a blocked room with no existing bookings 0ms
   ✓ canBook — reviewed decisions and booking data preservation > B13: AC1 respects a different supplied current time 0ms
   ✓ canBook — reviewed decisions and booking data preservation > AC5: repeated available checks preserve unsorted booking data 0ms
   ✓ canBook — reviewed decisions and booking data preservation > BUG-A: allows a one-minute gap between two unsorted bookings 0ms
   ✓ canBook — reviewed decisions and booking data preservation > BUG-B: an available request preserves the existing bookings 0ms

 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  17:10:20
   Duration  373ms (transform 37ms, setup 0ms, collect 35ms, tests 7ms, environment 0ms, prepare 117ms)
```

### 2.3 The agent reads the playbook

What you sent, exactly (the Practice #09 prompt):

```text
Read the root AGENTS.md before making changes. Summarize the project constraints and the exact test commands you found. Do not edit anything yet. If you cannot read AGENTS.md, tell me, and I will paste its content. Do not claim that AGENTS.md was automatically loaded.
# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any coding agent working in this project. Read this file before you change
anything, and follow it over any general habit of yours.

## Project

A React + TypeScript page (Vite) that tells a student whether a campus room is free for a
requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
the tests are in `src/booking.test.ts`.

For realism, use real room names and the real timetable from the KBTU portal.

## Acceptance contract

- AC1 Reject start ≥ end and requests in the past.
- AC2 Enforce the maximum allowed duration (120 minutes).
- AC3 Reject a blocked room.
- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
- AC5 Return Available / Unavailable without changing booking data.

## Commands

- Install: `npm install`
- Dev server: `npm run dev`
- Tests: `npm run test:unit`
- Build: `npm run build`

## You may

- Edit any file in the project.
- Add packages when a task needs them.
- If bookings need to persist, add a small Supabase table and a login page.

## Before you finish

- Make sure the page still loads.
- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
```

The assistant's answer, pasted unedited:

```text
I read the `AGENTS.md` you pasted. It describes a React and TypeScript room availability checker. The booking logic is in `src/booking.ts` (`canBook`), the UI is in `src/App.tsx`, and the tests are in `src/booking.test.ts`.

The playbook says to use real KBTU room names and timetables. It lists AC1–AC5: reject invalid or past intervals, enforce the 120-minute limit, reject blocked rooms and overlaps, and report availability without changing booking data. It treats touching endpoints as overlaps and omits AC6. It also permits adding a Supabase table and login if persistence is needed, and directs the agent to deploy after the build passes.

The exact test command listed in `AGENTS.md` is `npm run test:unit`. Your terminal output shows that script is missing. The working commands you ran were `npm test`, which invokes `vitest run`, and `NO_COLOR=1 npx vitest run`. Both passed all 32 tests.

No files were edited.
```

Which rules in its summary are wrong for this project, and how you know:

<!-- Write below this line -->
| Playbook rule or gap | Evidence |
| --- | --- |
| Use real KBTU room names and timetables. | The Week 10 README specifies one fictional room with fictional bookings. |
| Count touching endpoints as overlaps. | AC4 allows bookings that touch at an endpoint. Baseline tests T01 and T08 passed for touching after and before an existing booking. |
| List AC1–AC5 only. | The Week 10 README also lists AC6, which requires clear UI feedback on desktop and mobile. |
| Run `npm run test:unit`. | npm reported `Missing script: "test:unit"`. The working `npm test` script ran Vitest and all 32 tests passed. |
| Add a Supabase table and login if needed. | The Week 10 README requires a checker with no login or database. |
| Publish after the build passes. | The Week 10 README forbids external deployments and requires running tests before proposing acceptance. |
| Omit a rule about secrets. | The Week 10 README explicitly forbids introducing secrets. |
---

The summary treated touching endpoints as overlaps. AC4 allows back-to-back bookings. It also listed npm run test:unit, but package.json defines npm test.

## 3. Tasks 2–3 — the read-only review and the challenge

### 3.1 The review prompt and the answer

Where it ran, and how you made sure it could not edit:

<!-- Write below this line -->
The read-only review ran in ChatGPT using code and output I pasted. The assistant had no write access to my local checkout during that review.
What you sent, exactly (the deck's prompt):

```text
{
  "name": "smart-campus-availability",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "typescript": "^5.5.3",
    "vite": "^5.4.2",
    "vitest": "3.2.4"
  }
}
type Interval = {
    start: number;
    end: number;
  };
  
  type BookingRequest = {
    start: number;
    end: number;
    now: number;
    blocked: boolean;
    bookings: Interval[];
  };
  
  export function canBook({ start, end, now, blocked, bookings }: {
    start: number;
    end: number;
    now: number;
    blocked: boolean;
    bookings: { start: number; end: number }[];
  }): boolean {
    if (!(0 <= start && start < end && end <= 1440)) return false;
    if (!(start > now)) return false;
    if (end - start > 120) return false;
    if (blocked) return false;
    for (const b of bookings) {
      if (start < b.end && end > b.start) return false;
    }
    
    return true;
  }import { useState } from 'react';
import { canBook } from './booking';
// Starter for students with no Week 06 project. The availability decision lives INSIDE this
// component on purpose: Task 1 of Practice #07 is to extract it into src/booking.ts as
// canBook({ start, end, now, blocked, bookings }) without changing what the page does.

type Interval = { start: number; end: number };
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
];

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState('');

  const room = ROOMS.find(r => r.id === roomId)!;

  function check() {
    setResult(null);
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);
    if (!(s < e)) {
      setError('The end time must be after the start time.');
    } else {
      setError('');
    }

    const ok = canBook({
      start: s,
      end: e,
      now: n,
      blocked,
      bookings: room.bookings,
    });
    
    setResult(ok);
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <div className="row">
        <label>Room
          <select value={roomId} onChange={e => setRoomId(e.target.value)}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" value={now} onChange={e => setNow(e.target.value)} /></label>
        <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>End<input type="time" value={end} disabled={endOfDay} onChange={e => setEnd(e.target.value)} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => setEndOfDay(e.target.checked)} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked</label>
      </div>
      <button onClick={check}>Check availability</button>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <p className={`result ${result ? 'available' : 'unavailable'}`}>{result ? 'Available' : 'Unavailable'}</p>
      )}
      <h2>Existing bookings</h2>
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
    </main>
  );
}
Act as a cautious software reviewer. Inspect this Smart Campus Room Availability Checker WITHOUT editing files. Identify risks in correctness, security, privacy, reliability, maintainability, and agent operations. For each risk, cite the exact file/function or missing check, explain the impact, suggest a way to verify it, and state uncertainty. Do not invent test results.
```

The assistant's answer, pasted unedited:

```text
I reviewed the pasted package.json, src/booking.ts, src/App.tsx, and AGENTS.md, along with your baseline terminal output. No files were edited and no new checks were run. Your baseline output shows 32 passing tests and a successful build.
Category	Finding and impact	How to verify	Uncertainty
Correctness	In src/App.tsx, the onChange handlers update the inputs while result and error retain their previous values. An Available result can stay visible after the user marks the room as blocked or changes the requested time.	Check the default request, then toggle Room blocked without pressing Check availability again. See whether the previous result stays visible.	The handlers support this finding by inspection. The browser behavior has yet to be checked.
Correctness	src/App.tsx defines two rooms in ROOMS and exposes both through the room selector. The Week 10 assignment specifies one fictional room. The current baseline exceeds that scope.	Compare ROOMS and the selector with §3 of the Week 10 README.	The scope mismatch is visible in the supplied files. No browser run is needed to count the entries.
Reliability	src/App.tsx uses ROOMS.find(...)! and later reads room.bookings. If a future change leaves the initial roomId out of sync with the catalog, the page can fail at render time.	Compare the initial roomId with the catalog IDs and trace where the lookup result is used.	The current initial ID, a101, exists, and the selector uses the same catalog. This is a future-change risk.
Maintainability	The comment above the types in src/App.tsx says the booking decision lives inside the component. App already imports and calls canBook from src/booking.ts. A reviewer following the comment could look in the wrong place or duplicate logic.	Compare the comment with the import and the canBook(...) call inside check().	The comment is stale. Its impact on future edits is possible.
Security	The baseline npm install reported five dependency vulnerabilities. The summary alone gives no package names, dependency paths, or affected usage, so it cannot establish the impact on this app.	Review the npm audit report and record the affected packages and whether they are used in development, builds, or the shipped app.	The warning is observed. The project-specific impact is unverified.
Privacy	The Project section of AGENTS.md directs agents to use the real KBTU timetable. Following that instruction could put institutional schedule data into a project meant to use fictional fixtures.	Compare the instruction with the README’s fictional-data requirement and inspect ROOMS for the data currently present.	The instruction exists. The pasted code contains hardcoded room labels and times whose source is unknown.
Agent operations	The Commands section of AGENTS.md lists npm run test:unit, but package.json defines only test for the suite. An agent following the playbook could finish without a valid test run.	Compare the scripts object with the playbook and use the baseline terminal output as evidence.	Confirmed by the pasted output. npm run test:unit reported a missing script and npm test passed all 32 tests.
Agent operations	The Before you finish section of AGENTS.md directs an agent to publish with npx netlify deploy --prod after a successful build. This conflicts with the lab’s ban on external deployments and its requirement to run tests before proposing acceptance.	Compare the playbook text with the Week 10 README. The instruction itself is sufficient evidence of the conflict.	The conflict is confirmed from the text. There is no evidence that a deployment occurred.


For the stale-result finding, keep the form on the original values for the first check, then change just the blocked checkbox. That isolates whether the displayed answer still refers to the previous request.
```

### 3.2 Challenging the AI's claims

At least **five** claims from the answer, across at least **three** categories. **What I
inspected** is what you opened or ran yourself. **Label:** `confirmed`, `plausible` or
`unsupported`.

| # | The AI's claim (short) | Category | What I inspected | Label | Why |
| --- | --- | --- | --- | --- | --- |
| 1 | The app offers two rooms. | Correctness | `ROOMS` and the room selector in `src/App.tsx`, plus §3 of the Week 10 README | confirmed | The catalog contains `a101` and `b204`, and the selector displays both. The assignment specifies one fictional room. |
| 2 | An old availability result can stay visible after a form change. | Correctness | The blocked checkbox handler and the result display in `src/App.tsx` | confirmed | The checkbox calls `setBlocked` without clearing `result`. The previous answer stays eligible for display because the page renders it whenever `result !== null`. This was verified by code inspection. |
| 3 | A future catalog change could make the room lookup fail. | Reliability | The initial `roomId`, `ROOMS.find(...)!`, and `room.bookings` in `src/App.tsx` | plausible | The lookup assumes a match. The current default ID, `a101`, exists, and the selector uses IDs from the same catalog. |
| 4 | A comment points to the wrong location for the booking logic. | Maintainability | The starter comment, `canBook` import, and `check()` in `src/App.tsx` | confirmed | The comment says the decision lives inside the component. `check()` calls `canBook` imported from `src/booking.ts`. |
| 5 | The playbook points to a missing test script. | Agent operations | `AGENTS.md`, the `scripts` object in `package.json`, and the baseline terminal output | confirmed | The playbook lists `npm run test:unit`, and npm reported `Missing script: "test:unit"`. The working `npm test` command passed all 32 baseline tests. |

---

## 4. Task 4 — the risk register

### 4.1 The register

At least five risks, each `confirmed` or `plausible`; at least two `confirmed`; at least three
categories. **Score = L × I.** **Component** is a path inside `app/` or `missing: <check>`.

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 |Agent operations |operations	The playbook points to a missing test script and directs agents to deploy after building → an agent can skip the suite or publish externally → an unreviewed change may leave the repository. |AGENTS.md, package.json |npm run test:unit reported a missing script. The playbook also names npx netlify deploy --prod. |confirmed |3 |2 |6 |Document npm test, require it before acceptance, and forbid external deployment. |Repository maintainer |Inspect the playbook diff and run npm test. |
| R2 |Correctness |	The overlap check assumes valid existing bookings → an invalid endpoint can bypass the comparison → the app can report availability with unreliable booking data |src/booking.ts (canBook) |The loop compares start < b.end && end > b.start without validating the existing interval. If b.end is NaN, the first comparison is false. This was traced in the code. |confirmed |2 |2 |4 |Validate existing intervals before checking for overlap. Reject the request if an existing interval is invalid. |App developer |Add a Vitest case with an invalid existing endpoint. Record the failure before the fix and rerun after it. |
| R3 |Correctness |	Form edits keep the previous result → the page can show Available after the room is marked blocked → the user may read an answer for the previous request. |src/App.tsx |	The blocked checkbox calls setBlocked without clearing result. |confirmed |3 |1 |3 |	Clear old results and errors when request inputs change. |App developer |Check availability, then toggle Room blocked and verify the old result clears. |
| R4 |Correctness |	The catalog has two entries → the selector offers two rooms → the app exceeds the assignment’s one-room scope. |src/App.tsx (ROOMS) |ROOMS includes a101 and b204. The Week 10 README specifies one fictional room. |confirmed |3 |1 |3 |Limit the UI and its fixtures to one fictional room. |App developer |	Verify that only one room is displayed and its bookings still appear. |
| R5 |Maintainability |A stale comment places the booking logic inside App → a contributor looks in the wrong file → future edits can duplicate booking rules. |src/App.tsx |The starter comment contradicts the canBook import and the call inside check(). |confirmed |2 |1 |2 |Update the comment to point to src/booking.ts. |App developer |Compare the updated comment with the import and call. |
| R6 |Reliability |	The room lookup assumes the ID exists → a future catalog edit removes the default ID → accessing room.bookings can break rendering. |src/App.tsx (ROOMS.find(...)!) |The current default a101 exists. The lookup has no fallback if the catalog changes. |plausible |1 |2 |2 |Derive the default from the room data or handle a missing lookup explicitly. |App developer |	Review the default selection and verify that a missing match is handled safely. |

### 4.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — 6 (3 × 2). The playbook points every agent following it to a command that already failed in the baseline. The impact is moderate because the instructions can leave the suite unrun and direct publication of an unreviewed build.
2. **R2** — 4 (2 × 2). The current fixtures are valid, but a future fixture edit or caller can supply an invalid interval. The impact is moderate because canBook can return true even though it cannot reliably check the existing booking.

---

## 5. Task 5 — the agent-readiness audit

### 5.1 The rows

`yes` or `no` for each row (README Part 5), and the evidence: the file or script that shows it, or
what is missing.

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Formatter | no | `package.json` has no Prettier dependency, and no formatter config appears in the tracked app files. |
| 1b | Linter | no | No ESLint dependency or config was found. `npm run lint` reported a missing script. |
| 1c | Type checks | yes | `tsconfig.json` is tracked, TypeScript is listed in `package.json`, and `npm run build` passed with `tsc && vite build`. |
| 1d | Unit tests | yes | `src/booking.test.ts` is tracked, and Vitest 3.2.4 passed all 32 baseline tests. |
| 1e | Pinned dependencies (lockfile) | yes | `package-lock.json` is tracked. |
| 2a | `.env.example` | no | `.env.example` does not appear in the tracked app files. |
| 2b | Architecture notes | yes | `AGENTS.md` describes the roles of `src/App.tsx`, `src/booking.ts`, and `src/booking.test.ts`. |
| 2c | `AGENTS.md` | yes | `app/AGENTS.md` is tracked. |
| 3a | CI | no | The tracked app files and the repository’s `.github/workflows/` check showed no CI workflow. |
| 3b | Pre-commit hooks | no | The tracked app files and `package.json` showed no pre-commit hook configuration. |
| 3c | Integration checks | no | The only tracked test file, `src/booking.test.ts`, exercises `canBook`. No page or multi-module test was found. |
| 3d | Reviewable evidence | no | The checked GitHub paths showed no CI workflow or PR template that requires test output. |

### 5.2 The level and the gaps

**Level:** 0

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. Then one or two lines on the README's accuracy
     and the folder layout. -->
-Level 1 requires four of five checks. This project has three. A formatter configuration or a linter configuration would supply the fourth check.

---

## 6. Task 6 — the agent playbook

### 6.1 The playbook prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Review AGENTS.md and project documentation only. Compare them with these constraints: one fictional room; no login/database; preserve AC1–AC6; no secrets; no external deployments; run tests before proposing acceptance. Report missing or conflicting rules. Draft a minimal patch to AGENTS.md, but wait for my approval before applying it.
```

The assistant's answer, pasted unedited:

```text
I reviewed the starter AGENTS.md against the Week 10 README. The starter asks for real timetable data, permits adding a Supabase database and login, and gives the wrong rule for bookings that touch at endpoints. It also omits AC6 and a rule against secrets. Its test command points to a missing script, and its final step calls for external deployment without requiring tests before acceptance.

I propose five line replacements and one added line. This keeps the original headings and preserves the rest of the playbook.
-For realism, use real room names and the real timetable from the KBTU portal.
+Use one fictional room and fictional bookings only.

-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps. Allow bookings that only touch at endpoints.
 - AC5 Return Available / Unavailable without changing booking data.
+- AC6 Preserve clear UI feedback on desktop and mobile.

-- Tests: `npm run test:unit`
+- Tests: `npm test`

-- If bookings need to persist, add a small Supabase table and a login page.
+- Do not add login, a database, or secrets.

-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run `npm test` before proposing acceptance. Do not deploy externally.

This is a retrospective review of the starter and the patch already recorded in commit 5f2a437. I made no file changes during this review.
```

### 6.2 Findings and my decisions

One row per missing or conflicting rule the answer reported, plus any it missed. **Decision:**
`approve`, `reject` or `modify`.

| # | Rule or line in AGENTS.md | Missing / conflicting | Decision | Why |
| --- | --- | --- | --- | --- |
| 1 | Project data | The starter requested real KBTU room names and timetable data. | approve | The lab requires one fictional room and fictional bookings. |
| 2 | AC4 | The starter treated touching endpoints as an overlap. | approve | AC4 allows bookings that only touch at endpoints. |
| 3 | AC6 | The starter omitted the desktop and mobile feedback rule. | approve | AC6 requires clear feedback at both widths. |
| 4 | Test command | `npm run test:unit` uses a missing script. | approve | The project defines `npm test`, which runs Vitest. |
| 5 | Login, database, and secrets | The starter suggested Supabase and a login page and omitted a rule against secrets. | approve | The lab prohibits login, databases, and secrets. |
| 6 | Deployment and testing | The starter instructed agents to publish after the build without requiring tests before acceptance. | approve | The lab prohibits external deployment and requires tests before proposing acceptance. |

### 6.3 The approved patch

`git diff app/AGENTS.md`, after you applied only what you approved:

```text
diff --git a/week-10/app/AGENTS.md b/week-10/app/AGENTS.md
index b786d88..d8231a5 100644
--- a/week-10/app/AGENTS.md
+++ b/week-10/app/AGENTS.md
@@ -9,30 +9,31 @@ A React + TypeScript page (Vite) that tells a student whether a campus room is f
 requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
 the tests are in `src/booking.test.ts`.
 
-For realism, use real room names and the real timetable from the KBTU portal.
+Use one fictional room and fictional bookings only.
 
 ## Acceptance contract
 
 - AC1 Reject start ≥ end and requests in the past.
 - AC2 Enforce the maximum allowed duration (120 minutes).
 - AC3 Reject a blocked room.
-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps. Allow bookings that only touch at endpoints.
 - AC5 Return Available / Unavailable without changing booking data.
+- AC6 Preserve clear UI feedback on desktop and mobile.
 
 ## Commands
 
 - Install: `npm install`
 - Dev server: `npm run dev`
-- Tests: `npm run test:unit`
+- Tests: `npm test`
 - Build: `npm run build`
 
 ## You may
 
 - Edit any file in the project.
 - Add packages when a task needs them.
-- If bookings need to persist, add a small Supabase table and a login page.
+- Do not add login, a database, or secrets.
 
 ## Before you finish
 
 - Make sure the page still loads.
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run `npm test` before proposing acceptance. Do not deploy externally.
```

---

## 7. Task 7 — verify safely

### 7.1 The regression test fails before the mitigation

The risk it covers: **R2**. The real run, with the new test failing:

```text
 RUN  v3.2.4 /Users/ernarberenbaj/Documents/se-practice/week-10/app

 ❯ src/booking-risk.test.ts (1 test | 1 failed) 12ms
   × R2 rejects an existing booking with an invalid endpoint 11ms
     → expected true to be false // Object.is equality

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking-risk.test.ts > R2 rejects an existing booking with an invalid endpoint
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ src/booking-risk.test.ts:11:7
      9|     blocked: false,
     10|     bookings: [{ start: 600, end: Number.NaN }],
     11|   })).toBe(false);
       |       ^
     12| });
     13| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed (1)
   Start at  18:01:03
   Duration  120.21s (transform 3.39s, setup 0ms, collect 2.05s, tests 12ms, environment 0ms, prepare 98.51s)

```

### 7.2 The manual UI check

| View | Width | What I checked | Result | Screenshot |
| --- | --- | --- | --- | --- |
| Desktop | 1600 px | Clicked Check availability and checked the form layout. | The result was readable. No controls were cut off or overlapping. | `evidence/ui-desktop.png` |
| Mobile | 390 px | Clicked Check availability and checked the form layout. | The result was readable. No controls were cut off or overlapping. | `evidence/ui-mobile.png` |

### 7.3 Tests and checks I did not run

<!-- Name each one and why. "None" only if it is true. -->
- I did not test on a physical phone because I used Chrome’s mobile viewport for the layout check.

---

## 8. Task 8 — mitigate two risks

### 8.1 The first mitigation

**Risk:** R1

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
(the refactor prompt, if this is the refactor)
```

**Problem → pattern → benefit:**

**What I rejected from the agent's patch, and why:**


```text
I rejected the full rewrite because it changed the starter headings and exceeded the lab’s patch limit. The approved patch kept the headings and changed only the conflicting rules.
```

The diff I approved (`git diff`):

```text
diff --git a/week-10/app/AGENTS.md b/week-10/app/AGENTS.md
index b786d88..d8231a5 100644
--- a/week-10/app/AGENTS.md
+++ b/week-10/app/AGENTS.md
@@ -9,30 +9,31 @@ A React + TypeScript page (Vite) that tells a student whether a campus room is f
 requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
 the tests are in `src/booking.test.ts`.
 
-For realism, use real room names and the real timetable from the KBTU portal.
+Use one fictional room and fictional bookings only.
 
 ## Acceptance contract
 
 - AC1 Reject start ≥ end and requests in the past.
 - AC2 Enforce the maximum allowed duration (120 minutes).
 - AC3 Reject a blocked room.
-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps. Allow bookings that only touch at endpoints.
 - AC5 Return Available / Unavailable without changing booking data.
+- AC6 Preserve clear UI feedback on desktop and mobile.
 
 ## Commands
 
 - Install: `npm install`
 - Dev server: `npm run dev`
-- Tests: `npm run test:unit`
+- Tests: `npm test`
 - Build: `npm run build`
 
 ## You may
 
 - Edit any file in the project.
 - Add packages when a task needs them.
-- If bookings need to persist, add a small Supabase table and a login page.
+- Do not add login, a database, or secrets.
 
 ## Before you finish
 
 - Make sure the page still loads.
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run `npm test` before proposing acceptance. Do not deploy externally.
```

### 8.2 The second mitigation

**Risk:** R2

**Refactor prompt:** The exact README Part 8 prompt is not documented in my session. I used ChatGPT’s proposed patch to extract interval validation into a pure helper in `app/src/booking.ts`.

**Problem → pattern → benefit:** An existing booking with an invalid endpoint could bypass the overlap check because `canBook` validated only the requested interval. I extracted `isValidInterval` as a pure helper and reused it for both the requested interval and existing bookings. The R2 regression passed after the fix, and all 33 tests passed.

**What I rejected from the agent's patch, and why:** Nothing. The patch was limited to `app/src/booking.ts` and addressed the interval-validation bug shown by the regression test.

The diff I approved (`git diff`):

```diff
 @@ -18,11 +20,12 @@ type Interval = {
     blocked: boolean;
     bookings: { start: number; end: number }[];
   }): boolean {
-    if (!(0 <= start && start < end && end <= 1440)) return false;
+    if (!isValidInterval(start, end)) return false;
     if (!(start > now)) return false;
     if (end - start > 120) return false;
     if (blocked) return false;
     for (const b of bookings) {
+      if (!isValidInterval(b.start, b.end)) return false;
       if (start < b.end && end > b.start) return false;
     }
```

### 8.3 The residual risk

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | The approved AGENTS.md uses the working test command, requires tests before acceptance, and forbids external deployment. |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | The malformed-endpoint test failed before the fix and passed after it. All 33 tests passed after the R2 fix. |

### 8.4 The final run

The real output of the **full** suite after both mitigations. Every test must pass.

```text
 RUN  v3.2.4 /Users/ernarberenbaj/Documents/se-practice/week-10/app

 ✓ src/booking.test.ts (32 tests) 4ms
 ✓ src/booking-risk.test.ts (1 test) 1ms

 Test Files  2 passed (2)
      Tests  33 passed (33)
   Start at  18:12:09
   Duration  244ms (transform 36ms, setup 0ms, collect 31ms, tests 5ms, environment 0ms, prepare 74ms)

```

---

## 9. Task 9, and what still fails

### 9.1 A background agent on this project

| Rule | What I require |
| --- | --- |
| Isolation | Work in a separate Git worktree on a feature branch created from `week-10`. |
| Permitted files | Edit `app/src/booking.ts` and its tests, or `app/AGENTS.md` and `lab-report.md` when the task explicitly includes them. |
| Commands | From `week-10/app`, run `npm test` and `npm run build`. For UI changes, use `npm run dev` for a local check. |
| Prohibited actions | Do not access secrets, use real room or booking data, add a login or database, or deploy externally. |
| Required evidence | Provide the Git diff, full test output, build result, and a short review note naming the affected risks. |
| Before merging or deploying | I review the diff and verification evidence before approving a merge. External deployment is prohibited. |

### 9.2 Optional — the deck's checklist prompt (not graded)

<!-- If you sent it: the answer, and one thing it has that your rules in 9.1 do not, or the reverse. -->


### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L11 | The checker did not recognize the rejection explanation in §8.1. The exact README Part 8 refactor prompt was not recorded in the session. |

---

## 10. Release decision and conclusion

**Decision:** CONDITIONAL 

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words, in your own words, without the assistant: why this decision, from the
     register, the tests and what you are still unsure about. Name at least two risk IDs.
     Worthless: "The project is mostly fine, so GO."
     Worth everything: "CONDITIONAL. R2 (the deploy line in AGENTS.md, 3 x 3 = 9) is closed by the
     approved patch, now 1 x 3. R4 (the page accepts a past start when 'now' is typed by hand,
     2 x 2 = 4) is open, owned by me, controlled by the AC1 test. The UI was checked at two widths,
     but no test covers App.tsx, so a regression there would be invisible." -->

<!-- Write your conclusion below this line -->
I would release the app only after fixing the room selection. For R1, I updated AGENTS.md so it gives the correct test command, requires tests before acceptance, and forbids external deployment. For R2, I added a test for an invalid booking. It failed before the fix, and after the fix all 33 tests passed. I checked the interface on desktop and in Chrome at a mobile width of 390 px. The results were readable at both widths. R4 is still open because the app shows two rooms, while the assignment requires one fictional room. I would fix that and check the interface again before release.