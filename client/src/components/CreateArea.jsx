import { useState } from "react"

const CreateArea = ({ onAdd }) => {
  const [note, setNote] = useState({ title: "", content: "" })

  function handleChange(e) {
    const { name, value } = e.target;
    setNote(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!note.title.trim() || !note.content.trim()) return;
    onAdd(note);
    setNote({ title: "", content: "" })
  }

  return (
    <form className="create-area" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        onChange={handleChange}
        value={note.title}
        placeholder="Note title..."
        autoComplete="off"
        id="create-title"
      />
      <textarea
        name="content"
        onChange={handleChange}
        value={note.content}
        placeholder="What's on your mind?"
        rows={3}
        id="create-content"
      />
      <button type="submit" className="create-area__btn" id="create-submit">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Add Note
      </button>
    </form>
  )
}

export default CreateArea