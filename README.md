# HW47 — Message Draft with Autosave

A React + TypeScript application built with Vite and native CSS. V2 supports multiple named drafts, automatic browser persistence, per-draft deletion and Markdown preview. The original HW47 implementation is preserved in V1 history.

## Installation and startup

Install Node.js and npm. This project was built and checked with Node.js 26.4.0 and npm 11.17.0.

From the repository root:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Use the same hostname and port when testing persistence: localStorage belongs to a specific origin.

```sh
npm run build         # TypeScript check and production build in dist/
npm run preview       # Serve the production build locally
npm run lint          # ESLint checks
npm run format:check  # Check code formatting
npm run format        # Format code
```

Existing project Markdown documentation is excluded from automatic formatting.

## How V2 works

`App.tsx` owns a collection state object containing `drafts` and `selectedDraftId`. Each draft has an ID, title and text. The selected draft is derived with `find`, not duplicated in state. Creation and deletion update the collection and selection together.

- **New draft** creates and selects an empty draft titled Untitled draft.
- Click a draft title to select it. Edit its title and text directly; changes save automatically.
- **Clear draft** empties only the selected draft's text, keeping its title.
- The **×** beside each title deletes that draft immediately, including its title and text. There is no undo. Deleting another draft preserves the current selection; deleting the selected draft selects the next item, then the previous item if needed. Deleting the last draft shows an empty state.
- At widths of 900px and above, the draft list occupies the right column. On smaller screens it appears above the editor.

`DraftEditor` receives typed props and callbacks. Its textarea is controlled by state. The counter uses the source string's `length`, including Markdown syntax; some emoji count as more than one.

### Storage and V1 migration

`loadDrafts` restores a JSON object from `message-drafts-v2`. `saveDrafts` saves the collection and selection. The autosave effect depends on `[drafts, selectedDraftId]`, so selecting a draft also persists the selection. A missing or stale selected ID falls back to the first draft, or null for an empty collection.

Only when the V2 key is absent, an existing V1 `message-draft` string is imported as a draft titled Imported draft. The original key is left untouched. An empty V2 collection remains empty after reload and does not re-import V1. Without either key, the app starts with no drafts.

Storage remains local to this browser profile and origin; there is no server or cross-device sync. The current implementation assumes valid app-generated storage and available localStorage; malformed stored JSON or blocked storage is not handled with a recovery UI.

### Markdown preview

Show / Hide preview renders the selected draft through `react-markdown`. Headings, bold, italic, lists, links, blockquotes and code blocks are supported. Raw HTML is omitted via `skipHtml`. There is no formatting toolbar, custom keyboard shortcuts, table/task-list plugin or syntax highlighting.

The editor and storage retain the original Markdown source. Preview visibility starts false after reload and is not an autosave dependency. Regular paragraph line breaks remain visible; code blocks retain their formatting.

## Original V1 assignment questions

These answers describe the single-draft homework implementation. V2 uses `loadDrafts` and saves the collection plus selected ID as described above.


1. **Why would text disappear on reload if stored only in useState?**
   React state lives in the running page's memory. Reloading starts the application again, so that memory is lost unless the text was saved somewhere persistent.

2. **What does useEffect do here?**
   It synchronizes the current draft with localStorage after the initial render and when the draft changes. Typing and clearing update state; the effect performs the saving.

3. **Why is draft an effect dependency?**
   React needs to rerun the saving effect when the text changes. With an empty dependency array, later edits would not be saved.

4. **Why read the saved draft when initializing state?**
   The first state value should already contain the saved message. Passing `loadDraft` to `useState` provides a lazy initializer rather than reading storage on every render. Starting with an empty string could let the saving effect overwrite the existing draft before it is restored. In development, React Strict Mode may call the initializer twice to check purity.

5. **Is the draft available on another computer?**
   No. localStorage is local to this browser profile and site origin; this app has no server or synchronization. Clearing browser site data also removes the saved draft.

6. **Should preview visibility be an autosave dependency?**
   No. Showing or hiding the preview does not change the draft. The saving effect reads only `draft`, so its dependency array is `[draft]`.

## V1 verification results

Automated checks passed after the final V1 implementation: `npm run build`, `npm run lint`, and `npm run format:check`.

The user performed the browser checks and reported passing results during implementation. The agent did not perform browser verification.

| Scenario | Result |
| --- | --- |
| Type and edit text in the controlled textarea | User-verified pass |
| Character count updates; clearing resets count to zero | User-verified pass |
| Type text, reload, and restore the saved draft | User-verified pass |
| Edit restored text, reload, and restore the latest version | User-verified pass |
| Clear and reload; old text does not return | User-verified pass |
| Show/hide preview and display current multiline text | User-verified pass |
| Responsive styling on desktop and mobile | User-verified pass |

To repeat the persistence check, type a message, reload, edit it and reload again, then clear and reload. Confirm the latest text survives both reloads and the cleared message stays empty.

## V2 verification results

- Build, ESLint and formatting checks passed for the completed V2 implementation.
- Node checks using an in-memory storage stub passed for empty startup, V1 import, save/load round trip, preservation of the V1 key, restored/fallback selection, and an empty V2 collection preventing re-import.
- Server-render checks passed for Markdown headings, emphasis, lists, links, quotes, code blocks, omitted raw HTML and empty input.
- The user confirmed that Markdown preview works. The agent did not perform browser checks.
- Final user confirmation is still pending for the complete multi-draft workflow and latest responsive layout. A commit alone is not recorded as a test result.

Final manual checklist:

1. Create two drafts, rename and edit each, switch between them, and reload. Confirm texts, titles and the selected draft are restored.
2. Clear one draft; confirm its title and the other draft remain unchanged after reload.
3. Delete an unselected draft with × and confirm selection stays unchanged. Delete the selected draft and check next/previous selection. Delete all drafts and reload; the empty state must remain.
4. Confirm the preview follows the selected draft and retains the original Markdown source after reload.
5. Check above and below 900px, including long titles, code blocks, keyboard focus and accessible delete controls.

## Project documents

- [V1 specification](SPEC.md)
- [Implementation plan and delivery status](PLAN.md)
- [Project instructions](AGENTS.md)
- [V2 specification and completion status](SPEC_V2.md) — implemented on `feature/v2-multiple-drafts`.
