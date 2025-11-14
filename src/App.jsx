import React, { useState } from "react";
import "./App.css";
import AddTask from "./AddTask";
import TaskList from "./TaskList";
import SearchBar from "./SearchBar";

function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [input, setInput] = useState("");

  const handleAddTask = () => {
    if (!input.trim()) return;

    if (editIndex !== null) {
      const updated = [...tasks];
      updated[editIndex].text = input;
      setTasks(updated);
      setEditIndex(null);
    } else {
      setTasks([...tasks, { text: input, completed: false }]);
    }
    setInput("");
  };

  const handleDelete = (i) => setTasks(tasks.filter((_, index) => index !== i));
  const handleEdit = (i) => {
    setInput(tasks[i].text);
    setEditIndex(i);
  };

  const handleToggleComplete = (i) => {
    const updated = [...tasks];
    updated[i].completed = !updated[i].completed;
    setTasks(updated);
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const filteredTasks = tasks.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-300 p-4">
      <div
        className="
          bg-gradient-to-b from-[#1b0b8e] to-[#0f172a] 
          text-cyan-100 rounded-3xl shadow-[0_0_30px_rgba(0,0,0,0.5)]
          w-full max-w-md
          p-6 sm:p-8 md:p-10
          min-h-[30rem]
          text-center
        "
      >
        <h1 className="text-2xl sm:text-3xl font-extrabold mb-5 text-[#b6f0ff] drop-shadow-[0_0_8px_rgba(182,240,255,0.4)]">
          To-Do List
        </h1>

        <AddTask
          input={input}
          setInput={setInput}
          handleAddTask={handleAddTask}
          editIndex={editIndex}
        />

        <p className="text-sm mb-3 font-medium text-[#9ee7ff]">
          {completedCount} out of {tasks.length} tasks completed.
        </p>

        <SearchBar search={search} setSearch={setSearch} />

        <TaskList
          tasks={filteredTasks}
          handleToggleComplete={handleToggleComplete}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;