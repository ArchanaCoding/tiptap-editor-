import { useEffect } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import PageBreak from './PageBreak'

export default function Editor({ onUpdate }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: 'Start drafting…' }),
      PageBreak,
    ],
    content: '<h2>Sample Document</h2><p>Write your legal draft here...</p>',
    onUpdate: ({ editor }) => {
      onUpdate(editor.getHTML())
    }
  })

  useEffect(() => {
    if (editor) onUpdate(editor.getHTML())
  }, [editor])

  if (!editor) return null

  return (
    <div>
      <div className="toolbar">
        <button onClick={() => editor.chain().focus().toggleBold().run()}>Bold</button>
        <button onClick={() => editor.chain().focus().toggleItalic().run()}>Italic</button>
        <button onClick={() => editor.chain().focus().insertPageBreak().run()}>Page Break</button>
      </div>
      <div className="editor">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}
