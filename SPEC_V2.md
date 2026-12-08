# HW47 — Version 2: Multiple Drafts

## Scope and sequencing
Implement only after Version 1 (SPEC.md) is completed and verified. Refactor the existing application rather than creating another project. Markdown/HTML rendering is out of scope.

## Data model
Create `src/types/draft.ts` with a `Draft` type: `id: string`, `title: string`, `text: string`. IDs are unique and stable. Titles need not be unique. No timestamps for now.

## App.tsx
Replace the single draft string with `drafts: Draft[]` and `selectedDraftId: string | null`. Derive the selected draft with `find`; do not duplicate it in state.
- `handleCreateDraft`: create a draft with a unique ID, title `Untitled draft` and empty text; append it and select it immediately.
- `handleSelectDraft(id: string)`: select an existing draft.
- `handleDraftChange(text: string)`: update only the selected draft's text immutably with `map`.
- `handleTitleChange(title: string)`: update only the selected draft's title immutably.
- `handleClearDraft`: clear only the selected draft's text.

## Components
- `src/components/DraftList.tsx`: render draft titles, indicate selection, provide selection and New draft actions. Proposed props: drafts, selectedDraftId, onSelect, onCreate.
- `src/components/DraftEditor.tsx`: extend existing controlled editor with a title input and title-change callback; retain text input, counter and clear action.
- `src/components/DraftPreview.tsx`: if retained, receive selected draft text only. Whether to retain the preview in V2 remains undecided.
- `src/App.css`: adapt layout for draft list and editor.

## Persistence
Refactor `src/utils/draftStorage.ts` to load and save the collection as JSON. Use an effect depending on `drafts`; selection alone must not trigger a collection write. Preserve V1 data during transition. Exact storage key, migration behavior, initial selection, and whether selection persists across reloads are open design decisions.

## Verification scenarios
- Creating a draft immediately opens it for editing with the default title.
- Create several drafts, rename them, edit their text, and switch between them without losing changes.
- Reload and verify the saved collection is restored.
- Clearing one draft must not change any other draft or its title.

## Open decisions
- Empty collection and initial selection behavior.
- Persistence of selected draft ID and migration from V1.
- Deletion (deferred until basic multiple-draft workflow is working).
- Whether to retain plain-text preview.

Status: architecture discussion in progress; do not implement V2 until V1 is complete and this specification is approved.
