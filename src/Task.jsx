import React from "react";

const Task = ({ task, index, handleToggleComplete, handleEdit, handleDelete }) => {
  return (
    <div
      className={`flex justify-between items-center px-3 py-2 rounded-lg shadow-md transition-all duration-200 ${
        task.completed
          ? "bg-cyan-300 line-through text-[#0f172a] opacity-80"
          : "bg-cyan-100 text-[#0f172a] font-semibold hover:bg-cyan-200"
      }`}
    >
      <span className="truncate">{task.text}</span>
      <div className="flex items-center space-x-2 text-lg">
        <button
          onClick={() => handleToggleComplete(index)}
          className="hover:text-green-700 transition hover:scale-110"
          title={task.completed ? "Undo" : "Mark complete"}
        >
          {task.completed ? "↩" : "✔"}
        </button>
        <button
          onClick={() => handleEdit(index)}
          className="hover:text-blue-700 transition hover:scale-110"
          title="Edit task"
        >
          ✎
        </button>
        <button
          onClick={() => handleDelete(index)}
          className="hover:text-red-700 transition hover:scale-110"
          title="Delete task"
        >
          🗑
        </button>
      </div>
    </div>
  );
};

export default Task;
