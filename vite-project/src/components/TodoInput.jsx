import React, { useState } from "react";
import { FaPlus } from "react-icons/fa"; 

export default function TodoInput({ onAddTask }) {
  const [task, setTask] = useState("");

  const handleAdd = () => {
    if (task.trim() !== "") {
      onAddTask(task);
      setTask("");
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        placeholder="Enter a new task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="todo-input"
      />
      <button onClick={handleAdd} className="add-btn">
        <FaPlus size={18} /> 
      </button>
    </div>
  );
}
