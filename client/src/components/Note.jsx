import { useState } from "react"

const Note = ({ id, title, content, onDelete, onEdit, style }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editedNote, setEditedNote] = useState({ title, content })

  function handleEditChange(e) {
    const { name, value } = e.target;
    setEditedNote(prev => ({ ...prev, [name]: value }))
  }

  function handleSave() {
    if (!editedNote.title.trim() || !editedNote.content.trim()) return;
    onEdit(id, editedNote);
    setIsEditing(false);
  }

  function handleCancel() {
    setEditedNote({ title, content });
    setIsEditing(false);
  }

  return (
    <div className={`note ${isEditing ? 'note--editing' : ''}`} style={style}>
      {isEditing ? (
        <>
          <input
            className="note__edit-input"
            type="text"
            name="title"
            value={editedNote.title}
            onChange={handleEditChange}
            placeholder="Note title..."
            autoFocus
          />
          <textarea
            className="note__edit-textarea"
            name="content"
            value={editedNote.content}
            onChange={handleEditChange}
            placeholder="Note content..."
            rows={3}
          />
          <div className="note__footer">
            <button className="note__cancel-btn" onClick={handleCancel} id={`cancel-note-${id}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
              Cancel
            </button>
            <button className="note__save-btn" onClick={handleSave} id={`save-note-${id}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Save
            </button>
          </div>
        </>
      ) : (
        <>
          <h2 className="note__title">{title}</h2>
          <p className="note__content">{content}</p>
          <div className="note__footer">
            <button
              className="note__edit-btn"
              onClick={() => {
                setEditedNote({ title, content });
                setIsEditing(true);
              }}
              id={`edit-note-${id}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Edit
            </button>
            <button
              className="note__delete-btn"
              onClick={() => onDelete(id)}
              id={`delete-note-${id}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default Note;