# HW47 — Version 2: Multiple Drafts

## Scope and sequencing
Implement only after Version 1 (SPEC.md), including homework styling and documentation, is completed and verified. Refactor the existing application rather than creating another project. Include basic Markdown preview support; raw HTML rendering remains out of scope.

## Data model
Create `src/types/draft.ts` with a `Draft` type: `id: string`, `title: string`, `text: string`. IDs are unique and stable. Titles need not be unique. No timestamps for now.

## App.tsx
Replace the single draft string with `drafts: Draft[]` and `selectedDraftId: string | null`. Derive the selected draft with `find`; do not duplicate it in state.

### Selection lifecycle
- With no drafts, selectedDraftId is null; show an empty-state message and allow creation.
- Creating a draft immediately selects its new ID.
- Clicking a draft in DraftList calls onSelect with its ID; App updates selectedDraftId and passes the corresponding title and text to the editor. Visually highlight the selected list item.
- On startup, restore the persisted selected ID if it exists in the loaded collection. Otherwise select the first draft in array order; if the collection is empty, use null.
- Never allow a stale ID to leave a nonempty collection without a valid selection.
- `handleCreateDraft`: create a draft with a unique ID, title `Untitled draft` and empty text; append it and select it immediately.
- `handleSelectDraft(id: string)`: select an existing draft.
- `handleDraftChange(text: string)`: update only the selected draft's text immutably with `map`.
- `handleTitleChange(title: string)`: update only the selected draft's title immutably.
- `handleClearDraft`: clear only the selected draft's text.

## Components
- `src/components/DraftList.tsx`: render draft titles, indicate selection, provide selection and New draft actions. Proposed props: drafts, selectedDraftId, onSelect, onCreate.
- `src/components/DraftEditor.tsx`: extend existing controlled editor with a title input and title-change callback; retain text input, counter and clear action.
- `src/components/DraftPreview.tsx`: receive selected draft text only and render it as Markdown. Retain the Show / Hide preview button.
- `src/App.css`: adapt layout for draft list and editor.

## Markdown preview
- Use a React-compatible Markdown rendering library to render the selected draft's text.
- Support headings, bold, italic, lists, links, blockquotes and code blocks.
- Keep raw HTML rendering disabled. Formatting toolbars, keyboard shortcuts, tables, task lists and syntax highlighting are out of scope.
- Continue editing and storing the original Markdown string. The character counter counts source characters, including Markdown syntax.
- Render the preview from the current selected draft without separate preview-text state. Preview visibility is not persisted and is not a dependency of the autosave effect.
- Style rendered Markdown elements using native CSS.

## Persistence
Refactor `src/utils/draftStorage.ts` to load and save a single JSON object containing `drafts: Draft[]` and `selectedDraftId: string | null`. Restore both during initialization and normalize selection using the rules above. Use an effect depending on both drafts and selectedDraftId so switching drafts also persists the selection. Preserve V1 data during transition. Exact storage key and migration implementation remain open decisions.

## Verification scenarios
- Creating a draft immediately opens it for editing with the default title.
- Create several drafts, rename them, edit their text, and switch between them without losing changes.
- Reload and verify both the saved collection and the last selected draft are restored.
- Verify fallback to the first draft when a saved ID is missing or stale, and null selection when the collection is empty.
- Clearing one draft must not change any other draft or its title.
- User verifies headings, bold, italic, lists, links, blockquotes and code blocks render correctly, and raw HTML is not rendered as HTML.
- User verifies Show / Hide preview and switching drafts display the correct selected draft's formatted content.
- User verifies editing and clearing while the preview is visible immediately updates the preview.
- User verifies the original Markdown source survives reload and the character count includes formatting symbols.

## Open decisions
- Storage key and migration implementation from V1.
- Deletion (deferred until basic multiple-draft workflow is working).

Status: agreed baseline for V2. Do not implement V2 until V1 is complete and verified. Resolve remaining open decisions before implementing the affected features.
