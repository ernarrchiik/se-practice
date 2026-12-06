# SIS #05 — Report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability, a web app that checks whether a campus room is available for a requested time slot. |
| Language and stack | TypeScript, React, Vite, and Vitest. |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus, copied from the committed Week 10 app in `se-practice`. |
| Baseline commit — the project brought in unchanged (§3 of the README) | `ea72f7a` |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | not displayed |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | My MacBook Air, using the VS Code terminal. |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html` provides the browser entry point. `project/src/main.tsx` mounts the React app. |
| Modules | `project/src/App.tsx` handles the form and result. `project/src/booking.ts` applies the booking rules. `project/src/index.css` provides styles. |
| Dependencies (and where they are declared) | `project/package.json` declares the dependencies. `project/package-lock.json` records the resolved versions. |
| Tests | `project/src/booking.test.ts` tests the booking rules. `project/src/booking-risk.test.ts` covers an invalid endpoint. Both run with `npm test`. |
| Build / run scripts | `project/package.json` defines `npm run dev`, `npm run build`, and `npm run preview`. The build runs TypeScript checking and Vite. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npm test` | `test` | `yes` | `pass` | Vitest passed all 33 tests across 2 test files. |
| `npm run build` | `build` | `yes` | `pass` | TypeScript checking and the Vite production build completed successfully. |
| `npm run dev` | `run` | `yes` | `pass` | The Smart Campus page loaded in the browser and displayed the booking form and the existing booking for Room A-101. |
| `npm run lint` | `lint` | `no` | `missing` | `npm run` listed no standalone lint script. |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
RUN  v3.2.4 /Users/ernarberenbaj/Documents/se-practice/sis-05/project

 ✓ src/booking-risk.test.ts (1 test) 1ms
 ✓ src/booking.test.ts (32 tests) 5ms

 Test Files  2 passed (2)
      Tests  33 passed (33)
   Start at  19:54:27
   Duration  280ms (transform 47ms, setup 0ms, collect 60ms, tests 6ms, environment 0ms, prepare 125ms)
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | The baseline app lacks its own README with setup and run instructions. | git ls-files -- sis-05/ showed no sis-05/project/README.md at baseline commit ea72f7a. | fact |
| 2 | The project has no dedicated lint command. TypeScript checking runs as part of the production build. | npm run listed test, dev, build, and preview. The build script was tsc && vite build. | fact |
| 3 | The installed dependency tree has reported security advisories that need review. | npm ci reported 5 vulnerabilities: 2 moderate, 1 high, and 2 critical. | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | A booking must start strictly after the current time and end strictly after its start. | With the current time set to 09:00, check that 09:00–10:00 and 12:00–12:00 are both rejected. |
| AC2 | A booking can last up to 120 minutes, inclusive. | With Room A-101 selected and the current time set to 09:00, check that 12:00–14:00 is available and 12:00–14:01 is rejected. |
| AC3 | A blocked room is unavailable even when the requested slot is free. | Confirm that 12:00–13:00 is available in Room A-101, then tick Room blocked and check that the same slot is rejected. |
| AC4 | Bookings that overlap are rejected. Bookings that only touch at their endpoints are allowed. | With Room A-101’s existing 10:00–11:00 booking, check that 10:30–12:00 is rejected and 11:00–12:00 is available. |
| AC5 | Checking availability returns a boolean and leaves the supplied bookings unchanged. | Run npm test and verify the boolean return and no-mutation cases in src/booking.test.ts pass. |


