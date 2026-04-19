import React, { useState } from "react";
import { useNotes } from "../Context/NotesContext";
import "../App.css";

function NotesApp() {
  const { notes, loading, error, createNote, deleteNote, toggleArchive, updateNote } = useNotes();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return;

    if (editingId) {
      updateNote(editingId, { title, content });
      setEditingId(null);
    } else {
      createNote({ title, content });
    }
    setTitle(""); setContent("");
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div className="container"><h2>Updating...</h2></div>;

  return (
    <div className="container">
      <header style={{textAlign: 'center', marginBottom: '40px'}}>
        <h1 style={{fontSize: '3.5rem', marginBottom: '10px'}}>My Notes</h1>
      </header>

      {/* Search Bar */}
      <input 
        className="search-bar"
        placeholder="Search notes..." 
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {/* Form Section */}
      <form className="note-form" onSubmit={handleSubmit}>
        <input 
          placeholder="Title" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
        />
        <textarea 
          placeholder="What's on your mind?" 
          value={content} 
          onChange={(e) => setContent(e.target.value)} 
        />
        <div style={{display: 'flex', gap: '10px'}}>
          <button type="submit" className="btn-save" style={{flex: 2}}>
            {editingId ? "Update Note" : "Save Note"}
          </button>
          {editingId && (
            <button 
              type="button" 
              className="btn-action" 
              style={{flex: 1}} 
              onClick={() => {setEditingId(null); setTitle(""); setContent("");}}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {error && <p style={{color: '#f87171', textAlign: 'center'}}>{error}</p>}

      {/* Notes List */}
      <div className="notes-list">
        {filteredNotes.map(note => (
          <div key={note.id} className="note-card" style={{ opacity: note.archived ? 0.4 : 1 }}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <div className="actions">
              <button className="btn-action" onClick={() => {
                setEditingId(note.id);
                setTitle(note.title);
                setContent(note.content);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}>Edit</button>
              
              <button className="btn-action" onClick={() => toggleArchive(note.id)}>
                {note.archived ? "Restore" : "Archive"}
              </button>
              
              <button className="btn-action btn-delete" onClick={() => deleteNote(note.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NotesApp;