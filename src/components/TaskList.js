import React from "react";
import Task from "./Task";

function TaskList({ tasks, toggleComplete }) {
  return (
    <div>
      {tasks.map((task) => (
        <Task key={task.id} task={task} toggleComplete={toggleComplete} />
      ))}
    </div>
  );
}

export default TaskList;
