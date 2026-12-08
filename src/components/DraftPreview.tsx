import Markdown from 'react-markdown'

type DraftPreviewProps = {
  value: string
}

function DraftPreview({ value }: DraftPreviewProps) {
  return (
    <section>
      <h2>Preview</h2>
      <div className="draft-preview">
        <Markdown skipHtml>{value}</Markdown>
      </div>
    </section>
  )
}

export default DraftPreview
