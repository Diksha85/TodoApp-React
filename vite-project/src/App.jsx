import React, { useState } from "react"; 
import TodoInput from "./components/TodoInput.jsx";
import TodoList from "./components/ToDoList.jsx";
import "./App.css"; 

export default function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    if (task.trim() !== "") {
      setTasks([...tasks, { text: task, completed: false }]); 
    }
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    setTasks(
      tasks.map((task, i) =>
        i === index ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const editTask = (index, newText) => {
    setTasks(
      tasks.map((task, i) =>
        i === index ? { ...task, text: newText } : task
      )
    );
  };

  return (
    <div className="app-container">
      <div className="todo-box">
        <h1 className="title">📝 To-Do List</h1>
        <TodoInput onAddTask={addTask} />
        <TodoList
          tasks={tasks}
          onDelete={deleteTask}
          onToggleComplete={toggleComplete}
          onEdit={editTask}
        />
      </div>
    </div>
  );
}
