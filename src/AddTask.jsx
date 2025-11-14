import React from "react";

const AddTask = ({ input, setInput, handleAddTask, editIndex }) => {
  return (
    <div className="flex flex-col sm:flex-row mb-4 gap-2 w-full">
      <input
        type="text"
        placeholder="Write your task here..."
        className="
          grow px-3 py-2 
          rounded-lg sm:rounded-l-lg sm:rounded-r-none
          bg-white/90 text-gray-800 
          focus:outline-none focus:ring-2 focus:ring-cyan-400 
          shadow-inner
          w-full
        "
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        onClick={handleAddTask}
        className="
          bg-blue-800 text-[#e0faff]
          px-4 py-2 
          rounded-lg sm:rounded-r-lg sm:rounded-l-none
          font-bold 
          hover:bg-blue-700 active:scale-95 
          transition shadow-md hover:shadow-lg
          w-full sm:w-auto
        "
      >
        {editIndex !== null ? "✎" : "+"}
      </button>
    </div>
  );
};

export default AddTask;