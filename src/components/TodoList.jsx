import React, { useState } from "react";
import "../App.css";

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, { text: input, completed: false }]);
    setInput("");
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="todo-container">
      <div className="todo-box">
        <h1 className="todo-title">To-Do List</h1>

        <div className="todo-input-section">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new task..."
            className="todo-input"
          />
          <button onClick={addTask} className="todo-add-btn">
            Add
          </button>
        </div>

        <ul className="todo-list">
          {tasks.length === 0 && (
            <p className="no-tasks">No tasks yet! </p>
          )}
          {tasks.map((task, index) => (
            <li key={index} className="todo-item">
              <span
                onClick={() => toggleTask(index)}
                className={`task-text ${task.completed ? "completed" : ""}`}
              >
                {task.text}
              </span>
              <button onClick={() => deleteTask(index)} className="delete-btn">
                ✖
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoList;
