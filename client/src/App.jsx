import API from "./api";
import Note from "./components/Note";
import CreateArea from "./components/CreateArea";
import { useEffect, useState } from "react";
import './App.css';

const App = () => {

  const [notes, setNotes] = useState([])

  useEffect(() => {
    fetchNotes()
  }, [])

  const fetchNotes = async () => {
    try {
      const res = await API.get("/")
      setNotes(res.data)
    } catch (error) {
      console.log("Error to fetch the notes", error)
    }
  }

  const addNote = async (newNote) => {
    try {
      const res = await API.post("/", newNote);
      setNotes(prevNotes => [...prevNotes, res.data])
    } catch (error) {
      console.error("Error adding note", error);
    }
  }

  const deleteNote = async (id) => {
    try {
      await API.delete(`/${id}`)
      setNotes(prevNotes => prevNotes.filter((note) => note._id !== id))
    } catch (error) {
      console.error("Error deleting note", error);
    }
  }

  const editNote = async (id, updatedNote) => {
    try {
      const res = await API.put(`/${id}`, updatedNote)
      setNotes(prevNotes => prevNotes.map((note) => note._id === id ? res.data : note))
    } catch (error) {
      console.error("Error editing note", error);
    }
  }

  return (
    <div>
      {/* ── Header ── */}
      <header className="app-header">
        <div className="app-header__icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        </div>
        <h1>My Notes</h1>
        <p className="app-header__subtitle">Capture your thoughts, ideas & inspiration</p>
      </header>

      {/* ── Create Area ── */}
      <CreateArea onAdd={addNote} />

      {/* ── Notes Section ── */}
      {notes.length > 0 ? (
        <section>
          <div className="notes-section__header">
            <span className="notes-section__title">Your Notes</span>
            <span className="notes-section__count">{notes.length}</span>
            <div className="notes-section__line" />
          </div>
          <div className="notes-grid">
            {notes.map((note, index) => (
              <Note
                key={note._id}
                id={note._id}
                title={note.title}
                content={note.content}
                onDelete={deleteNote}
                onEdit={editNote}
                style={{ animationDelay: `${index * 60}ms` }}
              />
            ))}
          </div>
        </section>
      ) : (
        <div className="empty-state">
          <div className="empty-state__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <p className="empty-state__title">No notes yet</p>
          <p className="empty-state__subtitle">Create your first note above to get started!</p>
        </div>
      )}
    </div>
  )
}

export default App;