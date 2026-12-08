import './App.css'

import { useEffect, useState } from 'react'
import DraftEditor from './components/DraftEditor'
import DraftPreview from './components/DraftPreview'
import { loadDraft, saveDraft } from './utils/draftStorage'

function App() {
  const [draft, setDraft] = useState<string>(loadDraft)
  const [isPreviewVisible, setIsPreviewVisible] = useState<boolean>(false)

  useEffect(() => {
    saveDraft(draft)
  }, [draft])

  function handleDraftChange(value: string): void {
    setDraft(value)
  }

  function handleClearDraft(): void {
    setDraft('')
  }

  return (
    <main>
      <h1>Message Draft</h1>
      <DraftEditor
        value={draft}
        onChange={handleDraftChange}
        onClear={handleClearDraft}
      />
      <button
        type="button"
        aria-expanded={isPreviewVisible}
        onClick={() => setIsPreviewVisible((visible) => !visible)}
      >
        {isPreviewVisible ? 'Hide preview' : 'Show preview'}
      </button>
      {isPreviewVisible && <DraftPreview value={draft} />}
    </main>
  )
}

export default App
