import { useState, useRef } from 'react'
import Editor from './components/Editor'
import PaginatedPreview from './components/PaginatedPreview'
import html2pdf from 'html2pdf.js'

export default function App() {
  const [content, setContent] = useState('')
  const previewRef = useRef()

  const handleExport = () => {
    const opt = {
      margin:       0,
      filename:     'document.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    }
    html2pdf().from(previewRef.current).set(opt).save()
  }

  return (
    <div className="app">
      <div className="panel">
        <div className="panel-header">
          <h3>Editor</h3>
        </div>
        <div className="panel-body">
          <Editor onUpdate={setContent} />
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h3>Preview</h3>
          <button className="btn primary" onClick={handleExport}>Download PDF</button>
        </div>
        <div className="panel-body">
          <div ref={previewRef} className="preview-container">
            <PaginatedPreview html={content} docTitle="Draft Document" />
          </div>
        </div>
      </div>
    </div>
  )
}
