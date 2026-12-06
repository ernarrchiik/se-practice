# AGENTS.md — Smart Campus Room Availability Checker

## Purpose

This React and TypeScript app lets students check whether a campus room is available for a requested time slot. Use fictional room and booking data.

## Architecture

- `src/main.tsx` mounts the React app.
- `src/App.tsx` handles the booking form and displays the availability result.
- `src/booking.ts` contains `canBook` and the booking rules.
- `src/booking.test.ts` and `src/booking-risk.test.ts` verify booking behavior.

## Setup

From `sis-05/project/`, install the locked dependencies with `npm ci`. Start the app with `npm run dev` and open the Local URL printed by Vite.

## Safe commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install dependencies from `package-lock.json`. |
| `npm run dev` | Run the app locally. |
| `npm test` | Run the Vitest suite once. |
| `npm run build` | Run the TypeScript check and produce the Vite build. |

The TypeScript check runs as part of the build. The project has no standalone lint script.

## Coding conventions

- Keep booking rules in `src/booking.ts` and form and display logic in `src/App.tsx`.
- Represent booking times as minutes from midnight in the booking rules.
- Keep `canBook` pure and preserve the supplied booking data.
- Limit changes to the task and follow the existing TypeScript style.

## Test expectations

Run `npm test` and `npm run build` before requesting acceptance. For UI changes, check the form and its feedback in desktop and narrow browser layouts.

- AC1. Require the start to be strictly after the current time and the end to be strictly after the start.
- AC2. Allow durations up to 120 minutes, inclusive.
- AC3. Reject requests for blocked rooms.
- AC4. Reject overlaps and allow bookings that only touch at endpoints.
- AC5. Return a boolean from `canBook` and preserve the supplied booking data.
- AC6. Preserve clear availability feedback on desktop and mobile.

## Forbidden actions

- Never commit secrets, credentials, tokens, or real personal data.
- Never deploy to production.
- Never run destructive commands.
- Never change dependencies without human review.

Obtain human approval before merging any changes.