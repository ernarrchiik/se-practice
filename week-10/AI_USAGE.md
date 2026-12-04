# AI Usage Disclosure — Week 10

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT | GPT-6.2 Sol | Read-only risk review (Task 2) using project excerpts pasted into chat. | None. |
| ChatGPT | GPT-6.2 Sol | Drafted the AGENTS.md patch and later reviewed it retrospectively (Task 6). | I reviewed and applied the patch locally to `app/AGENTS.md`. |
| ChatGPT | GPT-6.2 Sol | Suggested the R2 regression test and the interval-validation refactor (Task 8). | I applied the suggestions locally in `app/src/booking-risk.test.ts` and `app/src/booking.ts`. |
| ChatGPT | GPT-6.2 Sol | Helped troubleshoot local test commands, interpret checker output, and draft report and declaration text. It also provided an example release conclusion for §10. | `lab-report.md`, `submission.yml`, and `AI_USAGE.md` through text I copied or adapted. |


**The review in Task 2 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes 
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every claim in lab-report.md §3.2 after opening the cited file myself:** yes 

**Every change to `app/` was reviewed by me as a diff before I accepted it:** yes 
<!-- Name anything you rejected in §8; name here anything you accepted without reading. -->

**I used another assistant as well (to explain a risk, to draft text in lab-report.md, …):** yes, ChatGPT, Gpt-6.2 Sol
<!-- If "yes": which one, the exact model, and for which section. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes 

**I can explain every score in my register, and why my release decision follows from it, without
the assistant:** yes 

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->I relied on the assistant’s guidance for the temporary Vitest configuration used during troubleshooting. I verified the result by reading the actual terminal output.

Signed: Berenbay Yernar  
Date: 2026-12-04
