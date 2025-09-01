import React from "react" 
import { useState } from 'react';

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  function addTask() {
    if (!input.trim()) return;
    setTasks([...tasks, input.trim()]);
    setInput('');
  }

  function handleChange(e) {
    setInput(e.target.value);
  }

  function removeTask(index) {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h2>To-Do List</h2>
      <input
        value={input}
        onChange={handleChange}
        placeholder="Add a new task"
      />
      <button onClick={addTask}>Add</button>
      <ul>
        {tasks.map((task, i) => (
          <li key={i}>
            {task}
            <button onClick={() => removeTask(i)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;