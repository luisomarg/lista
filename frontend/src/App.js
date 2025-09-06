import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  // Cargar tareas al iniciar
  useEffect(() => {
    axios.get('http://localhost:3001/api/tasks')
      .then((res) => setTasks(res.data))
      .catch((err) => console.error('Error al cargar tareas:', err));
  }, []);

  // Agregar una tarea
  const addTask = () => {
    if (!newTask) return;
    axios.post('http://localhost:3001/api/tasks', { title: newTask })
      .then((res) => {
        setTasks([...tasks, res.data]);
        setNewTask('');
      })
      .catch((err) => console.error('Error al agregar tarea:', err));
  };

  // Marcar tarea como completada
  const toggleTask = (id, completed) => {
    axios.put(`http://localhost:3001/api/tasks/${id}`, { completed: !completed })
      .then((res) => {
        setTasks(tasks.map((task) =>
          task.id === id ? { ...task, completed: res.data.completed } : task
        ));
      })
      .catch((err) => console.error('Error al actualizar tarea:', err));
  };

  // Eliminar tarea
  const deleteTask = (id) => {
    axios.delete(`http://localhost:3001/api/tasks/${id}`)
      .then(() => {
        setTasks(tasks.filter((task) => task.id !== id));
      })
      .catch((err) => console.error('Error al eliminar tarea:', err));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Lista de Tareas</h1>
        <div>
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Nueva tarea"
          />
          <button onClick={addTask}>Agregar</button>
        </div>
        <ul>
          {tasks.map((task) => (
            <li key={task.id} style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
              {task.title}
              <button onClick={() => toggleTask(task.id, task.completed)}>
                {task.completed ? 'Desmarcar' : 'Completar'}
              </button>
              <button onClick={() => deleteTask(task.id)}>Eliminar</button>
            </li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;