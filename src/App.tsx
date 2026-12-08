import './App.css'

import { useEffect, useState } from 'react'
import DraftEditor from './components/DraftEditor'
import { loadDraft, saveDraft } from './utils/draftStorage'

function App() {
  const [draft, setDraft] = useState<string>(loadDraft)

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
    </main>
  )
}

export default App
