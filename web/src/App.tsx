import { useState } from 'react'
import Login from './Login'
import Catalogo from './Catalogo'

export default function App() {
  const [dentro, setDentro] = useState(() => sessionStorage.getItem('token') !== null) // si hay token, ya entró

  function salir() {
    sessionStorage.removeItem('token')
    setDentro(false)
  }

  return (
    <main>
      {dentro ? <Catalogo alSalir={salir} /> : <Login alEntrar={() => setDentro(true)} />}
    </main>
  )
}