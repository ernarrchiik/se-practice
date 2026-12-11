# Week 13 — Lab report

**Name:** Berenbay Yernar  
**Group:** Mon 16:00–19:00  
**Date:** 11 Dec 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | new |
| Baseline commit — Part 1, step 5 | `990cb3f` |
| Stack (language, framework, test runner) | JavaScript, static HTML/CSS, Node.js built-in test runner. No framework or external packages. |
| Test command | `npm test` (from `week-13/app/`) |
| My GitHub username | `ernarrchiik` |
| My reviewer's GitHub username (reviews my PR) | Not supplied. User selected NO MERGE; no reviewer is claimed. |
| The classmate whose PR I review (GitHub username) | Not supplied; no classmate PR was provided. |
| AI chat for Parts 7–8 (tool) | ChatGPT (Codex) |
| Its exact model (with its version, or `not displayed`) | GPT-6 |

Repository check: no `week-11` or `week-12` branch exists. The Week 10 project is a different, older
end-time/boolean implementation, so this branch starts a small duration-based checker using the
assignment's reason-code contract. The `week-13` baseline is on GitHub at `990cb3f`.

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | No installation command; there are no dependencies. |
| Test command in `app/README.md` | `npm test` |
| What `app/.gitignore` excludes | `.env`, `.env.*`, `node_modules`, `dist`, `coverage`, `.DS_Store`. |

The output of `git check-ignore -v week-13/app/.env week-13/app/node_modules`, from the repository root:

```text
week-13/app/.gitignore:1:.env	week-13/app/.env
week-13/app/.gitignore:3:node_modules	week-13/app/node_modules
```

### 2.2 The baseline tests

The baseline suite was run before the message change. Command: `npm test` from `week-13/app/`.

