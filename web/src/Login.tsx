import { useState, type FormEvent } from 'react'
import { api } from './api'

export default function Login({ alEntrar }: { alEntrar: () => void }) {
  const [email, setEmail] = useState('')        // lo que se escribe
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function enviar(evento: FormEvent) {
    evento.preventDefault()                     // no recargar la página
    setError('')
    try {
      const datos = await api<{ token: string }>('/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      sessionStorage.setItem('token', datos.token) // se borra al cerrar la pestaña
      alEntrar()                                // avisar a App
    } catch (e) {
      setError((e as Error).message)
    }
  }

  return (
    <form onSubmit={enviar}>
      <h1>Pedidos en línea</h1>
      <input type="email" placeholder="Correo" value={email}
        onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Contraseña" value={password}
        onChange={(e) => setPassword(e.target.value)} required />
      <button>Ingresar</button>
      {error && <p className="error">{error}</p>}
    </form>
  )
}