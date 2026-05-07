import { useEffect, useState } from 'react'

const apiUrl = 'https://jsonplaceholder.typicode.com/users'

const FetchDataApi = () => {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => setUsers(data))
  }, [])

  return (
    <div>
      <h1>User Details</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <p>Name: {user.name}</p>
            <p>E-Mail: {user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FetchDataApi