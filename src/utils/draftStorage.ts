const DRAFT_STORAGE_KEY = 'message-draft'

export function loadDraft(): string {
  return localStorage.getItem(DRAFT_STORAGE_KEY) ?? ''
}

export function saveDraft(draft: string): void {
  localStorage.setItem(DRAFT_STORAGE_KEY, draft)
}
