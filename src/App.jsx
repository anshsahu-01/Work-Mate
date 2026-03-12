import { useContext, useEffect, useState } from 'react'
import Login from './Components/Auth/Login'
import EmployeeDashboard from './Components/Dashboard/EmployeeDashboard'
import AdminDashboard from './Components/Dashboard/AdminDashboard'
import './App.css'
import { getLocalStorage, setLocalStorage } from './Utils/LocalStorage'
import { AuthContext } from './Context/AuthProvider'

function App() {
  const [count, setCount] = useState(0)
  const [user, setUser] = useState(null)

  useEffect(() => {
  setLocalStorage()
}, [])

  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "123") {
      setUser("admin")
    }
    else if (email == "user@me.com" && password == "123") {
      setUser("employee")
    }
    else {
      alert("Unauthorized login attempt")
    }
  }

  const data = useContext(AuthContext)
  console.log(data)

  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}

      {user === "employee" && <EmployeeDashboard />}

      {user === "admin" && <AdminDashboard />}
    </>
  )
}

export default App
