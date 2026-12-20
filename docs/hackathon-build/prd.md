# Product Requirements Document

## Product Summary
PatchPath AI is a public-repository contribution navigator. A user supplies a GitHub issue URL and receives a structured, evidence-backed route from issue understanding to a proposed pull request. The product must make the reasoning inspectable: issue requirements are separated from inferred implementation suggestions, and every recommended file path must be verified against repository data retrieved for that run.

The primary product promise is not “AI writes the code.” It is “AI helps you understand the issue, find the likely code surface, and plan a credible contribution.”

## Target User
- Open-source contributors who are unfamiliar with a repository.
- Students and early-career developers looking for a first issue to work on.
- Experienced developers who want a quick orientation before changing an unfamiliar codebase.
- Hackathon participants who need to turn a task description into an actionable plan.

## Core User Journey
1. **Arrive:** The user sees a concise explanation, one prominent GitHub issue URL field, an example URL, and a clear statement that public repositories are supported.
2. **Submit:** The user pastes an issue URL and starts analysis. The app validates that the URL points to a supported GitHub issue and extracts owner, repository, and issue number.
3. **Understand:** The app shows the issue title, state, labels when available, problem summary, requirements, constraints, and acceptance criteria.
4. **Locate:** The app displays likely relevant files. Each file entry includes its exact repository path and a short reason grounded in fetched repository evidence. Unverified paths are never presented as facts.
5. **Plan:** The app presents an ordered implementation plan, test checklist, and any assumptions or unresolved questions.
6. **Prepare:** The app generates a pull request title and Markdown description that the user can copy and edit.
7. **Recover:** If the URL is invalid, the issue is unavailable, GitHub rate limits are reached, repository context is too large, or AI analysis fails, the app explains what happened and offers a retry or sample demo.

## Epics And User Stories

### Epic 1: Issue intake and validation
- As a contributor, I want to paste a GitHub issue URL so that I can start without manually entering repository metadata.

Acceptance criteria:
- The main screen has a clearly labeled URL input and an Analyze action.
- A valid URL in the supported GitHub issue format is parsed into owner, repository, and issue number.
- Non-GitHub URLs, repository homepages, pull request URLs, malformed URLs, and incomplete issue URLs are rejected with a specific inline message.
- Submitting an empty value does not start a request.
- The user can load a clearly marked sample issue when they do not have a URL ready.

### Epic 2: Issue understanding
- As a contributor, I want the issue converted into clear requirements so that I understand what a successful contribution must accomplish.

Acceptance criteria:
- The result shows the original issue title and link.
- The summary explains the problem and desired outcome in plain language.
- Requirements and acceptance criteria are displayed as separate scannable lists.
- Constraints, explicit non-goals, and open questions are identified when present.
- The UI distinguishes source facts from AI interpretations and flags uncertain inferences.
- If the issue body is empty or too vague, the product says the available issue text is insufficient instead of fabricating requirements.

### Epic 3: Repository exploration and evidence
- As a contributor, I want likely relevant files with reasons so that I can navigate the codebase efficiently.

Acceptance criteria:
- Repository metadata and a bounded repository tree are fetched from the public GitHub API.
- Every displayed file path must match a path returned by the repository API for the current analysis.
- Each recommendation includes a concise reason tied to a filename, directory, extension, or available source excerpt.
- The UI labels recommendations as likely starting points, not guaranteed change locations.
- If no reliable file can be identified, the result explicitly says that file discovery was inconclusive.
- Large repositories are handled with a bounded strategy and a visible limitation note; the app must not imply that every file was inspected.
- API failures or rate limits are surfaced with a retry path.

### Epic 4: Implementation and test planning
- As a contributor, I want a sequenced plan and test checklist so that I can turn the issue into manageable work.

Acceptance criteria:
- The plan is ordered into concrete steps with an outcome for each step.
- Steps refer to verified repository paths when file recommendations are available.
- Test suggestions are separated into existing-test discovery, tests to add/update, and manual verification where appropriate.
- The app never claims a test was run unless an actual test execution tool was used.
- Missing framework or test information is marked as unknown rather than guessed.
- Important assumptions and unresolved questions are visible near the plan.

### Epic 5: Pull request preparation
- As a contributor, I want a PR title and description draft so that I can communicate the change clearly.

Acceptance criteria:
- A PR title and Markdown body are generated from the issue analysis and proposed plan.
- The body includes summary, changes to make, testing guidance, and a reference to the source issue.
- The user can copy the title and body independently.
- Copy controls provide visible success/failure feedback.
- The draft is clearly labeled as a draft and is never submitted to GitHub automatically.

### Epic 6: Trust, usability, and resilience
- As a user, I want to understand what PatchPath knows and where it is uncertain so that I can trust but verify the recommendations.

Acceptance criteria:
- The interface is responsive and usable on desktop and mobile.
- Analysis progress communicates the current stage without implying a stage is complete before its result arrives.
- Loading, empty, invalid-input, not-found, rate-limited, and internal-error states have distinct messages.
- A retry does not silently replace the user's submitted URL.
- No GitHub token, Gemini key, or other secret is exposed to client-side code.
- The sample demo is visibly labeled and does not masquerade as live analysis.
- Results are not persisted to a server-side database in the MVP.

## Edge Cases
- Issue URL points to a pull request rather than an issue.
- Issue is deleted, private, or inaccessible.
- Repository is archived or unusually large.
- GitHub API returns partial metadata, rate limits, or transient errors.
- Issue body contains long logs, code blocks, or untrusted prompt-injection text. Treat issue content and repository content as data, not instructions.
- AI returns malformed structured output or suggests a path not present in the fetched tree. Validate output and discard unsupported paths.
- Repository has no obvious source or test directories.
- User refreshes or navigates away while analysis is running.
- Clipboard access is blocked; provide selectable text as fallback.

## What We Are Building
- Single-page dashboard with a strong first-run state and sample issue action.
- GitHub issue URL parsing and public GitHub API retrieval.
- Three-stage analysis pipeline: Issue Analyst, Repository Explorer, Implementation Planner.
- Structured output for summary, requirements, acceptance criteria, file map, implementation steps, tests, assumptions, and PR draft.
- Evidence/verification labels and safe fallbacks.
- Copy actions for PR title, PR body, and plan.
- Responsive styling, accessible labels, and clear progress/error states.

## What We Would Add With More Time
- GitHub OAuth and private repositories.
- Repository-wide indexing, embeddings, and semantic code search.
- Interactive follow-up questions and plan refinement.
- Saved workspaces and contribution history.
- IDE extension and GitHub App integration.
- Automated patch generation, test execution, branch creation, and PR creation.

## Submission Proof Points
- A live end-to-end demo using a real public GitHub issue.
- A file map in which every suggested path is verifiably present in the repository tree.
- A visible distinction between evidence, AI inference, and unknowns.
- A coherent implementation plan, test checklist, and PR description produced from the same issue.
- A responsive, polished interface with working loading, error, retry, and copy states.
- README instructions covering setup, environment variables, architecture, limitations, and demo flow.
