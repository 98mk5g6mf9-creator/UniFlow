# UniFlow Agents Guide

## Project Goal

Build and maintain UniFlow as a fast, lightweight student web app with:
- guided university/course selection
- study calendar flows
- community views
- a consistent MVP UI

Prioritize delivery speed, maintainability, and low-risk changes.

## Stack

- Next.js App Router
- TypeScript
- React
- Tailwind CSS v4
- local SQLite search data via `sql.js`

## Working Rules

- Inspect related files before editing. Do not patch in isolation.
- Reuse existing components, helpers, and patterns before creating new ones.
- Preserve the current UI, copy style, and visual structure unless explicitly asked to change them.
- Keep edits minimal and targeted.
- Prefer fixing contracts at the boundary instead of adding one-off workarounds.
- Avoid introducing new dependencies unless clearly necessary.
- Do not change unrelated files.

## Coding Rules

- Follow existing naming, folder structure, and import style.
- Prefer shared types/schemas for client-server contracts.
- Keep server/client boundaries explicit.
- Prefer small, composable functions over large mixed-responsibility blocks.
- Preserve styling conventions and existing Tailwind patterns.
- Add comments only when they clarify non-obvious logic.

## File Size Discipline

- Aim to keep files under 200 lines.
- If a file grows past 250 lines, strongly consider extraction.
- If a file mixes UI, data fetching, and transformation logic, split responsibilities.
- Avoid copy-pasting page sections that can be shared safely.

## UI Reuse

- Check `components/ui`, `components/layout`, and `components/forms` before adding anything new.
- If a new component is needed, make it reusable and consistent with existing primitives.
- Do not create duplicate variants of existing cards, tags, headers, or form controls without a clear reason.

## Safety

- Read the surrounding route, component, helper, and data files before making changes.
- Preserve runtime behavior unless the task explicitly requires a behavior change.
- Validate the smallest useful surface after changes.
- Call out assumptions, blockers, and skipped validation clearly.

## Task Closeout

After each task, always provide:
- changed files
- validation commands
