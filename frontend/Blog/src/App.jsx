import { useState } from 'react'
import './App.css'
import LandPage from './landpage.jsx'
import Login from './login.jsx'

function App() {
  const [user, setUser] = useState(null)

  if (user) {
    return <LandPage user={user} onLogout={() => setUser(null)} />
  }

  return <Login onLogin={setUser} />
}

export default App
