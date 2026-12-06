# Smart Campus Room Availability

A React and TypeScript app for checking whether a campus room is available for a requested time slot.

## Setup and run

From `sis-05/project/`, with Node.js and npm installed, run:

```bash
npm ci
npm run dev
```

Open the Local URL printed by Vite. Choose a room, enter the current time and the requested start and end times, then click **Check availability**. Press **Ctrl+C** in the terminal to stop the server.

## Test and build

```bash
npm test
npm run build
```

`npm test` runs Vitest once. `npm run build` runs the TypeScript check and writes the production build to `dist/`.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html`, `src/main.tsx` | Browser entry point and React startup |
| `src/App.tsx` | Booking form and availability result |
| `src/booking.ts` | Booking availability rules |
| `src/booking.test.ts`, `src/booking-risk.test.ts` | Automated tests for the booking rules |
| `package.json`, `package-lock.json` | npm scripts and locked dependencies |
| `tsconfig.json`, `vite.config.ts` | TypeScript and Vite configuration |