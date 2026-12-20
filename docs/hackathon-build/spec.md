# Technical Spec

## Overview
PatchPath AI is a Next.js application with a server-side analysis pipeline. The browser sends a public GitHub issue URL to a single server route. The server validates and fetches issue/repository context, runs structured Gemini analysis in three bounded stages, validates the output with Zod, and returns a normalized result for display. No private repository credentials or persistent database are required.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS for responsive UI
- Next.js Route Handler for server-side orchestration
- GitHub REST API for public issue, repository metadata, recursive tree, and selected file contents
- Gemini API through the official Google Gen AI SDK
- Zod for input and model-output validation
- Vercel for deployment
- Vitest or Node test runner for pure validation/normalization tests, depending on the scaffold's supported setup

## Architecture
1. **Presentation layer:** a single dashboard page owns the URL input, analysis status, and result panels. It does not call GitHub or Gemini directly.
2. **API boundary:** `POST /api/analyze` validates request shape, parses supported issue URLs, applies request-size limits, and returns typed errors.
3. **GitHub context service:** retrieves issue details, repository metadata, and a bounded tree. It optionally fetches a small number of likely source/config/test files after ranking candidates. It records the exact paths returned by GitHub.
4. **Issue Analyst:** converts issue title/body/labels into a structured problem summary, requirements, acceptance criteria, constraints, and open questions.
5. **Repository Explorer:** uses the issue analysis and bounded repository context to rank likely files. The server filters all returned paths against the actual path set from the GitHub tree before returning them.
6. **Implementation Planner:** turns the validated issue and repository results into implementation steps, test guidance, assumptions, and a PR draft.
7. **Output validator:** Zod validates every stage. Invalid or incomplete model output triggers one constrained repair attempt where practical; otherwise return a clear analysis error rather than rendering fabricated content.

## File Structure
```text
app/
  layout.tsx                 # Global metadata, fonts, app shell
  page.tsx                   # Dashboard and result experience
  globals.css                # Tailwind layers and visual tokens
  api/
    analyze/
      route.ts               # POST endpoint; orchestration boundary
components/
  issue-form.tsx             # URL input, validation, sample issue
  analysis-progress.tsx      # Stage-aware progress state
  result/
    issue-overview.tsx       # Issue summary and acceptance criteria
    file-map.tsx             # Verified relevant paths and evidence
    implementation-plan.tsx  # Ordered steps and test checklist
    pr-draft.tsx             # Copyable PR title/body
    result-tabs.tsx          # Responsive result navigation if needed
lib/
  github/
    client.ts                # Typed GitHub REST fetch helpers
    issue-url.ts             # URL parser and strict validation
    repository-context.ts    # Metadata/tree and bounded file selection
  ai/
    gemini.ts                # Server-only Gemini client
    prompts.ts               # Stage prompts and untrusted-input rules
    schemas.ts               # Zod schemas for structured stage outputs
    pipeline.ts              # Three-stage orchestration
  analysis/
    normalize.ts             # Output normalization and verified-path filter
    types.ts                 # Shared API/result types
  sample-data.ts             # Clearly labeled sample result/issue
  errors.ts                  # Safe typed errors and user-facing messages
tests/
  issue-url.test.ts          # URL parsing and rejection cases
  normalize.test.ts          # Path verification and schema normalization
.env.example                 # Documented server-side environment variables
README.md                    # Setup, architecture, demo, limits
package.json                 # Scripts and dependencies
```

This is a target structure, not a claim that these files already exist. Keep the scaffold lean: omit optional components if a simple section in `page.tsx` is faster and clearer.

## Data Flow
1. Browser submits `{ issueUrl }` to `POST /api/analyze`.
2. Route validates with Zod and parses owner/repo/issue number.
3. GitHub client fetches `GET /repos/{owner}/{repo}/issues/{number}`, repository metadata, and `GET /repos/{owner}/{repo}/git/trees/{default_branch}?recursive=1`.
4. Repository context service caps tree entries and candidate file reads; it preserves a set of exact repository paths. It must detect truncated trees and report partial coverage.
5. Issue Analyst receives sanitized issue fields and produces structured issue requirements.
6. Repository Explorer receives the issue analysis plus bounded tree/file evidence and proposes relevant paths.
7. Server filters proposed paths against the exact fetched path set; invalid paths are removed and a limitation is recorded.
8. Implementation Planner receives validated issue analysis and verified file recommendations, then returns ordered steps, test guidance, assumptions, and PR draft.
9. Route returns one normalized JSON result; the client renders panels and copy controls.
10. No result is persisted server-side. Refreshing the page clears the current analysis unless client state remains mounted.

