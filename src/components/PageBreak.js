import { Node } from '@tiptap/core'

const PageBreak = Node.create({
  name: 'pageBreak',
  group: 'block',
  atom: true,
  selectable: true,
  parseHTML() {
    return [{ tag: 'hr.page-break' }]
  },
  renderHTML() {
    return ['hr', { class: 'page-break' }]
  },
  addCommands() {
    return {
      insertPageBreak: () => ({ commands }) => {
        return commands.insertContent({ type: this.name })
      },
    }
  },
})

export default PageBreak
