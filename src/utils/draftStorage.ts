import type { DraftCollection } from '../types/draft'

const STORAGE_KEY = 'message-drafts-v2'
const LEGACY_KEY = 'message-draft'

export function loadDrafts(): DraftCollection {
  const saved = localStorage.getItem(STORAGE_KEY)

  if (saved !== null) {
    const collection: DraftCollection = JSON.parse(saved)
    const selectedExists = collection.drafts.some(
      (draft) => draft.id === collection.selectedDraftId,
    )
    return {
      drafts: collection.drafts,
      selectedDraftId: selectedExists
        ? collection.selectedDraftId
        : (collection.drafts[0]?.id ?? null),
    }
  }

  const legacyText = localStorage.getItem(LEGACY_KEY)
  if (legacyText !== null) {
    return {
      drafts: [
        { id: 'imported-v1', title: 'Imported draft', text: legacyText },
      ],
      selectedDraftId: 'imported-v1',
    }
  }

  return { drafts: [], selectedDraftId: null }
}

export function saveDrafts(collection: DraftCollection): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(collection))
}
