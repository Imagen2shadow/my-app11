import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // 1. RETRIEVE DATA: Use lazy initialization to load from Local Storage on mount
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('taskMasterTasks');
    
    if (savedTasks) {
      // Homework Requirement: Use JSON.parse with a try/catch block
      try {
        return JSON.parse(savedTasks);
      } catch (error) {
        console.error("Error parsing tasks from Local Storage:", error);
        // Fallback to empty array if parsing fails (e.g., corrupted data)
        return []; 
      }
    }
    return []; // Default state if nothing is in Local Storage
  });

  const [inputValue, setInputValue] = useState('');

  // 2. SAVE DATA: Run this effect whenever the 'tasks' array changes
  useEffect(() => {
    // Homework Requirement: Use JSON.stringify to save the array
    localStorage.setItem('taskMasterTasks', JSON.stringify(tasks));
  }, [tasks]);

  // Handler to add a new task
  const handleAddTask = (e) => {
    e.preventDefault(); // Prevent form from refreshing the page
    if (inputValue.trim() === '') return;

    const newTask = {
      id: Date.now(), // simple unique ID
      text: inputValue.trim(),
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInputValue(''); // Clear input field
  };

  // Handler to toggle completion status
  const handleToggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Handler to delete a task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="app-container">
      <header>
        <h1>Task Master</h1>
        <p className="subtitle">Your persistent to-do list</p>
      </header>

      <form onSubmit={handleAddTask} className="task-form">
        <input 
          type="text" 
          placeholder="Add a new task..." 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      <ul className="task-list">
        {tasks.length === 0 ? (
          <p className="empty-state">No tasks yet. Add one above!</p>
        ) : (
          tasks.map(task => (
            <li key={task.id} className={task.completed ? 'completed' : ''}>
              <span onClick={() => handleToggleTask(task.id)} className="task-text">
                {task.text}
              </span>
              <button 
                onClick={() => handleDeleteTask(task.id)} 
                className="delete-btn"
                aria-label="Delete task"
              >
                ✕
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;