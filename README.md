# PatchPath AI

**From GitHub issue to your next commit.** PatchPath turns a public GitHub issue into an issue brief, a repository-aware file map, an implementation sequence, suggested tests, and a PR draft.

## What it does
1. Validates a public GitHub issue URL.
2. Fetches issue details, repository metadata, and the recursive Git tree using GitHub's public REST API.
3. Runs three Gemini stages: Issue Analyst → Repository Explorer → Implementation Planner.
4. Filters every suggested file path against the paths actually returned by GitHub.
5. Presents a copy-ready pull request draft and suggested test checklist.

## Run locally
Requirements: Node.js 20+ and a Gemini API key from Google AI Studio.

```bash
npm install
cp .env.example .env.local
# Add GEMINI_API_KEY to .env.local
npm run dev
```

Open http://localhost:3000.

## Environment
| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | For live analysis | Server-only Gemini API key. Never expose it with a NEXT_PUBLIC prefix. |

## Verification
```bash
npm run typecheck
npm run lint
npm run build
```

## Trust and safety
- Public repositories and issues only; no GitHub login or write access.
- Issue and repository content is treated as untrusted input.
- AI file recommendations are filtered against the fetched repository tree.
- A file's existence does not prove its contents implement the requested behavior; inspect before editing.
- Test items are suggestions. PatchPath does not execute tests or modify repositories.
- Repository trees are bounded; truncated trees are marked partial.

## Stack
Next.js App Router, TypeScript, Tailwind CSS v4, Zod, GitHub REST API, Gemini 2.5 Flash.

## License
MIT
