import type { Draft } from '../types/draft'

type DraftListProps = {
  drafts: Draft[]
  selectedDraftId: string | null
  onSelect: (id: string) => void
  onCreate: () => void
  onDelete: (id: string) => void
}

function DraftList({
  drafts,
  selectedDraftId,
  onSelect,
  onCreate,
  onDelete,
}: DraftListProps) {
  return (
    <section className="draft-sidebar" aria-label="Saved drafts">
      <button type="button" onClick={onCreate}>
        New draft
      </button>
      <ul className="draft-list">
        {drafts.map((draft) => (
          <li key={draft.id}>
            <button
              type="button"
              aria-pressed={draft.id === selectedDraftId}
              onClick={() => onSelect(draft.id)}
            >
              {draft.title || 'Untitled draft'}
            </button>
            <button
              type="button"
              className="delete-draft"
              aria-label={`Delete draft: ${draft.title || 'Untitled draft'}`}
              title={`Delete draft: ${draft.title || 'Untitled draft'}`}
              onClick={() => onDelete(draft.id)}
            >
              <span aria-hidden="true">×</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default DraftList
