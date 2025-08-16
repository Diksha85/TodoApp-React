import React from "react";
import TodoItem from "./TodoItem.jsx";

export default function TodoList({ tasks, onDelete, onToggleComplete, onEdit }) {
  return (
    <div className="list-container">
      {tasks.length === 0 ? (
        <p className="empty-msg">No tasks yet. Add one! 🚀</p>
      ) : (
        tasks.map((task, index) => (
          <TodoItem
            key={index}
            task={task}
            onDelete={() => onDelete(index)}
            onToggleComplete={() => onToggleComplete(index)}
            onEdit={(newText) => onEdit(index, newText)}
          />
        ))
      )}
    </div>
  );
}
