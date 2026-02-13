import React from "react";
import "./Task.css";

function Task({ task, toggleComplete }) {
  return (
    <div
      className={task.completed ? "task completed" : "task"}
      onClick={() => toggleComplete(task.id)}
    >
      {task.text}
    </div>
  );
}

export default Task;
