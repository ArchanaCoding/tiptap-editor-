import { useEffect, useMemo, useRef, useState } from 'react'

function htmlToNodes(html) {
  const container = document.createElement('div')
  container.innerHTML = html
  return Array.from(container.childNodes)
}

export default function PaginatedPreview({ html, docTitle }) {
  const [pages, setPages] = useState([])
  const measureRef = useRef(null)

  const nodes = useMemo(() => htmlToNodes(html || ''), [html])

  useEffect(() => {
    if (!measureRef.current) return
    const sandbox = measureRef.current
    sandbox.innerHTML = ''

    const stage = document.createElement('div')
    stage.className = 'ProseMirror'
    sandbox.appendChild(stage)

    const usableHeight = 980

    const allPages = []
    let currentHTML = ''

    const flushPage = () => {
      allPages.push(currentHTML)
      currentHTML = ''
      stage.innerHTML = ''
    }

    for (const node of nodes) {
      if (node.nodeType === 1 && node.classList.contains('page-break')) {
        flushPage()
        continue
      }

      const clone = node.cloneNode(true)
      stage.innerHTML = currentHTML
      stage.appendChild(clone)

      if (stage.getBoundingClientRect().height > usableHeight) {
        flushPage()
        currentHTML += clone.outerHTML
        stage.innerHTML = currentHTML
      } else {
        currentHTML = stage.innerHTML
      }
    }
    if (currentHTML.trim()) flushPage()

    setPages(allPages)
  }, [nodes])

  return (
    <div className="printContainer">
      {pages.map((content, i) => (
        <div className="page" key={i}>
          <div className="header">
            <span>{docTitle}</span>
            <span>Page {i + 1}</span>
          </div>
          <div className="content" dangerouslySetInnerHTML={{ __html: content }} />
          <div className="footer">
            <span>Confidential</span>
            <span>{new Date().toLocaleDateString()}</span>
          </div>
        </div>
      ))}
      <div ref={measureRef} className="measureSandbox"></div>
    </div>
  )
}
