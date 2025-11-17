import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
const HomePage = ({
  notes,
  darkMode,
  setNotes,
  deletedNotes,
  setDeletedNotes,
  setEditingNoteId,
  setTitle,
  setNote,
  searchQuery,
}) => {
  const navigate = useNavigate();
  const [menuPosition, setMenuPosition] = useState(null);
  const [activeNoteId, setActiveNoteId] = useState(null);
  const timerRef = useRef(null);
  const handleContextMenu = (e, noteId) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    setMenuPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setActiveNoteId(noteId);
  };
  const handleTouchStart = (e, noteId) => {
    const touch = e.touches[0];
    const target = e.currentTarget;
    const touchPoint = {
      x: touch.clientX,
      y: touch.clientY,
    };
    timerRef.current = setTimeout(() => {
      if (!target) return;
      const rect = target.getBoundingClientRect();
      setMenuPosition({
        x: touchPoint.x - rect.left,
        y: touchPoint.y - rect.top,
      });
      setActiveNoteId(noteId);
    }, 350); 
  };
  const handleTouchEnd = () => {
    clearTimeout(timerRef.current);
  };
  const handleEdit = () => {
    const noteToEdit = notes.find((note) => note.id === activeNoteId);
    if (noteToEdit) {
      setEditingNoteId(activeNoteId);
      setTitle(noteToEdit.title);
      setNote(noteToEdit.note);
      navigate("/create");
    }
    closeMenu();
  };
  const handleDelete = () => {
    const removedNote = notes.find((note) => note.id === activeNoteId);
    const updatedNotes = notes.filter((note) => note.id !== activeNoteId);
    const deletedNotes = JSON.parse(localStorage.getItem("deletedNotes")) || [];
    const updatedDeletedNotes = [...deletedNotes, removedNote];
    setNotes(updatedNotes);
    setDeletedNotes(updatedDeletedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
    localStorage.setItem("deletedNotes", JSON.stringify(updatedDeletedNotes));
    closeMenu();
  };
  const closeMenu = () => {
    setMenuPosition(null);
    setActiveNoteId(null);
  };
  
  // Filter notes based on search query
  const filteredNotes = notes.filter((note) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      note.title.toLowerCase().includes(query) ||
      note.note.toLowerCase().includes(query)
    );
  });
  
  return (
    <>
      <div
        className={`${
          darkMode ? "bg-gray-950" : "bg-blue-300"
        } min-h-screen flex items-center flex-col`}
      >
        {filteredNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-[200px]">
            {searchQuery.trim() ? (
              <h1 className={`${
                darkMode ? "text-white" : "text-gray-950"
              } text-2xl font-bold`} >No notes found matching "{searchQuery}"</h1>
            ) : (
              <>
                <h1 className={`${
                darkMode ? "text-white" : "text-gray-950"
              } text-2xl font-bold`} >Create New Notes</h1>
                <Link to="/create" className="bg-gray-800 text-white p-1 rounded-md w-[30%] text-center mt-5 text-3xl">+</Link>
              </>
            )}
          </div>
        ) : (
          filteredNotes.map((note) => {
            const preview =
              note.note.length > 20
                ? `${note.note.slice(0, 20).trimEnd()}...`
                : note.note;
            return (
              <div
                key={note.id}
                onContextMenu={(e) => handleContextMenu(e, note.id)}
                onTouchStart={(e) => handleTouchStart(e, note.id)}
                onTouchEnd={handleTouchEnd}
                onClick={closeMenu}
                className={`relative ${
                  darkMode ? "bg-white text-gray-950" : "bg-white text-gray-950"
                } w-[70%] h-40 sm:w-[500px] rounded-2xl mt-[50px] p-4 border-2 border-gray-950 touch-none`}
              >
                <h2 className="text-2xl font-bold overflow-hidden">Title: {note.title}</h2>
                <p>Date: {new Date(note.id).toLocaleDateString()}</p>
                <p>Note: {preview}</p>
                {menuPosition && activeNoteId === note.id && (
                  <div
                    className="absolute z-10 bg-gray-700 text-gray-950 p-2 rounded-md shadow-md w-[100px] h-[150px] flex flex-col items-center justify-center gap-2"
                    style={{
                      top: `${menuPosition.y}px`,
                      left: `${menuPosition.x}px`,
                    }}
                  >
                    <button
                      onClick={handleEdit}
                      className="bg-gray-950 text-white p-2 rounded-md w-full"
                    >
                      Edit
                    </button>
                    <button
                      onClick={handleDelete}
                      className="bg-gray-950 text-white p-2 rounded-md w-full"
                    >
                      Delete
                    </button>
                    <button
                      onClick={closeMenu}
                      className="bg-gray-950 text-white p-2 rounded-md w-full"
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </>
  );
};

export default HomePage;