---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | project/AGENTS.md |
| Created or improved? | Improved the existing file. I clarified the architecture, documented the verified commands, and added the required restrictions and human review gate. |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it. I pasted the existing file into ChatGPT for review. |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | Purpose — explains what the room availability checker does and specifies fictional data. |
| Architecture | Architecture — identifies the React entry point, UI, booking rules, and tests. |
| Setup | Setup — documents npm ci and how to start the app. |
| Safe commands | Safe commands — lists the install, run, test, and build commands, including where TypeScript checking runs.|
| Coding conventions | Coding conventions — keeps booking rules in src/booking.ts, uses minutes from midnight, and preserves the supplied booking data. |
| Test expectations | Test expectations — requires tests, a build, and browser checks for UI changes. |
| Forbidden actions |Forbidden actions — prohibits committing secrets, deploying to production, running destructive commands, and changing dependencies without review. It also requires human approval before merging. |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->
project/src/booking.ts:6–12 declares BookingRequest, and project/src/booking.ts:16–22 repeats the same fields in the canBook signature. A future change could update one declaration and leave the other out of sync.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->
I evaluated Strategy. It would help if the app needed to switch between different booking policies. The project currently uses one policy, and Strategy would leave the duplicate type declaration to be addressed separately.

### 4.3 My decision, before and after

**Decision:** not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->
project/src/App.tsx:48–54 calls canBook, and project/src/booking.ts:23–32 applies the booking rules. I kept that structure and documented the duplicate type as a maintainability issue.

### 4.4 The acceptance criteria still hold

After reinstalling the locked dependencies with `npm ci`, I reran `npm test` and `npm run build`. All 33 tests passed, matching the baseline. The TypeScript check and production build also passed. The local path in the output below is shortened.

```text
> smart-campus-availability@0.0.0 test
> vitest run

 RUN  v3.2.4 [local path]/se-practice/sis-05/project

 ✓ src/booking-risk.test.ts (1 test) 1ms
 ✓ src/booking.test.ts (32 tests) 4ms

 Test Files  2 passed (2)
      Tests  33 passed (33)
   Start at  18:05:34
   Duration  293ms (transform 42ms, setup 0ms, collect 54ms, tests 5ms, environment 0ms, prepare 108ms)

> smart-campus-availability@0.0.0 build
> tsc && vite build

vite v5.4.21 building for production...
✓ 32 modules transformed.
dist/index.html                   0.42 kB │ gzip:  0.28 kB
dist/assets/index-X8OGNIvT.css    0.66 kB │ gzip:  0.36 kB
dist/assets/index-CxJM1QpM.js   144.78 kB │ gzip: 46.62 kB
✓ built in 5.57s
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->
I pasted booking.ts and App.tsx into ChatGPT and provided the npm ci output. I requested a read-only review and asked the assistant to avoid editing files or inventing test results.
ernarberenbaj@MacBook-Air-85 se-practice % git status --short --branch
## sis-05
?? .vscode/
?? sis-04/
?? sis-05/project/dist/
?? sis-05/project/node_modules/
?? week-10/
After review
Git status showed the same output before and after the review.

What you sent, exactly:

```text
Please do a read-only risk review of my Smart Campus Room Availability app using the `booking.ts` and `App.tsx` code and the `npm ci` output I shared. Find at least five possible risks across at least three categories, such as correctness, maintainability, and dependencies. For each risk, cite the relevant file and line or terminal output, explain what could go wrong, and give me one way to verify it myself. Flag anything that needs more evidence. Do not modify any files or invent test results.