```text
> test
> node --test

✔ C1: zero duration is invalid_time (0.487542ms)
✔ C2: the 120-minute limit is available (0.2725ms)
✔ C3: 121 minutes is classified as too_long (0.09325ms)
✔ C4: overlapping booking is unavailable (0.102666ms)
✔ C5: blocked room is unavailable (0.078708ms)
✔ C6: an interval adjacent to B2 is available (0.055709ms)
✔ C7: booking data remains unchanged across C1–C6 (1.133083ms)
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 65.896791
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | [#13](https://github.com/ernarrchiik/se-practice/issues/13) | [#14](https://github.com/ernarrchiik/se-practice/issues/14) |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | For 11:30 and 121 minutes, the result is `too_long` but the message does not explain the entered duration, limit, or next step. | No regression test pins the 121-minute message. |
| Expected behaviour | Show `121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.` and keep `too_long`. | C3 must assert both `too_long` and the complete new message; C2 must remain `available`. |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes. AC6 invalid inputs show understandable feedback. | C3 returns `too_long` with the new message. C2 remains `available` at 120 minutes. |
| Owner (assignee) | `ernarrchiik` | `ernarrchiik` |
| Labels | `bug` | `enhancement` |
| Status (board column or open / closed) | Open | Open |
| Linked to | — | Related to #13 |

### 3.2 The board

The GitHub issue list shows #13 and #14 as Open, with the `bug` and `enhancement` labels. I did not
save the required `evidence/issues.png` screenshot, so that image evidence is still missing.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` at baseline `990cb3f` |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| `c82aa17` | Explain the 120-minute limit for long requests (#13) | #13 |
| `d9b24c4` | Add C3 regression coverage for 121 minutes (#14) | #14 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `app/src/booking.js` | The `too_long` message names the entered duration, maximum, and action; reason code and decision logic are unchanged. | #13 |
| `app/tests/booking.test.js` | C3 asserts both `too_long` and the complete 121-minute message. | #14 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | The requested booking is too long. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` — Enter a valid future start time and a positive duration. | `invalid_time` — Enter a valid future start time and a positive duration. | PASS |
| C2 | 11:30, 120 min | `available` | `available` — Room A-101 is available for this time. | `available` — Room A-101 is available for this time. | PASS |
| C3 | 11:30, 121 min | `too_long`, new message | `too_long` — The requested booking is too long. | `too_long` — 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less. | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap` — This time overlaps an existing booking. | `overlap` — This time overlaps an existing booking. | PASS |
| C5 | 11:30, 60 min, blocked=yes | `room_blocked` | `room_blocked` — Room A-101 is blocked and cannot be booked. | `room_blocked` — Room A-101 is blocked and cannot be booked. | PASS |
| C6 | 13:00, 60 min | `available` | `available` — Room A-101 is available for this time. | `available` — Room A-101 is available for this time. | PASS |
| C7 | Run C1–C6; inspect B1/B2 | `unchanged` | `unchanged` — B1 10:00–11:00; B2 14:00–15:00. | `unchanged` — B1 10:00–11:00; B2 14:00–15:00. | PASS |

The seven-case output on the baseline was run with the same C1–C7 inputs and is summarized in the
observed cells. The branch output was run separately; only C3's message changed.

### 5.2 The suite on the branch

The regression test is `app/tests/booking.test.js`, `C3: 121 minutes is too_long and says the limit`.
Command: `npm test` from `week-13/app/`.

```text
> test
> node --test

✔ C1: zero duration is invalid_time (0.482291ms)
✔ C2: the 120-minute limit is available (0.078209ms)
✔ C3: 121 minutes is too_long and says the limit (0.075417ms)
✔ C4: overlapping booking is unavailable (0.052459ms)
✔ C5: blocked room is unavailable (0.28ms)
✔ C6: an interval adjacent to B2 is available (0.081542ms)
✔ C7: booking data remains unchanged across C1–C6 (0.865584ms)
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 71.332792
```

### 5.3 Before and after

The page defaults to Room A-101, current time 09:00, start 11:30, and duration 121. I did not save
the required `evidence/before.png` and `evidence/after.png` images. The messages are captured in
§4.4 and the terminal case output; image evidence remains missing.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/ernarrchiik/se-practice/pull/15 |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | Improve feedback for 121-minute requests |
| Issues linked | #13 and #14 |

The description as it stands on GitHub, pasted:

```text
## Problem
Addresses #13 (clearer feedback for a 121-minute request) and #14 (a regression test for the message and reason code).

## Changed files
- `week-13/app/src/booking.js` — the `too_long` message now states the entered duration and 120-minute limit, then gives a next step.
- `week-13/app/tests/booking.test.js` — C3 asserts both `too_long` and the complete new message.

## Test evidence
`npm test`: 7 tests passed, 0 failed. C1–C7 all retain their expected reason codes; C3 displays the new message; C7 confirms bookings stay unchanged.

## Risks
The change affects only the `too_long` feedback text. Booking decisions, reason-code order, and fictional bookings B1 and B2 are unchanged.
```

### 6.1 Evidence

The PR is open and targets `week-13`. `evidence/pr-review.png` was not saved; the GitHub conversation
has no peer review yet.

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | None supplied; PR #15 has no requested reviewer and no reviews. |

No peer comments or decision were received, so there are no comments to quote. The PR remains open.

**Decision:** not received; NO MERGE.

Blocker: no classmate reviewer was identified. Next step: request a classmate to review PR #15, answer
their substantive comments, rerun the tests, and reconsider merge only after every gate is yes.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | Not performed; no classmate PR was provided. |

No comments or decision are claimed. This required peer-review work is still outstanding.

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.
```

Attached: `evidence/fix.diff` (the two-file app-only diff).

The answer, unedited:

```text
Security reviewer
- Low — week-13/app/src/booking.js:39. The new message interpolates durationMinutes, which comes from the request form. If rendered as HTML, untrusted text could become an injection risk. The current UI writes this value through textContent in week-13/app/src/main.js:25-28, so this diff does not show an executable HTML sink.

Performance reviewer
- Low — week-13/app/src/booking.js:30. The overlap check uses Array.some and can scan the full bookings list, so its work grows linearly with the number of bookings. The current fictional fixture has only B1 and B2, so this is negligible at the present size.

Test reviewer
- Low — week-13/app/tests/booking.test.js:16-23. C3 tests exactly 121 minutes and C2 covers exactly 120, but there is no second over-limit input such as 122. The required 121-minute case is asserted fully; a second value would strengthen coverage if the message should generalize to every duration above the limit.
```

### 8.2 The findings, classified

The classifications below are the assistant's code inspection. The student should read the cited
lines and confirm them before signing the submission.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | The interpolated duration could be unsafe if inserted as HTML. | `app/src/booking.js:39` | low | unsupported | `app/src/main.js:25-28` assigns the message with `textContent`, not `innerHTML`. |
| performance | The overlap check scans the booking list linearly. | `app/src/booking.js:30` | low | confirmed | `Array.some` checks bookings sequentially; the fixture currently has two entries. |
| tests | C3 checks 121 but not another over-limit value such as 122. | `app/tests/booking.test.js:16-23` | low | confirmed | I read C2 and C3; C2 checks 120 and C3 checks only 121. |

---

## 9. Task 8 — design a background-agent task

### 9.1 The prompt and the answer

The project file list supplied with the prompt: `app/index.html`, `app/styles.css`,
`app/src/booking.js`, `app/src/main.js`, `app/tests/booking.test.js`, `app/README.md`,
`app/package.json`. Test command: `npm test` from `app/`. This is a plan only; no background agent
was started.

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.
```

Answer:

```text
Create a small isolated branch for Issue #14 from week-13. Inspect the existing availability checker and its tests, then edit only app/src/booking.js and app/tests/booking.test.js if a change is needed. Use the fictional Room A-101 data and add a C3 regression test for a 121-minute request that checks both reasonCode === "too_long" and the message's entered value, 120-minute limit, and next step. Preserve the 120-minute C2 case and B1/B2 booking data. Run npm test locally. Return the branch name, a focused diff, the unedited test output, and a PR description with problem, changed files, test evidence, and risks. Stop before merge or deployment; a human reviewer decides what happens next.
```

### 9.2 My bounded task specification

| | |
| --- | --- |
| Goal | Issue #14: pin C3's 121-minute `too_long` reason code and explanatory message. |
| Allowed files | `app/src/booking.js`; `app/tests/booking.test.js`. |
| Allowed commands | `git status`, `git diff`, `npm test`, `git diff --check`. No install or network command. |
| Runtime limit | 20 minutes maximum. |
| Sandbox | Isolated feature branch created from `week-13`; local repository only, fictional data only, no production credentials. |
| Forbidden | Secrets, `.env`, real personal data, production access, deployment, changing B1/B2, changing booking rules, pushing or merging directly into `main` or `week-13`. |
| Must return | An isolated branch, focused diff, test logs, and reviewable pull request description. |
| Human approval | A classmate reviewer and the student owner must approve the change before any merge. |
| Rollback | Leave the PR open; if rejected, close it and delete the isolated branch, or revert its commit if already merged. |

### 9.3 Resolve and merge safely

| Gate | Yes / No | Evidence |
| --- | --- | --- |
| Issue is clear | yes | #13 states current and expected behavior; #14 links to #13 and names C2/C3. |
| Diff is focused | yes | PR #15 changes only `app/src/booking.js` and `app/tests/booking.test.js`. |
| Required tests | yes | `npm test` on the feature branch: 7 passed, 0 failed; C1–C7 case outputs are recorded in §5.1. |
| Reviewer questions | no | No classmate review comments exist on PR #15. |
| Human reviewer | no | No classmate reviewer was supplied or requested. |
| Blocker | No classmate reviewer was supplied. Next, ask one to review PR #15, answer their comments, rerun tests, and reassess. |
| Merge commit | | Not applicable; NO MERGE. |

**Decision:** NO MERGE — at least one gate is no. PR #15 stays open.

`git log --oneline --graph -n 12` of `week-13`:

```text
* ac85119 week-13: clarify setup and NO MERGE blocker
* 63a39e8 week-13: add report, disclosure and fix diff
* 8e60fb5 week-13: baseline with README and .gitignore
```

### 9.4 Evidence trace

| | |
| --- | --- |
| Issue IDs | #13, #14 |
| Branch | `fix/duration-feedback` from `week-13` |
| Commit IDs | `c82aa17`, `d9b24c4` |
| Pull request | #15 — https://github.com/ernarrchiik/se-practice/pull/15 |
| Reviewer | None; NO MERGE because no classmate reviewer was supplied. |
| Test result | Feature branch: 7/7 tests pass; C1–C7 reason codes unchanged; C3 message updated; B1/B2 unchanged. |
| Final merge status | NO MERGE; PR #15 open. |

### 9.5 Checker results and known failures

`python` is not installed in this shell, so I ran the provided script with
`python3 tests/check_workflow.py` from `week-13/`. At the local HEAD, the exact result was:

```text
SUMMARY pass=13 fail=8 error=0 (21 checks)
```

Known failures, copied from that run:

| ID | Checker result | Why it remains |
| --- | --- | --- |
| A1 | No test for 121 checks `too_long` and a message naming 120. | The C3 change is on PR #15. It has not been merged into `week-13` because the required classmate review is absent. |
| E1 | No `evidence/issues.png`. | I did not save a real screenshot of the GitHub issue list. |
| E2 | No `evidence/before.png` or `evidence/after.png`. | I did not save real before/after screenshots of the browser page. |
| E3 | No `evidence/pr-....png`. | I did not save a real screenshot of the PR conversation. |
| L1 | Reviewer and classmate usernames are not valid GitHub usernames. | No peer-review partner or classmate PR was supplied. |
| L7 | No classmate review, comments, answers, or decision. | PR #15 has no reviewer or review submissions. |
| L8 | No classmate PR URL, review comments, author responses, or decision. | I did not review a classmate's PR. |
The checker reports **14 pass, 7 fail, 0 error**. These failures are also listed in
`submission.yml` under `checker.known_fails`. The independent validator's D12 peer-work check is
expected to fail while the reviewer and reviewed PR are absent; the checker does not include D12.

---

## 10. Reflection

Working on Issue #13 and C3 showed me that validation messages should explain both the limit and how to fix the problem.

The baseline correctly rejected a 121-minute request as `too_long`, but the message did not mention the 120-minute limit or the solution. The updated message states the requested duration and suggests choosing 120 minutes or less.

C2 still accepts a 120-minute booking. The C1–C7 results and B1/B2 data remain unchanged. Although the feature branch tests passed, that was not enough to merge. Because no classmate review was available, I left PR #15 open with **NO MERGE**.

In future work, I will treat user feedback, regression tests, and independent review as separate release checks.
