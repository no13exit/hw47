import './App.css'

import { useState } from 'react'
import DraftEditor from './components/DraftEditor'

function App() {
  const [draft, setDraft] = useState<string>('')

  function handleDraftChange(value: string): void {
    setDraft(value)
  }

  return (
    <main>
      <h1>Message Draft</h1>
      <DraftEditor value={draft} onChange={handleDraftChange} />
    </main>
  )
}

export default App
