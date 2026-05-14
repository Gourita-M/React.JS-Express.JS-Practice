import './index.css';
import { useState } from 'react'
import { useEffect } from 'react'

function App() {
  const [task,setTask] = useState("");
  const [send, setSend] = useState(false);
  const [tasks,setTasks] = useState([]);

  useEffect(() => {
      console.log('hey');

      fetch('http://127.0.0.1:8000/api/tasks')
            .then(response => response.json())
            .then(data => { setTasks(data)})
  }, [])

  const addTask = () => {
            fetch('http://127.0.0.1:8000/api/tasks', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                title: task,
                completed: false
              })
            })
            .then(res => res.json())
            .then(newTask => {
              setTasks([...tasks, newTask]);
              setTask(""); // clear input
            })
            .catch(err => console.log(err));

    };

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <h1>Task Tracker</h1>
      </header>

      {/* Task Input */}
      <section className="task-form">
        <input
          type="text"
          value={task}
          placeholder="Enter a task..."
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </section>
      
      {/* Filter Buttons */}
      <section className="filters">
        <button>All</button>
        <button>Active</button>
        <button>Completed</button>
      </section>

      {/* Task List */}
      <section className="task-list">

        {/* Single Task */}
        {tasks.map(task => (
          <div className="task-item" key={task.id}>

          <div className="task-left">
            <input type="checkbox" />

            <span>{task.title}</span>
          </div>

          <div className="task-actions">
            <button>Edit</button>
            <button>Delete</button>
          </div>

        </div>

        ))}
      </section>

    </div>
  );
}

export default App;