import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Events from './pages/Events'
import Login from './pages/Login'
import Register from './pages/Register'
import EventDetail from './pages/EventDetail'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userId, setUserId] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const storedUserId = localStorage.getItem('userId')

    if (token && storedUserId) {
      setIsLoggedIn(true)
      setUserId(storedUserId)
    }
  }, [])

  const handleLogin = (id) => {
    setIsLoggedIn(true)
    setUserId(id)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
    setIsLoggedIn(false)
    setUserId(null)
  }

  return (
    <>
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout}/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/events/:id" element={<EventDetail/>}/>
      </Routes>
    </>
  )
}

export default App