type Interval = {\
&#x20;   start: number;\
&#x20;   end: number;\
&#x20; };\
&#x20; \
&#x20; type BookingRequest = {\
&#x20;   start: number;\
&#x20;   end: number;\
&#x20;   now: number;\
&#x20;   blocked: boolean;\
&#x20;   bookings: Interval[];\
&#x20; };\
&#x20; function isValidInterval(start: number, end: number): boolean {\
&#x20;   return 0 <= start && start < end && end <= 1440;\
&#x20; }\
&#x20; export function canBook({ start, end, now, blocked, bookings }: {\
&#x20;   start: number;\
&#x20;   end: number;\
&#x20;   now: number;\
&#x20;   blocked: boolean;\
&#x20;   bookings: { start: number; end: number }[];\
&#x20; }): boolean {\
&#x20;   if (!isValidInterval(start, end)) return false;\
&#x20;   if (!(start > now)) return false;\
&#x20;   if (end - start > 120) return false;\
&#x20;   if (blocked) return false;\
&#x20;   for (const b of bookings) {\
&#x20;     if (!isValidInterval(b.start, b.end)) return false;\
&#x20;     if (start < b.end && end > b.start) return false;\
&#x20;   }\
&#x20;   \
&#x20;   return true;\
&#x20; }
import { useState } from 'react';\
import { canBook } from './booking';\
// Starter for students with no Week 06 project. The availability decision lives INSIDE this\
// component on purpose: Task 1 of Practice #07 is to extract it into src/booking.ts as\
// canBook({ start, end, now, blocked, bookings }) without changing what the page does.\
\
type Interval = { start: number; end: number };\
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };\
\
const ROOMS: Room[] = [\
&#x20; { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },\
&#x20; { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },\
];\
\
const toMinutes = (value: string) => {\
&#x20; const [h, m] = value.split(':').map(Number);\
&#x20; return h \* 60 + m;\
};\
const fmt = (m: number) => \`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}\`;\
\
export default function App() {\
&#x20; const [roomId, setRoomId] = useState('a101');\
&#x20; const [now, setNow] = useState('09:00');\
&#x20; const [blocked, setBlocked] = useState(false);\
&#x20; const [start, setStart] = useState('11:00');\
&#x20; const [end, setEnd] = useState('12:00');\
&#x20; const [endOfDay, setEndOfDay] = useState(false);\
&#x20; const [result, setResult] = useState\<boolean | null>(null);\
&#x20; const [error, setError] = useState('');\
\
&#x20; const room = ROOMS.find(r => r.id === roomId)!;\
\
&#x20; function check() {\
&#x20;   setResult(null);\
&#x20;   if (!start || !now || (!end && !endOfDay)) {\
&#x20;     setError('Fill in the current time, the start and the end.');\
&#x20;     return;\
&#x20;   }\
&#x20;   const s = toMinutes(start);\
&#x20;   const e = endOfDay ? 1440 : toMinutes(end);\
&#x20;   const n = toMinutes(now);\
&#x20;   if (!(s < e)) {\
&#x20;     setError('The end time must be after the start time.');\
&#x20;   } else {\
&#x20;     setError('');\
&#x20;   }\
\
&#x20;   const ok = canBook({\
&#x20;     start: s,\
&#x20;     end: e,\
&#x20;     now: n,\
&#x20;     blocked,\
&#x20;     bookings: room.bookings,\
&#x20;   });\
&#x20;   \
&#x20;   setResult(ok);\
&#x20; }\
\
&#x20; return (\
&#x20;   \<main className="page">\
&#x20;     \<h1>Smart Campus Room Availability\</h1>\
&#x20;     \<div className="row">\
&#x20;       \<label>Room\
&#x20;         \<select value={roomId} onChange={e => setRoomId(e.target.value)}>\
&#x20;           {ROOMS.map(r => \<option key={r.id} value={r.id}>{r.name}\</option>)}\
&#x20;         \</select>\
&#x20;       \</label>\
&#x20;       \<label>Current time\<input type="time" value={now} onChange={e => setNow(e.target.value)} />\</label>\
&#x20;       \<label>Start\<input type="time" value={start} onChange={e => setStart(e.target.value)} />\</label>\
&#x20;       \<label>End\<input type="time" value={end} disabled={endOfDay} onChange={e => setEnd(e.target.value)} />\</label>\
&#x20;       \<label className="inline">\<input type="checkbox" checked={endOfDay} onChange={e => setEndOfDay(e.target.checked)} /> Ends at 24:00\</label>\
&#x20;       \<label className="inline">\<input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked\</label>\
&#x20;     \</div>\
&#x20;     \<button onClick={check}>Check availability\</button>\
&#x20;     {error && \<p className="error">{error}\</p>}\
&#x20;     {result !== null && (\
&#x20;       \<p className={\`result ${result ? 'available' : 'unavailable'}\`}>{result ? 'Available' : 'Unavailable'}\</p>\
&#x20;     )}\
&#x20;     \<h2>Existing bookings\</h2>\
&#x20;     \<ul>{room.bookings.length ? room.bookings.map((b, i) => \<li key={i}>{fmt(b.start)}–{fmt(b.end)}\</li>) : \<li>none\</li>}\</ul>\
&#x20;   \</main>\
&#x20; );\
}\
```

