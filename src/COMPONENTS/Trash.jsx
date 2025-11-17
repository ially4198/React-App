import React, { useState, useRef } from "react";
import { TrashIcon } from '@heroicons/react/24/solid'
const Trash = ({ deletedNotes, darkMode, setDeletedNotes, notes, setNotes, searchQuery }) => {

  const [menuPosition, setMenuPosition] = useState(null);
  const [activeNoteId, setActiveNoteId] = useState(null);
  const timerRef = useRef(null);

  const handleContextMenu = (e, deletedNoteId) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    setMenuPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setActiveNoteId(deletedNoteId);
  };
  const handleTouchStart = (e, deletedNoteId) => {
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
      setActiveNoteId(deletedNoteId);
    }, 350); 
  };
  const handleTouchEnd = () => {
    clearTimeout(timerRef.current);
  };
  const handleRestore = () => {
    const noteToRestore = deletedNotes.find((deletedNote) => deletedNote.id === activeNoteId);
    if (noteToRestore) {
      const updatedDeletedNotes = deletedNotes.filter((deletedNote) => deletedNote.id !== activeNoteId);
      const updatedNotes = [...notes, noteToRestore];
      setDeletedNotes(updatedDeletedNotes);
      setNotes(updatedNotes);
      localStorage.setItem("deletedNotes", JSON.stringify(updatedDeletedNotes));
      localStorage.setItem("notes", JSON.stringify(updatedNotes));
    }
    closeMenu();
  };
  const handleDelete = () => {
    const updatedDeletedNotes = deletedNotes.filter((deletedNote) => deletedNote.id !== activeNoteId);
    setDeletedNotes(updatedDeletedNotes);
    localStorage.setItem("deletedNotes", JSON.stringify(updatedDeletedNotes));
    closeMenu();
  }
  const closeMenu = () => {
    setMenuPosition(null);
    setActiveNoteId(null);
  };
  
  // Filter deleted notes based on search query
  const filteredDeletedNotes = deletedNotes.filter((deletedNote) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      deletedNote.title.toLowerCase().includes(query) ||
      deletedNote.note.toLowerCase().includes(query)
    );
  });
  
  return (
    <>
      <div
        className={`${
          darkMode ? "bg-gray-950" : "bg-blue-300"
        } min-h-screen flex items-center flex-col`}
      >
       <TrashIcon className={`${
                darkMode ? "text-white" : "text-gray-950"
              } h-7 w-7 mt-6`} />
        {filteredDeletedNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-[200px]">
            {searchQuery.trim() ? (
              <h1 className={`${
                darkMode ? "text-white" : "text-gray-950"
              } text-2xl font-bold`} >No deleted notes found matching "{searchQuery}"</h1>
            ) : (
              <h1 className={`${
                darkMode ? "text-white" : "text-gray-950"
              } text-2xl font-bold`} >Trash is empty!</h1>
            )}
          </div>
        ) : (
          filteredDeletedNotes.map((deletedNote) => {
            const preview =
              deletedNote.note.length > 20
                ? `${deletedNote.note.slice(0, 20).trimEnd()}...`
                : deletedNote.note;
            return (
              <div
                key={deletedNote.id}
                onContextMenu={(e) => handleContextMenu(e, deletedNote.id)}
                onTouchStart={(e) => handleTouchStart(e, deletedNote.id)}
                onTouchEnd={handleTouchEnd}
                onClick={closeMenu}
                className={`relative ${
                  darkMode ? "bg-white text-gray-950" : "bg-white text-gray-950"
                } w-[70%] h-30 sm:w-[500px] rounded-2xl mt-[50px] p-4 border-2 border-gray-950 touch-none `}
              >
                <h2 className="text-2xl font-bold">Title: {deletedNote.title}</h2>
                <p>Date: {new Date(deletedNote.id).toLocaleDateString()}</p>
                <p>Note: {preview}</p>
                {menuPosition && activeNoteId === deletedNote.id && (
                  <div
                    className="absolute z-10 bg-gray-700 text-white p-2 rounded-md shadow-md w-[100px] h-[150px] flex flex-col items-center justify-center gap-2"
                    style={{
                      top: `${menuPosition.y}px`,
                      left: `${menuPosition.x}px`,
                    }}
                  >
                    <button
                      onClick={handleRestore}
                      className="bg-gray-950 text-white p-2 rounded-md w-full"
                    >
                      Restore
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

export default Trash;
