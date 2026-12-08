# Instructions for AI assistants and maintainers

These repository-wide instructions preserve Matilde Rodríguez's portfolio across tools and sessions.

## Before editing
- Read PROJECT_GUIDE.md and CHANGELOG.md, then inspect the current branch and affected source files.
- Follow the owner's explicit request. Keep changes narrowly scoped; do not redesign, rewrite unrelated copy, replace fonts, remove experiments or change layout without approval.
- Preserve British English, established professional positioning, visual identity and the distinction between professional evidence, simulated exercises and independent research.
- Never invent evidence, metrics, credentials or completed tests. Protect confidential material and credentials.

## For every change
- Make the smallest appropriate change, inspect the diff and preserve unrelated files.
- Record every user-requested change to the portfolio, including small wording corrections, in CHANGELOG.md with date, reason, affected files and verification status. Group related edits if appropriate. Include the documentation update in the same commit where practical.
- Update PROJECT_GUIDE.md when enduring design, architecture, dependencies or maintenance decisions change; do not turn it into a duplicate changelog.
- Preserve public filenames and back up originals before replacing binaries.
- Check relevant links, layout and interactive behaviour. Distinguish source inspection from browser testing. Report any untested behaviour or blockers.
- Verify deployment for the exact commit when possible; do not claim publication solely because a commit succeeded.
- Do not overwrite concurrent edits. Do not modify the separate Pixel to Teach application unless specifically requested.

## Handover
Report what changed, what was verified, what remains pending, and any decisions made without explicit guidance. These instructions are not an automatic enforcement mechanism: assistants that do not discover AGENTS.md automatically must be explicitly asked to read it.