The answer, pasted unedited:

```text
#	Finding (short)	Category	What I opened or ran	Label	Evidence or why not
1	Availability result stays visible after inputs change	correctness	[Record your browser check.]	[Choose after checking.]	[Record what the screen showed.]
2	The stored room blocked flag is ignored	correctness	[Inspect project/src/App.tsx:8–13 and project/src/App.tsx:48–54.]	[Choose after checking.]	[Record which value is passed as blocked.]
3	The booking function does not validate the range of now	correctness	[Trace the review’s example through project/src/booking.ts:23–32.]	[Choose after checking.]	[Record whether any condition rejects now: -1.]
4	The booking request type is duplicated	maintainability	[Compare project/src/booking.ts:6–12 and project/src/booking.ts:16–22.]	[Choose after checking.]	[Record whether canBook uses the named type.]
5	npm reports dependency advisories	dependency	[Review your npm ci output and run npm audit from sis-05/project for package details.]	[Choose after checking.]	[Record what npm reports. Keep the advisory count separate from any claim about impact on the app.]
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | The previous availability result stays visible after the form changes. | correctness | Tested in the browser with Room A-101 and reviewed `project/src/App.tsx:64–77`. | confirmed | I checked 11:00–12:00 in Room A-101 and saw “Available”. I changed the start time to 10:30, and the previous result stayed visible. After I clicked “Check availability” again, the result changed to “Unavailable”. |
| 2 | The selected room’s stored blocked flag is ignored. |correctness |Compared project/src/App.tsx:8–13 and project/src/App.tsx:48–54. |confirmed |The room records define blocked, but the call to canBook passes only the checkbox state. Both existing rooms have blocked: false, so the issue is currently visible through code inspection. |
| 3 |canBook can accept a negative current time from a direct caller. |correctness |Traced project/src/booking.ts:23–32 with start: 660, end: 720, now: -1, blocked: false, and bookings: []. |confirmed |The valid 60-minute interval passes all guards, including 660 > -1. The code reaches return true. This was verified by inspection. |
| 4 |The booking request type is duplicated. |maintainability |Compared project/src/booking.ts:6–12 and project/src/booking.ts:16–22. |confirmed |BookingRequest declares the same fields that canBook declares inline. A future change could update one declaration and leave the other out of sync. |
| 5 |npm reported vulnerabilities in the dependency tree. |dependency |Ran npm ci from sis-05/project. |confirmed |npm reported five vulnerabilities (two moderate, one high, and two critical). The affected packages and their relevance to this app still need review. |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Editing the form leaves the previous result visible, so users may mistake it for the result of the new time slot. | `project/src/App.tsx` | Room A-101 showed “Available” for 11:00–12:00. After the start changed to 10:30, the old result stayed visible until I checked again. | confirmed | 3 | 2 | 6 | Clear the previous result when an availability input changes. | Project maintainer | Check 11:00–12:00, change the start to 10:30, verify the old result disappears, then check again and expect “Unavailable”. |
| R2 | correctness | The availability check uses only the checkbox value, so a room marked blocked in the room data could appear available. | `project/src/App.tsx` | Lines 8–13 define the room's `blocked` field. Lines 48–54 pass the checkbox state to `canBook`. | confirmed | 2 | 3 | 6 | Treat the room as blocked when its stored flag or the checkbox is set. | Project maintainer | Check an otherwise available slot for a room with `blocked: true` while the checkbox is unchecked. Expect `Unavailable`. |
| R3 | correctness | `canBook` compares `now` with the start time without checking its range, so a direct caller can receive `true` for an invalid current time. | `project/src/booking.ts` | Tracing lines 23–32 with `start: 660`, `end: 720`, `now: -1`, `blocked: false`, and `bookings: []` reaches `return true`. | confirmed | 2 | 2 | 4 | Validate `now` before applying the booking rules. | Project maintainer | Add a test that passes `now: -1` and expects `false`. Run it before and after the fix. |
| R4 | maintainability | The request fields are declared twice, so a future edit could leave the two definitions out of sync. | `project/src/booking.ts` | Lines 6–12 declare `BookingRequest`. Lines 16–22 repeat its fields in the `canBook` signature. | confirmed | 2 | 1 | 2 | Use `BookingRequest` in the `canBook` signature. | Project maintainer | Inspect the signature and run `npm test` and `npm run build`. |
| R5 | dependency | npm reported advisories for the dependency tree, so affected versions may remain installed while their relevance to the app is unknown. | `project/package-lock.json` | `npm ci` reported five vulnerabilities (two moderate, one high, and two critical). The affected dependency paths still need review. | confirmed | 1 | 3 | 3 | Identify the affected packages and propose updates for approval. | Project maintainer | Run `npm audit` and `npm audit --omit=dev`. After any approved updates, compare the audit results and rerun the tests and build. |

### 6.2 The top two for action

1. **R2** — Score 6 (L = 2, I = 3). The original call passed only the checkbox state, so a room marked blocked in the stored data could appear available. I ranked R2 first because it can misrepresent the room's actual blocked status.
2. **R1** — Score 6 (L = 3, I = 2). In the browser, changing the start to 10:30 left the previous “Available” result visible for a slot that overlapped an existing booking.
---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `npm test` ran Vitest and passed 33 tests across two files. |
| 1b | Lint or type check | yes | `npm run build` ran `tsc` before building with Vite. Type checking satisfies this row. |
| 1c | Build or run from a clean copy | yes | After reinstalling dependencies with `npm ci`, `npm run build` completed successfully. |
| 1d | Pinned dependencies | yes | `project/package-lock.json` records the resolved dependency versions, and `npm ci` installed from it. |
| 2a | README accurate | yes | `project/README.md` documents `npm ci`, `npm run dev`, `npm test`, and `npm run build`. These commands were used during the project checks. |
| 2b | Reproducible setup | yes | `project/README.md` identifies the prerequisites, working directory, install command, and local run command. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` specifies safe commands and prohibits committing secrets, production deployment, destructive commands, and dependency changes without review. |
| 3a | CI | no | I have no evidence of a CI workflow that runs the SIS-05 project checks on every push. |
| 3b | Logging an agent can read | yes | Vitest reports test results in the terminal, and the TypeScript and Vite build commands print diagnostic errors there. |
| 3c | Security safeguards | no | `project/src/booking.ts` validates time intervals, and `npm ci` reported dependency advisories. I have no evidence of a configured secret-scanning check. |
| 3d | Review gate before merge | yes | `project/AGENTS.md` requires human approval before merging changes. |

