import { useEffect, useState } from 'react'
import { api, type Producto } from './api'

const pesos = (valor: number) => `$${valor.toLocaleString('es-CO')} COP` // formato

export default function Catalogo({ alSalir }: { alSalir: () => void }) {
  const [productos, setProductos] = useState<Producto[]>([])
  const [carrito, setCarrito] = useState<Record<number, number>>({}) // id: cantidad
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function cargar() {
    try {
      setProductos(await api<Producto[]>('/productos'))
    } catch (e) {
      setMensaje((e as Error).message)
    }
  }

  useEffect(() => {
    cargar()          // al abrir la pantalla
  }, [])              // [] = una sola vez

  function cambiar(id: number, paso: number) { // sumar o restar, nunca bajo 0
    setCarrito((actual) => ({ ...actual, [id]: Math.max(0, (actual[id] ?? 0) + paso) }))
  }

  const elegidos = productos.filter((p) => carrito[p.id] > 0)
  const total = elegidos.reduce((suma, p) => suma + p.precio_cop * carrito[p.id], 0)

  async function pedir() {
    setEnviando(true)  // evita doble clic
    setMensaje('')
    try {
      const items = elegidos.map((p) => ({ producto_id: p.id, cantidad: carrito[p.id] }))
      const pedido = await api<{ id: number }>('/pedidos', {
        method: 'POST',
        body: JSON.stringify({ items }),
      })
      setCarrito({})   // vaciar
      setMensaje(`Pedido #${pedido.id} creado`)
      await cargar()   // ver el stock nuevo
    } catch (e) {
      setMensaje((e as Error).message) // aquí sale "Stock insuficiente"
    } finally {
      setEnviando(false)
    }
  }

  return (
    <>
      <header>
        <h1>Catálogo</h1>
        <button onClick={alSalir}>Salir</button>
      </header>

      {productos.map((p) => (        // una tarjeta por producto
        <article key={p.id}>
          <div>
            <strong>{p.nombre}</strong>
            <span>
              {pesos(p.precio_cop)}
              {p.precio_usd !== null && ` · US$${p.precio_usd.toFixed(2)}`}
            </span>
            <small>Disponibles: {p.stock}</small>
          </div>
          <div className="cantidad">
            <button onClick={() => cambiar(p.id, -1)} aria-label={`Quitar ${p.nombre}`}>−</button>
            <span>{carrito[p.id] ?? 0}</span>
            <button onClick={() => cambiar(p.id, 1)} aria-label={`Agregar ${p.nombre}`}>+</button>
          </div>
        </article>
      ))}

      <a href="https://www.exchangerate-api.com">Rates By Exchange Rate API</a>

      <footer>
        <h2>Carrito</h2>
        {elegidos.map((p) => (
          <p key={p.id}>{carrito[p.id]} × {p.nombre}</p>
        ))}
        <p><strong>Total: {pesos(total)}</strong></p>
        {mensaje && <p role="status">{mensaje}</p>}
        <button onClick={pedir} disabled={elegidos.length === 0 || enviando}>
          Hacer pedido
        </button>
      </footer>
    </>
  )
}