# PatchPath AI — Build Notes

## Confirmed decisions
- Project: PatchPath AI; General Track; solo.
- Build mode: autonomous execution with occasional checkpoints.
- Scope: public GitHub issue to evidence-backed plan, file map, test checklist, and PR draft.
- Stack: Next.js, TypeScript, Tailwind CSS, Next.js API routes, Gemini API, GitHub REST API, Zod, Vercel.
- Public repositories only; anonymous; no database; no automatic code changes or PR creation.
- Every suggested file path must be present in repository data fetched for that run.
- Use a clearly labeled sample fallback if external APIs are unavailable.

## Product decisions
- One primary URL input; no account setup.
- Separate source facts from AI-generated interpretation.
- File recommendations are likely starting points, not guaranteed change locations.
- Never claim tests ran unless they actually ran.
- Generate a PR draft only; user remains in control.
- Bound repository inspection to protect latency and API limits.

## Technical decisions
- Single Next.js App Router application; server-side orchestration through POST /api/analyze.
- Three-stage pipeline: Issue Analyst → Repository Explorer → Implementation Planner.
- Zod validates request and AI output; server-side path allowlist is authoritative.
- No database; no auth; no client-side secrets.
- Repository tree and file reads are bounded; disclose truncation/partial inspection.
- Sample data supports a stable demo path.

## Deepening rounds
- 0 additional rounds; user requested autonomous progress with occasional checkpoints.

## Active shaping
- User confirmed: “Lock PatchPath AI — build exactly as proposed.”
- User preference: “Autonomous build with occasional checkpoints.”

## Current status
- Public GitHub repository is available.
- Scope, PRD, and technical spec are committed under docs/hackathon-build/.
- Application scaffold and verification remain.