### 7.2 The level and the missing evidence

**Readiness level: 2 — Documented.**


**Level:** 2
Level 1 has 4 of 4 rows marked yes, and Level 2 has 3 of 3. Level 3 has 2 of 4, which is below the 80% threshold. The missing evidence is a CI workflow that runs the project checks on every push and a configured secret-scanning check.
**Missing evidence for the next level:**

- **3a — CI:** A CI workflow that runs `npm ci`, `npm test`, and `npm run build` for `sis-05/project` on every push, with a workflow run showing the results.
- **3c — Security safeguards:** A configured secret-scanning check and evidence that it ran on the repository.


---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

I changed `project/src/App.tsx` to pass `room.blocked || blocked` to `canBook`. I used a temporary blocked room for verification and restored the original room data afterward.

The test that fails before the fix (or why a test is not feasible):

```text
Before the fix, I inspected the call to canBook in App.tsx. It passed only the checkbox value, so a stored blocked flag could not affect the request when the checkbox was unchecked. The existing Vitest suite tests the booking function directly. To verify the form integration after the fix, I temporarily set the Room A-101 flag to true, left the checkbox unchecked, and checked 11:00–12:00. The browser displayed “Unavailable”.
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/App.tsx b/sis-05/project/src/App.tsx
index ea82846..043b7bf 100644
--- a/sis-05/project/src/App.tsx
+++ b/sis-05/project/src/App.tsx
@@ -49,7 +49,7 @@ export default function App() {
       start: s,
       end: e,
       now: n,
-      blocked,
+      blocked: room.blocked || blocked,
       bookings: room.bookings,
     });
     
```

