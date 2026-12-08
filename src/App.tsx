import './App.css'
import { useEffect, useState } from 'react'
import DraftEditor from './components/DraftEditor'
import DraftList from './components/DraftList'
import DraftPreview from './components/DraftPreview'
import { loadDrafts, saveDrafts } from './utils/draftStorage'
import type { Draft } from './types/draft'

function App() {
  const [collection, setCollection] = useState(loadDrafts)
  const { drafts, selectedDraftId } = collection
  const selectedDraft = drafts.find((draft) => draft.id === selectedDraftId)
  const [isPreviewVisible, setIsPreviewVisible] = useState<boolean>(false)

  useEffect(() => {
    saveDrafts({ drafts, selectedDraftId })
  }, [drafts, selectedDraftId])

  function handleCreateDraft(): void {
    const draft: Draft = {
      id: crypto.randomUUID(),
      title: 'Untitled draft',
      text: '',
    }
    setCollection((current) => ({
      drafts: [...current.drafts, draft],
      selectedDraftId: draft.id,
    }))
  }

  function handleSelectDraft(id: string): void {
    setCollection((current) =>
      current.drafts.some((draft) => draft.id === id)
        ? { ...current, selectedDraftId: id }
        : current,
    )
  }

  function handleDraftChange(text: string): void {
    setCollection((current) => ({
      ...current,
      drafts: current.drafts.map((draft) =>
        draft.id === current.selectedDraftId ? { ...draft, text } : draft,
      ),
    }))
  }

  function handleTitleChange(title: string): void {
    setCollection((current) => ({
      ...current,
      drafts: current.drafts.map((draft) =>
        draft.id === current.selectedDraftId ? { ...draft, title } : draft,
      ),
    }))
  }

  function handleDeleteDraft(id: string): void {
    setCollection((current) => {
      const index = current.drafts.findIndex((draft) => draft.id === id)
      if (index === -1) return current
      const remaining = current.drafts.filter((draft) => draft.id !== id)
      return {
        drafts: remaining,
        selectedDraftId:
          current.selectedDraftId === id
            ? (remaining[index]?.id ?? remaining[index - 1]?.id ?? null)
            : current.selectedDraftId,
      }
    })
  }

  return (
    <main>
      <h1>Message Draft</h1>
      <DraftList
        drafts={drafts}
        selectedDraftId={selectedDraftId}
        onSelect={handleSelectDraft}
        onCreate={handleCreateDraft}
        onDelete={handleDeleteDraft}
      />
      <div className="draft-workspace">
        {selectedDraft ? (
          <>
            <DraftEditor
              title={selectedDraft.title}
              value={selectedDraft.text}
              onTitleChange={handleTitleChange}
              onChange={handleDraftChange}
              onClear={() => handleDraftChange('')}
            />
            <div className="draft-actions">
              <button
                type="button"
                aria-expanded={isPreviewVisible}
                onClick={() => setIsPreviewVisible((visible) => !visible)}
              >
                {isPreviewVisible ? 'Hide preview' : 'Show preview'}
              </button>
            </div>
            {isPreviewVisible && <DraftPreview value={selectedDraft.text} />}
          </>
        ) : (
          <p>No drafts yet. Create a new draft to start writing.</p>
        )}
      </div>
    </main>
  )
}

export default App
