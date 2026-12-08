# HW47 — Technical Specification

## Structure
- `src/App.tsx`: state and coordination.
- `src/components/DraftEditor.tsx`: controlled textarea, character counter and clear button.
- `src/components/DraftPreview.tsx`: message preview.
- `src/utils/draftStorage.ts`: persistence functions.
- `src/App.css`: styling.

## App
- `draft: string` is the single source of truth. Initialize lazily using `loadDraft`.
- `handleDraftChange(value: string): void` updates draft.
- `handleClearDraft(): void` resets draft to an empty string.
- `useEffect` depends only on draft and calls `saveDraft` on mount and when draft changes. Event handlers do not access storage directly.
- Character count and preview text are derived, not separate state.

## DraftEditor
Define `DraftEditorProps`: `value: string`, `onChange: (value: string) => void`, `onClear: () => void`.
Render a controlled textarea, derive character count from `value.length`, and call the provided callbacks. No separate draft state or storage access.

## DraftPreview
Receive the current draft through props, display it, preserve line breaks. Preview visibility is still to be specified.

## draftStorage
- Use the key `message-draft`.
- `loadDraft(): string` reads localStorage and returns an empty string if absent.
- `saveDraft(draft: string): void` writes the string, including an empty draft.
- Keep these functions independent of React.

## Data flow
User input → editor callback → App state → render and persistence effect. Clear follows the same path. Preview receives the same draft.

## Status
Architecture discussion in progress. Do not implement until the specification is approved.
