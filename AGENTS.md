# Project Instructions — Message Draft

## Project goal

Build a simple React + TypeScript message editor with automatic draft persistence using localStorage. This is an educational project for HW_TASK_47.

## Technical requirements

- React, TypeScript, Vite, native CSS.
- React hooks: useState and useEffect.
- Browser localStorage.

## Repository initialization

- The repository is initialized remotely and cloned locally.
- Scaffold the application in the existing repository root.
- Preserve AGENTS.md, PLAN.md and .git.
- Do not create a nested project or Git repository.
- Never delete existing files to resolve a non-empty-directory warning.

## Development rules

- Follow PLAN.md and its assignment link.
- Implement only one planned step at a time. Do not proceed without explicit approval.
- Keep implementation simple and readable using beginner-level React and TypeScript concepts.
- Avoid unnecessary abstractions, custom hooks, external libraries or dependencies.
- Use explicit types for component props. Avoid any.
- Keep derived values out of React state.
- Do not implement features outside assignment requirements.

## Git workflow

- Each implementation step corresponds to one Git commit.
- Inspect the current project state before making changes.
- Update PLAN.md checkboxes only for work actually completed, in the corresponding implementation commit.
- Do not commit or push automatically.
- After each step report changed files, implementation details, explanations of new concepts, verification results, and suggested commit message.
- Wait for approval before committing or proceeding.

## Verification

- Run npm run build after implementation steps.
- Run npm run lint if available.
- Run npm run format:check if available.
- The user performs all browser checks. Do not open or automate a browser for verification.
- Provide a short manual checklist for the user when browser verification is needed, including rendering, interactions, responsive layout and localStorage persistence.
- Leave browser verification checkboxes pending until the user reports the results. Record those results as user-verified; do not claim to have performed them.
- Report failures and pending verification explicitly.

## Definition of done

- All mandatory HW_TASK_47 requirements and optional preview are implemented.
- Application builds without TypeScript errors.
- Draft persistence is verified.
- README.md contains installation instructions, answers to assignment questions and actual verification results.
