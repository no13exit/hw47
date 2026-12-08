type DraftEditorProps = {
  value: string
  onChange: (value: string) => void
  onClear: () => void
}

function DraftEditor({ value, onChange, onClear }: DraftEditorProps) {
  return (
    <div>
      <label htmlFor="draft">Message</label>
      <textarea
        id="draft"
        rows={8}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <p className="character-count">Characters: {value.length}</p>
      <button type="button" onClick={onClear}>
        Clear draft
      </button>
    </div>
  )
}

export default DraftEditor
