import React, { useState } from "react";
import { MdCheckCircle, MdCancel, MdEditNote, MdDelete, MdSaveAlt } from "react-icons/md";

export default function TodoItem({ task, onDelete, onToggleComplete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleSave = () => {
    onEdit(newText);
    setIsEditing(false);
  };

  return (
    <div className="todo-item">
      {isEditing ? (
        <>
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button onClick={handleSave} className="icon-btn save">
            <MdSaveAlt />
          </button>
        </>
      ) : (
        <>
          <span
            className="task-text"
            style={{ textDecoration: task.completed ? "line-through" : "none" }}
          >
            {task.text}
          </span>
          <button onClick={onToggleComplete} className="icon-btn complete">
            {task.completed ? <MdCancel /> : <MdCheckCircle />}
          </button>
          <button onClick={() => setIsEditing(true)} className="icon-btn edit">
            <MdEditNote />
          </button>
          <button onClick={onDelete} className="icon-btn delete">
            <MdDelete />
          </button>
        </>
      )}
    </div>
  );
}
