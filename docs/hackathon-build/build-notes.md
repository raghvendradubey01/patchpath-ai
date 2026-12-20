# PatchPath AI — Build Notes

## Confirmed decisions
- Project: PatchPath AI.
- Track: General Track.
- Team: solo.
- Build mode: autonomous execution with occasional checkpoints.
- Scope is locked: public GitHub issue to evidence-backed plan, file map, test checklist, and PR draft.
- Stack direction: Next.js, TypeScript, Tailwind CSS, Next.js API routes, Gemini API, GitHub REST API, Zod, Vercel.
- Public repositories only; anonymous; no database; no automatic code changes or PR creation.
- Reliability rule: reject any recommended file path that is not present in the repository data fetched for that run.
- Use a sample/demo fallback if external APIs are unavailable.

## Product decisions for the PRD
- One primary URL input; no account setup.
- Separate source facts from AI-generated interpretation.
- Clearly label file recommendations as likely starting points.
- Never claim tests ran unless they actually ran.
- Generate a PR draft only; user remains in control of submission.
- Bound repository inspection to protect latency and API limits.

## Deepening rounds
- 0 additional rounds; user explicitly requested autonomous progress with occasional checkpoints and previously locked the product scope.

## Active shaping
- User confirmed: “Lock PatchPath AI — build exactly as proposed.”
- User preference: “Autonomous build with occasional checkpoints.”

## Current status
- Public GitHub repository exists and is empty at the start of this build stage.
- Scope and PRD are being committed as durable project documents.
