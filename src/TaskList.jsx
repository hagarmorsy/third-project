import React from "react";
import Task from "./Task";

const TaskList = ({ tasks, handleToggleComplete, handleEdit, handleDelete }) => {
  return (
    <div className="space-y-3 w-full">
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
        <p className="text-sm sm:text-base text-[#9ee7ff] text-center mt-4">
          No tasks found...
        </p>
      )}
    </div>
  );
};

export default TaskList;