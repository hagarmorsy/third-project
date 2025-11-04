import React from "react";
import Task from "./Task";

const TaskList = ({ tasks, handleToggleComplete, handleEdit, handleDelete }) => {
  return (
    <div className="space-y-3">
      {tasks.length > 0 ? (
        tasks.map((task, index) => (
          <Task
            key={index}
            task={task}
            index={index}
            handleToggleComplete={handleToggleComplete}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
        ))
      ) : (
        <p className="text-sm text-[#9ee7ff]">No tasks found...</p>
      )}
    </div>
  );
};

export default TaskList;
