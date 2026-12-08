type DraftPreviewProps = {
  value: string
}

function DraftPreview({ value }: DraftPreviewProps) {
  return (
    <section>
      <h2>Preview</h2>
      <p className="draft-preview">{value}</p>
    </section>
  )
}

export default DraftPreview
