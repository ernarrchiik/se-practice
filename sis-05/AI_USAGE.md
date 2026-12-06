# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| | | read-only risk review (Task 4) | none — "do not modify files" |
| ChatGPT | not displayed | Read-only risk review of the pasted booking logic, React form, and npm install output. | None. The review took place in chat. |
| ChatGPT | not displayed | Suggested updates to the project README and AGENTS.md, and helped evaluate the Strategy pattern. | No direct edits. I applied changes locally to `project/README.md` and `project/AGENTS.md`. |
| ChatGPT | not displayed | Suggested patches and verification steps for R1 and R2, helped investigate the rejected R3 patch, and provided draft report text. | No direct edits. I applied or reviewed suggestions locally in `project/src/App.tsx`, `project/src/booking.ts`, `report.md`, and `submission.yml`. The experimental R3 test was moved out of the submitted project. |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes / no

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes 

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes 
<!-- Name anything you accepted without reading. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
<!-- Say which. The brief asks you to disclose a pasted file. -->
I pasted the existing `project/AGENTS.md` into ChatGPT for review and applied the changes locally.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** yes 

**Every output in report.md was pasted from a real run, unedited:**  no
the output came from real local runs. I shortened the local path in §4.4 to omit my username.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** no

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
None

Signed: Berenbay Yernar
Date: 06-12-2026
