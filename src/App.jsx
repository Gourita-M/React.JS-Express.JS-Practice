import { useState } from 'react'
import { useEffect } from 'react'

function App() {
    const [tasks, setTasks] = useState([])
    const [task, setTask] = useState("")

    useEffect(()=>{
        fetch('http://127.0.0.1:8000/api/tasks')
        .then(res => res.json())
        .then(data => setTasks(data))
    }, [])

    const addTask = () => {
        fetch('http://127.0.0.1:8000/api/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title : task,
                completed : false
            })
        })
        .then(() => {
        fetch('http://127.0.0.1:8000/api/tasks')
        .then(res => res.json())
        .then(data => setTasks(data))
        })

        setTask("")
    }

    const deleteTask = (id) => {
        fetch(`http://127.0.0.1:8000/api/tasks/${id}`, {
            method: 'DELETE'
        })
        .then(() => {
            setTasks(prev => prev.filter(task => task.id !== id))
        })
    }

    return (
        <div>
            <h1>Hey</h1>
            <input value={task} type="text" onChange={(e)=>{setTask(e.target.value)}}/>
            <button disabled={task.length === 0} onClick={()=>{addTask()}}>Add</button>
            <ul>
                {tasks.map((task) =>
                   <li key={task.id}>{task.title}
                        <button onClick={() => {deleteTask(task.id)}}>Delete</button>
                   </li>
                )}
                
            </ul>
        </div>
    )
}

export default App
