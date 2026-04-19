import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const NotesContext = createContext();

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error("useNotes must be used within a NotesProvider");
  }
  return context;
};

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const res = await api.get("/notes");
      setNotes(res.data);
    } catch (err) {
      setError("Failed to fetch notes");
    } finally {
      setLoading(false);
    }
  };

  const createNote = async (note) => {
    try {
      const newNote = {
        ...note,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        archived: false,
      };
      const res = await api.post("/notes", newNote);
      setNotes((prev) => [...prev, res.data]);
    } catch (err) {
      setError("Create failed");
    }
  };

  const updateNote = async (id, updates) => {
    try {
      const res = await api.patch(`/notes/${id}`, {
        ...updates,
        updatedAt: new Date().toISOString(),
      });
      setNotes((prev) => prev.map((n) => (n.id === id ? res.data : n)));
    } catch {
      setError("Update failed");
    }
  };

  const deleteNote = async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch {
      setError("Delete failed");
    }
  };

  const toggleArchive = async (id) => {
    const note = notes.find((n) => n.id === id);
    if (!note) return;
    try {
      const res = await api.patch(`/notes/${id}`, {
        archived: !note.archived,
        updatedAt: new Date().toISOString(),
      });
      setNotes((prev) => prev.map((n) => (n.id === id ? res.data : n)));
    } catch (err) {
      setError("Archive failed");
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <NotesContext.Provider
      value={{
        notes,
        loading,
        error,
        createNote,
        updateNote,
        deleteNote,
        toggleArchive,
        fetchNotes,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};