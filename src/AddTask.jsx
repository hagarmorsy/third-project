import React from "react";

const AddTask = ({ input, setInput, handleAddTask, editIndex }) => {
  return (
    <div className="flex mb-4">
      <input
        type="text"
        placeholder="Write your task here..."
        className="grow px-3 py-2 rounded-l-lg bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-cyan-400 shadow-inner"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        onClick={handleAddTask}
        className="bg-blue-800 text-[#e0faff] px-3 py-2 rounded-r-lg font-bold hover:bg-blue-700 active:scale-95 transition shadow-md hover:shadow-lg"
      >
        {editIndex !== null ? "✎" : "+"}
      </button>
    </div>
  );
};

export default AddTask;
