export type Draft = {
  id: string
  title: string
  text: string
}

export type DraftCollection = {
  drafts: Draft[]
  selectedDraftId: string | null
}