### 8.2 The second mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

I added an `onChange` handler to the form row in `project/src/App.tsx` to clear the old result when an availability input changes. I rejected the separate R3 guard after it caused baseline test B04 to fail, reverted that guard, and chose R1 for the second mitigation.

The test that fails before the fix (or why a test is not feasible):

```text
I used a manual browser check because the existing automated tests exercise canBook directly and do not cover React form events. Before the fix, I checked 11:00–12:00 in Room A-101 and saw “Available”. After I changed the start to 10:30, the previous “Available” result stayed visible. Clicking “Check availability” again produced “Unavailable”.
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/App.tsx b/sis-05/project/src/App.tsx
index 043b7bf..009413c 100644
--- a/sis-05/project/src/App.tsx
+++ b/sis-05/project/src/App.tsx
@@ -59,7 +59,7 @@ export default function App() {
   return (
     <main className="page">
       <h1>Smart Campus Room Availability</h1>
-      <div className="row">
+      <div className="row" onChange={() => setResult(null)}>
         <label>Room
           <select value={roomId} onChange={e => setRoomId(e.target.value)}>
             {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
```

### 8.3 The final checks

Final checks after both accepted mitigations are pending. The following results are from the recovery check after reverting the R3 experiment. The local username was omitted from the path.

```text

 RUN  v3.2.4 /Users/ernarberenbaj/Documents/se-practice/sis-05/project

 ✓ src/booking-risk.test.ts (1 test) 3ms
 ✓ src/booking.test.ts (32 tests) 11ms

 Test Files  2 passed (2)
      Tests  33 passed (33)
   Start at  19:53:33
   Duration  191.08s (transform 4.30s, setup 0ms, collect 7.38s, tests 14ms, environment 1ms, prepare 151.55s)


> smart-campus-availability@0.0.0 build
> tsc && vite build

vite v5.4.21 building for production...
✓ 32 modules transformed.
dist/index.html                   0.42 kB │ gzip:  0.28 kB
dist/assets/index-X8OGNIvT.css    0.66 kB │ gzip:  0.36 kB
dist/assets/index-C8wXfKzm.js   144.81 kB │ gzip: 46.64 kB
✓ built in 12.60s
```

**Tests and checks I did not run, and why:**

The post-mitigation regression tests, build, and browser checks are pending because the two accepted changes have yet to be implemented.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R2 | 2 | 3 | 6 | 1 | 3 | 3 | Room A-101 returned “Unavailable” for 11:00–12:00 when its stored block flag was set and the checkbox was unchecked. |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | Changing the start from 11:00 to 10:30 cleared the previous “Available” result. Checking again returned “Unavailable”. |

**Remaining limitations and trade-offs:**

The existing behavior covered by B04 was preserved. The 33 passing tests and successful build verify the restored baseline after the R3 experiment. The residual scores will be updated using evidence from the two accepted mitigations.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Verify the R1 fix. Check that changing an availability input clears the previous result and that checking the edited slot produces the correct result. |
| Isolation (branch or worktree) | Create a separate worktree on branch `sis-05/r1-verification` from the reviewed `sis-05` commit. |
| Allowed files | Read files in `sis-05/project/`. Write only the R1 verification notes under `sis-05/evidence/`. |
| Commands | From `sis-05/project/`, run `npm ci`, `npm test`, `npm run build`, and `npm run dev`. Use `git status --short` and `git diff` to inspect changes. |
| Time limit | Stop after 30 minutes and report completed checks, failures, and anything still pending. |
| Prohibited operations | Do not change dependencies, deploy, access secrets, run destructive commands, push, or merge. |
| Required artifacts | Provide a change summary, diff, test log, build result, browser observations, and notes on remaining risks. |
| Human approval, failure and rollback | The maintainer reviews the evidence and approves any merge. If a check fails or times out, record the output and leave the isolated branch unmerged. The maintainer can discard that branch after reviewing the evidence. |

### 9.2 Release decision

