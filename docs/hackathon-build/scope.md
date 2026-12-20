# PatchPath AI — Project Scope

## One-line summary
PatchPath AI turns a public GitHub issue into an evidence-backed implementation route: relevant repository files, actionable steps, test guidance, and a ready-to-edit pull request description.

## Target users
Open-source contributors, developers new to a repository, beginner/intermediate engineers, and hackathon builders who need to understand where and how to make a change.

## Problem
A GitHub issue describes a desired outcome, but rarely tells a new contributor where the relevant code lives, how the current architecture works, what to change first, or which tests prove the fix. Contributors spend time switching between issue text, repository files, and test commands before they can begin.

## Core workflow
1. Paste a public GitHub issue URL.
2. PatchPath validates the URL and retrieves the issue plus public repository context.
3. The Issue Analyst extracts the problem, requirements, constraints, and acceptance criteria.
4. The Repository Explorer inspects repository metadata and a bounded file tree, then recommends existing files with evidence.
5. The Implementation Planner produces ordered tasks, test suggestions, and a PR description.
6. The user reviews the evidence and copies the plan or PR draft into their workflow.

## What we are building
- A polished, responsive single-purpose dashboard.
- Public GitHub issue URL input and validation.
- A staged AI analysis flow with visible progress.
- Issue summary, requirements, and acceptance criteria.
- Relevant file map with paths that are verified to exist in the fetched repository context.
- Implementation steps, test checklist, and editable/copyable PR description.
- Clear loading, empty, rate-limit, invalid URL, and API failure states.
- A sample/demo path so the product remains demonstrable if live GitHub access is unavailable.

## What we are not building
- GitHub OAuth or private repository access.
- Automatic code edits, commits, branch creation, or PR submission.
- User accounts, persistent project history, billing, or a database.
- Full-repository semantic indexing or an autonomous coding agent that changes code.

## Differentiator
Recommendations are grounded in actual public repository structure and returned file evidence. When the system cannot verify a file or infer a reliable location, it must say so rather than inventing a path.

## Demo path
Open the app → paste a real public GitHub issue → run analysis → inspect requirements and verified file suggestions → review implementation/test plan → copy the PR description.

## Submission story
PatchPath reduces the gap between “I found an issue” and “I know where to start.” It helps contributors make a first meaningful contribution with less repository archaeology and more evidence-backed direction.

## Constraints and defaults
- Solo build, short hackathon deadline.
- Public repositories only; anonymous usage.
- No database; results live in the current session.
- Prefer reliable, bounded repository inspection over pretending to understand every file.
- If an API or model call fails, show a useful recovery path and keep the demo usable.
