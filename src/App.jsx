import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import NavBar from "./COMPONENTS/NavBar";
import CreateNote from "./COMPONENTS/CreateNote";
import HomePage from "./COMPONENTS/HomePage";
import Trash from "./COMPONENTS/Trash";

const App = () => {
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [deletedNotes, setDeletedNotes] = useState([]);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    const storedDeletedNotes =
      JSON.parse(localStorage.getItem("deletedNotes")) || [];
    setNotes(storedNotes);
    setDeletedNotes(storedDeletedNotes);
  }, []);
  
  // Load theme from localStorage on mount
  const [darkMode, setDarkMode] = useState(() => {
    const storedTheme = localStorage.getItem("darkMode");
    return storedTheme !== null ? JSON.parse(storedTheme) : true;
  });
  
  // Save theme to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);
  
  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <>
      <NavBar darkMode={darkMode} toggleTheme={toggleTheme} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              notes={notes}
              darkMode={darkMode}
              setNotes={setNotes}
              deletedNotes={deletedNotes}
              setDeletedNotes={setDeletedNotes}
              setEditingNoteId={setEditingNoteId}
              setTitle={setTitle}
              setNote={setNote}
              searchQuery={searchQuery}
            />
          }
        />
        <Route
          path="/create"
          element={
            <CreateNote
              notes={notes}
              setNotes={setNotes}
              title={title}
              setTitle={setTitle}
              note={note}
              setNote={setNote}
              darkMode={darkMode}
              editingNoteId={editingNoteId}
              setEditingNoteId={setEditingNoteId}
            />
          }
        />
        <Route
          path="/trash"
          element={
            <Trash
              setDeletedNotes={setDeletedNotes}
              deletedNotes={deletedNotes}
              darkMode={darkMode}
              notes={notes}
              setNotes={setNotes}
              searchQuery={searchQuery}
            />
          }
        />
      </Routes>
    </>
  );
};

export default App;
