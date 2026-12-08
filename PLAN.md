# Implementation Plan — HW47

Assignment: https://github.com/FullStack66-webinars/devices-control/blob/feature/add-localStorage/src/docs/HW_TASK_47.md

Verification ownership: the agent runs build, lint and formatting checks. The user performs all browser checks and reports results; related checkboxes remain pending until confirmed by the user.

## Step 1 — Project initialization
- [x] Scaffold Vite React + TypeScript in the existing repository root using `npm create vite@latest . -- --template react-ts`.
- [x] Keep existing files; never select the option to remove them. If necessary, scaffold in a temporary directory and copy generated files without overwriting instructions.
- [x] Install dependencies and verify .gitignore.
- [x] Verify the development server and production build.

Verification: production build, ESLint and Prettier checks passed. Development server started successfully; HTTP requests for the HTML and App module returned 200. No manual browser test performed. Added Prettier as requested and used TypeScript 6 for typescript-eslint compatibility. Existing documentation was preserved and excluded from automatic formatting.

Commit: `chore: initialize React TypeScript project`

## Step 2 — Clean Vite template
- [x] Remove unused template assets and components.
- [x] Simplify App.tsx and default CSS.
- [x] Add the Message Draft heading.
- [x] Verify rendering.

Build, lint and formatting checks passed. Development server started and served the placeholder module successfully (HTTP 200). User confirmed testing and committing Steps 1 and 2 together.

Commit: `chore: clean default Vite template`

## Step 3 — Implement controlled draft editor
- [x] Introduce string state in App.tsx.
- [x] Create components/DraftEditor.tsx.
- [x] Define DraftEditorProps.
- [x] Pass draft text and change handler through props.
- [x] Implement a controlled textarea.

Verification: build, lint and formatting checks passed. User confirmed the controlled editor works. Reload resets the text at this step; persistence is planned for Step 5.

Commit: `feat: implement controlled draft editor`

## Step 4 — Character counter and clear action
- [x] Display the current number of characters derived from draft.length.
- [x] Add the Clear draft button and pass its handler through props.
- [x] Verify typing and clearing.

Verification: build, lint and formatting checks passed. User tested and reviewed the character counter and clear action successfully.

Commit: `feat: add character counter and clear action`

## Step 5 — Draft persistence
- [x] Define a dedicated localStorage key: message-draft.
- [x] Implement loadDraft and saveDraft functions for a single string, without unnecessary JSON serialization.
- [x] Initialize React state from localStorage using lazy initialization; use an empty string when no draft exists.
- [x] Use useEffect to save changes to the draft, with draft as its dependency.
- [x] Verify persistence after page reload and subsequent editing.
- [x] Verify that cleared drafts remain empty after reload.

Verification: build, lint and formatting checks passed. User confirmed persistence tests passed: type and reload, edit and reload again, then clear and reload.

Commit: `feat: persist message draft using localStorage`

## Step 6 — Optional message preview
- [x] Add boolean state for preview visibility.
- [x] Add a Show / Hide preview button.
- [x] Conditionally render the current message and preserve line breaks.
- [x] Ensure preview visibility is not a dependency of the autosave effect.

Verification: build, lint and formatting checks passed. User confirmed testing and committing the current preview implementation successfully.

Commit: `feat: add toggleable message preview`

## Step 7 — Minimal styling
- [x] Create a simple centered layout.
- [x] Style the textarea, buttons, character counter and preview.
- [x] Verify readability on desktop and mobile.

Verification: build, lint and formatting checks passed. User confirmed testing and committing the responsive styling successfully.

Commit: `style: add minimal responsive layout`

## Step 8 — Final verification and documentation
- [x] Verify all assignment requirements.
- [x] Run production build and lint.
- [x] Document installation and startup commands.
- [x] Answer the five mandatory README questions in your own words:
  1. Why would draft text disappear on reload if stored only in useState?
  2. What does useEffect do in this application?
  3. Why must draft text be an effect dependency?
  4. Why should the saved draft be read when initializing state?
  5. Is the draft available on another computer, and why?
- [x] Explain whether preview visibility belongs in the autosave effect dependencies.
- [x] Document actual manual test results (typing, character count, reload, editing, clearing and reload).
- [x] Review repository contents.

Verification: reviewed the original assignment and repository contents; mandatory features and optional preview are implemented. Build, lint and formatting checks passed. README records user-reported browser results. Git history reviewed; final documentation commit, push and submission remain pending.

Commit: `docs: complete HW47 documentation and verification`

## Final delivery
- [x] Review Git history.
- [ ] Push approved commits to GitHub.
- [ ] Submit the repository link.

## V2 — Step 1: Multiple drafts, persistence and deletion
- [x] Add typed draft collection state and derive the selected draft.
- [x] Add creation, selection, title editing and text editing.
- [x] Persist collection and selection under message-drafts-v2.
- [x] Import V1 only when V2 storage is absent, preserving the original key.
- [x] Add per-item Delete buttons; preserve selection when deleting another draft, otherwise select next/previous or show empty state.
- [x] Provide basic list, title input and action styles.
- [ ] User verification: create, rename, switch, clear, delete and reload drafts; confirm migration and selection.

Verification: build, lint and formatting checks passed. Node checks with an in-memory storage stub passed for empty startup, V1 migration, round trip, legacy preservation, selection restoration/fallback, and empty V2 preventing re-import. Browser checks remain with the user.

Commit: `feat: manage multiple saved drafts with deletion`

## V2 — Step 2: Markdown preview
- [x] Add basic Markdown rendering and native CSS as specified in SPEC_V2.md.

Verification: build, lint and formatting passed. Server-render checks passed for headings, emphasis, lists, links, quotes, code blocks, omitted raw HTML and empty input. User confirmed the Markdown preview works.
- [ ] Verify formatting, selected draft preview and persistence of source text.

## V2 — Step 3: Final styling and documentation
- [x] Add compact accessible delete buttons and a right draft column at viewport widths of 900px and above.
Layout verification: build, lint and formatting passed. User checks pending for wide/narrow layouts, long titles, and per-item deletion.
- [ ] Review responsive layout and user verification results.
- [x] Update README for V2 behavior, migration and deletion.
- [x] Run build, lint and formatting checks.


V2 implementation and documentation are complete. Outstanding user verification checkboxes above remain pending explicit results. Final documentation commit, push and any merge remain subject to user approval.

Commit: `docs: document V2 features and verification status`
