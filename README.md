# HW47 — Message Draft with Autosave

A small React + TypeScript application built with Vite and native CSS. Write a message, see its character count, clear it, and toggle a plain-text preview. The draft is saved automatically in the current browser.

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

## How it works

`App.tsx` owns the draft string and preview visibility. `DraftEditor` receives the draft and typed callbacks through props. Its textarea is controlled by React state, and the character count comes from `value.length` rather than separate state. This counts JavaScript string length; some emoji can count as more than one.

`loadDraft` reads the `message-draft` localStorage key and returns an empty string when it is absent. `saveDraft` stores the string directly, including an empty string after clearing. JSON conversion is unnecessary for a single string.

`DraftPreview` displays the same draft, preserving line breaks. It starts hidden after reload. Markdown and multiple drafts are future V2 features, not part of this implementation.

## Assignment questions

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

## Verification results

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

## Project documents

- [V1 specification](SPEC.md)
- [Implementation plan and delivery status](PLAN.md)
- [Project instructions](AGENTS.md)
- [Future V2 specification](SPEC_V2.md) — deferred until V1 is finished; implementation will use a separate branch.