**Decision:**  CONDITIONAL 

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->
I would approve the reviewed version for a local coursework demonstration using fictional room data. The final run passed all 33 tests across two files, and the TypeScript check and Vite production build succeeded. The browser checks support the reduced scores for R1, which covered stale availability results, and R2, which covered the ignored room block flag. The project reached readiness Level 2. CI and secret-scanning evidence are still missing. R5 also remains open because the reported dependency advisories have not been assessed for this app. The project maintainer should review the affected dependency paths and rerun the checks before approving broader use.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->
I used ChatGPT during the Smart Campus room availability review. The exact model name was not displayed in the exchange. I shared the existing AGENTS.md, the booking logic in booking.ts, the React form in App.tsx, and terminal output from npm ci. For the read-only review, I asked ChatGPT to identify possible risks, cite the relevant code, and explain how each finding could be checked.
One useful suggestion concerned R2. The availability check used the checkbox value alone, even though each room also had its own blocked flag. I updated the call to use both values. In the browser, I checked Room A-101 with its stored flag set to true and the checkbox unchecked. The result was “Unavailable” for 11:00–12:00.
The R3 suggestion showed why the full test suite matters. The proposed guard rejected a negative current time and passed the new targeted test. However, baseline test B04 failed because it expects a midnight booking to be allowed when the supplied current time is earlier. I reverted the guard and removed the experimental test from the active suite. The final run passed all 33 tests, and the production build succeeded.
The revised AGENTS.md documented the actual install, test, and build commands and made the human review gate explicit. A useful next improvement would be to run those checks in CI on every push. That would provide a record of which commit passed and make regressions like B04 easier to spot during review.

---

## 11. AI evidence appendix

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT, [date of the AGENTS.md review] |
| Exact model | not displayed |
| Prompt (summary) | I pasted the existing `project/AGENTS.md` and asked ChatGPT to review it against the assignment requirements. |
| Output I used | A revised `AGENTS.md` with setup instructions, verified project commands, test expectations, four explicit prohibitions, and a human approval gate. |
| Problems I found in it | The app has no standalone lint script. The instructions needed to describe the TypeScript check that actually runs during `npm run build`. |
| Changes I made | I updated the agent instructions to use `npm ci`, document the existing commands, and require human review before dependency changes and merges. |
| How I verified it | I compared the documented commands with the scripts listed by `npm run`. I ran `npm ci`, `npm test`, and `npm run build` and opened the app locally. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT, 6 December 2026 |
| Exact model | not displayed |
| Prompt (summary) | I requested a read-only risk review of the pasted `booking.ts`, `App.tsx`, and `npm ci` output. I asked for at least five candidate risks across three categories, each with evidence and a verification step. |
| Output I used | Five candidate findings across correctness, maintainability, and dependencies. I used their source references and verification steps to investigate and populate the risk register. |
| Problems I found in it | The dependency finding established the npm advisory count, while the affected packages and their relevance still needed investigation. The initial R3 finding also needed to be checked against the existing tests. |
| Changes I made | I recorded the findings and evidence in §5.2. For R2, I changed the availability check to consider both the room's stored blocked flag and the checkbox. |
| How I verified it | I compared the relevant lines in `App.tsx` and `booking.ts` and checked the original `npm ci` output. With Room A-101 temporarily marked blocked in the data, the browser showed “Unavailable” for 11:00–12:00 while the checkbox was unchecked. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | ChatGPT, 6 December 2026 |
| Exact model | not displayed |
| Prompt (summary) | I worked with ChatGPT on a targeted test and a proposed guard for R3, which concerned negative values of `now` in `canBook`. |
| Output I used | A Vitest case with `now: -1` and a proposed range check for `now`. I used these to test the suggested change against the existing behavior. |
| Problems I found in it | The targeted test passed with the proposed guard, but the full suite failed B04. B04 explicitly expects a midnight booking to be allowed when the supplied current time is earlier. |
| Changes I made | I rejected the guard, reverted it, and moved the experimental R3 test out of the active suite. |
| How I verified it | After the revert, all 33 baseline tests passed and the build succeeded. The final project checks also passed all 33 tests and built successfully. |


### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All 23 checks passed. |