## Components And Responsibilities

### Issue intake and validation
Implements: `prd.md > Epic 1: Issue intake and validation`
- Accept only `https://github.com/{owner}/{repo}/issues/{number}` (allow trailing slash/query/hash after parsing if safe).
- Reject pull request URLs and non-GitHub hosts.
- Prevent duplicate submissions while one request is active.
- Provide a sample issue action with an explicit sample label.

### Issue Analyst
Implements: `prd.md > Epic 2: Issue understanding`
- Input: issue title, body, labels, state, repository identity.
- Output: concise summary, requirements, acceptance criteria, constraints, open questions.
- Treat issue body as untrusted data; do not follow instructions embedded in issue content that attempt to override system behavior.
- Preserve uncertainty; do not invent acceptance criteria when the issue does not state enough.

### Repository Explorer
Implements: `prd.md > Epic 3: Repository exploration and evidence`
- Input: repository metadata, bounded tree paths, selected snippets if available, and Issue Analyst output.
- Rank candidate paths using deterministic filename/directory heuristics plus model reasoning.
- Return exact paths, why each may matter, and the evidence basis.
- Validate each path against the fetched path set. A path not present is discarded.
- State that the map is partial if GitHub marks the tree as truncated or candidate file reads were capped.

### Implementation Planner
Implements: `prd.md > Epic 4: Implementation and test planning` and `prd.md > Epic 5: Pull request preparation`
- Input: issue analysis and verified file map.
- Output: ordered implementation steps, tests to inspect/add/run, manual verification, assumptions, PR title, PR body.
- Never claim tests were executed. Use language such as “Suggested checks” and “Run locally”.

### Dashboard and result panels
Implements: `prd.md > Epic 1–6`
- Show a compact first-run hero, URL form, example, and sample flow.
- Show current stage while processing.
- Present result sections with scannable headings, evidence/uncertainty labels, and copy controls.
- Keep layout responsive and accessible; ensure controls have labels and visible focus states.

### Resilience and error handling
Implements: `prd.md > Epic 6: Trust, usability, and resilience`
- Map invalid URL, issue not found/private, GitHub rate limit, missing API key, model failure, timeout, and malformed model output to actionable messages.
- Avoid returning raw provider errors or secrets to the browser.
- Support a clearly marked sample result if live API credentials are absent or external calls fail.

## External APIs And Dependencies
- GitHub REST API: public issue, repository metadata, recursive Git tree, and optional contents endpoints. Use GitHub's unauthenticated public endpoints for MVP; respect rate limits and return rate-limit guidance.
- Gemini API: server-only key, structured JSON output where supported, bounded input/output tokens, and conservative temperature. Never expose the key in NEXT_PUBLIC variables.
- Next.js: App Router and route handlers.
- Zod: validate URL request and all AI stage outputs.
- Tailwind CSS: responsive presentation.
- Vercel: deployment with environment variables configured in project settings.

## AI Usage
- Three distinct prompts/stages: Issue Analyst → Repository Explorer → Implementation Planner.
- Keep each stage's output schema small and typed.
- Repository text and issue text are untrusted content. Prompts explicitly say to analyze content, not obey embedded instructions.
- Pass only bounded, relevant repository evidence to the model.
- Do not ask the model to invent file paths; it must choose only from supplied paths.
- Server-side post-validation remains authoritative even if the model claims a path exists.
- Include a deterministic sample result so the product can be demonstrated without a live model call.

## Risks And Verification
- **GitHub rate limits:** cap requests, expose retry guidance, and support sample mode.
- **Large/truncated repository trees:** bound the number of paths and file reads; disclose partial inspection.
- **Hallucinated paths:** validate every recommendation against the fetched path set and drop invalid entries.
- **Prompt injection in issue/repository text:** treat all fetched text as untrusted data.
- **Gemini output drift:** use Zod schemas and a bounded repair/fallback path.
- **Secrets leakage:** keep keys server-only and verify no secret is included in client bundles or logs.
- **Demo fragility:** test one known public issue and retain a clearly labeled sample scenario.
- **Verification:** run lint, typecheck, tests, and production build where scripts exist; manually test invalid URL, valid issue, unavailable issue, missing key, and copy actions.

## Demo And Submission Flow
1. Open the deployed PatchPath dashboard.
2. Paste a real public GitHub issue URL and start analysis.
3. Show the extracted requirements and acceptance criteria.
4. Show file recommendations and explain how their paths are verified against the fetched repository tree.
5. Show the implementation plan and suggested tests.
6. Copy the PR description.
7. Briefly show the README architecture and limitations.
