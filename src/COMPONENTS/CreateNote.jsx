import React from "react";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
const CreateNote = ({
  notes,
  setNotes,
  title,
  setTitle,
  note,
  setNote,
  darkMode,
  editingNoteId,
  setEditingNoteId,
}) => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Prevent saving empty notes
    if (!title.trim() || !note.trim()) {
      alert("Please enter both a title and a note.");
      return;
    }

    if (editingNoteId) {
      // Update existing note
      const safeNotes = Array.isArray(notes) ? notes : [];
      const updatedNotes = safeNotes.map((n) =>
        n.id === editingNoteId
          ? {
              ...n,
              title,
              note,
            }
          : n
      );
      setNotes(updatedNotes);
      localStorage.setItem("notes", JSON.stringify(updatedNotes));

      // Clear edit mode and inputs
      setEditingNoteId(null);
      setTitle("");
      setNote("");

      // Navigate back to home
      navigate("/");
    } else {
      // Create a new note object
      const newNote = {
        id: Date.now(),
        title,
        note,
      };

      // Update local list and localStorage
      const safeNotes = Array.isArray(notes) ? notes : [];
      const updatedNotes = [...safeNotes, newNote];
      setNotes(updatedNotes);
      localStorage.setItem("notes", JSON.stringify(updatedNotes));

      // Clear inputs
      setTitle("");
      setNote("");
      navigate("/");
    }
  };
  return (
    <>
      <div
        className={`${
          darkMode ? "bg-gray-950" : "bg-blue-300"
        } min-h-screen flex items-center flex-col px-4 py-6 sm:px-6 md:px-8`}
      >
        <div className="bg-white w-full max-w-[95%] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[700px] h-auto min-h-[80px] sm:min-h-[100px] rounded-2xl mt-4 sm:mt-8 md:mt-12 lg:mt-[50px] pb-4 sm:pb-6">
          <form
            action=""
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 sm:gap-4 md:gap-6 lg:gap-10 mt-4 sm:mt-6 md:mt-8 lg:mt-10 px-4 sm:px-5 md:px-6"
          >
            <label
              htmlFor="note-title"
              className="font-bold text-gray-950 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 flex-1 min-w-0"
            >
              <span className="whitespace-nowrap text-sm sm:text-base md:text-lg">
                Note Title:
              </span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                id="note-title"
                placeholder="Title here..."
                className={`${
                  darkMode
                    ? "bg-gray-950 text-white"
                    : "bg-blue-300 text-gray-950"
                } rounded-[5px] p-2 sm:p-2.5 md:p-3 pl-2 sm:pl-2.5 md:pl-3 w-full sm:flex-1 min-w-0 text-xs sm:text-sm md:text-base`}
              />
            </label>

            <input
              type="submit"
              value={"SAVE"}
              className={`${
                darkMode
                  ? "bg-gray-950 text-white"
                  : "bg-blue-300 text-gray-950"
              } p-2 sm:p-2.5 md:p-3 px-4 sm:px-5 md:px-6  rounded-[5px] text-xs sm:text-sm md:text-base font-semibold cursor-pointer hover:opacity-90 transition-opacity w-full sm:w-auto sm:mr-0`}
            />
          </form>
        </div>
        <h1 className="text-white font-extrabold text-xl sm:text-2xl md:text-3xl lg:text-[30px] mt-4 sm:mt-6 md:mt-8 lg:mt-[30px] flex items-center gap-1.5">
          <PencilSquareIcon className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 lg:h-8 lg:w-8" />
        </h1>
        <textarea
          placeholder="Enter your note here..."
          id="text-area"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className={` ${
            darkMode ? " text-white" : " text-gray-950"
          } border-4 border-white mt-4 sm:mt-6 md:mt-7 w-full max-w-[95%] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[700px] h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] rounded-2xl p-3 sm:p-4 md:p-5 text-sm sm:text-base md:text-lg resize-y`}
        ></textarea>
      </div>
    </>
  );
};

export default CreateNote;
