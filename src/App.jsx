import { useState, useEffect } from 'react'


function App(){
    const [users, setUsers] = useState([])

    useEffect( () => {
        fetch('http://localhost:3000/users')
            .then(res => res.json())
            .then(data => setUsers(data))
    }, [])

    return (
        <div>
            {users.map(user =>
            <h1>{user.name}</h1>
            )
            }
        </div>
    )
}

export default App