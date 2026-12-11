# AI Usage Disclosure — SIS #06

Course AI-use level: **D — AI-integrated**. This disclosure describes the work completed with the connected ChatGPT Codex and GitHub tools. The student must review the files and every claim before submission.

| Tool | Exact model | Use | Files and outputs |
| --- | --- | --- | --- |
| ChatGPT (Codex) | GPT-6 Codex; exact build version not displayed | Defined the SeatCheck contract and acceptance criteria; created the JavaScript implementation, nine shared cases, direct-call assertions, Numbers workbook formulas, security notes, review summary, comparison and report draft. | `code/`, `tests/cases.json`, `lowcode/SeatCheck-Formulas.xlsx`, `lowcode/cases.csv`, `report.md` |
| ChatGPT (Codex), review phase | GPT-6 Codex; exact build version not displayed | Read-only review of the code at commit `cae8fae7d3d9418747187598752041b03c5662fb`; no write operation was used during that review. | No files changed during the review phase; the findings are recorded in `report.md` §6. |
| GitHub integration on Yernar account | Not an AI model | Fetched repository source for the review and committed project files and fixes to branch `sis-06`. | Public repository `ernarrchiik/se-practice`, branch `sis-06` |

**Low-code platform built-in AI:** not used. The workbook uses Apple Numbers formulas.

**Was the review technically locked so the assistant could not edit files, with `git status` checked afterward?** No. The review used read-only GitHub fetch calls and no write tool during that phase, but write capabilities were available outside the review phase. This workspace was not a local Git checkout, so `git status` was unavailable.

**Did the student independently open each file or run each case before labeling the findings?** Not confirmed. Codex inspected the files and reproduced the two confirmed findings; student review is still needed.

**Were the nine test cases written and committed before either implementation?** Yes. The tests-first commit is `14702d0ad424ef431494594d26543d00bb0e6a61`; the code and workbook were committed afterward.

**Is any simulated or mocked result counted as PASS?** No. The code cases were run with Node, and the spreadsheet outputs were inspected in Numbers. The report marks the missing code screenshot as a failure.

**Were only the student's own systems tested?** Yes. Runtime checks targeted the local SeatCheck page and its fictional sample data. No external service, university system or classmate's system was scanned.

**Are the acceptance criteria, labels, verdicts, threat model, selection, release decision and reflection the student's independent judgement and words?** No. Codex drafted the technical criteria, labels, threat model, comparison and release rationale. At the user's request, Codex selected the code-based option; the student has not reviewed that choice. The reflection and next improvement are left for the student because the assignment requires them in the student's own words without the assistant.

**Was every output in `report.md` pasted from a real run without editing?** No. Test outputs and observations are summarized or transcribed. The time figures in §8.1 are retrospective estimates, not stopwatch records. The local code screenshot required by the assignment is missing.

**Are there real credentials, payment details, student records or personal data in the project?** Yes, the public branch includes the student's name, student ID, GitHub username and supplied schedule in `report.md` and `submission.yml`. The user explicitly supplied these for publication after being told the repository was public. Test values are fictional; no credentials or payment data are used.

**AI output the student may not fully understand:** Codex generated JavaScript and spreadsheet formulas. The student has not reported which parts they understand or accept; they should inspect `code/validate.js`, `code/logic.js`, `code/ui.js` and the formulas in `lowcode/SeatCheck-Formulas.xlsx` before submitting.

**Student signature:** pending. Codex does not sign on the student's behalf.  
**Date:** 2026-12-11
