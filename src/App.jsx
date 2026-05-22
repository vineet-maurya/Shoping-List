import { useState, useEffect } from 'react';
import Header from './components/Header';
import TodoInput from './components/ShopingInput';
import TodoList from './components/ShopingList';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('modern-todos');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('modern-todos', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  return (
    <div className="app-container glass">
      <Header tasks={tasks} />
      <TodoInput onAdd={addTask} />
      <TodoList 
        tasks={tasks} 
        onToggle={toggleTask} 
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </div>
  );
}

export default App;
