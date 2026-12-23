export type Producto = {          // forma de un producto
  id: number
  nombre: string
  precio_cop: number
  precio_usd: number | null
  stock: number
}

export async function api<T>(ruta: string, opciones: RequestInit = {}): Promise<T> {
  const token = sessionStorage.getItem('token')   // token guardado al ingresar

  const respuesta = await fetch(`/api${ruta}`, {
    ...opciones,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}), // enviarlo si existe
    },
  })

  // sesión vencida: volver al login
  if (respuesta.status === 401 && token) {
    sessionStorage.removeItem('token')
    window.location.reload()
  }

  const datos = await respuesta.json().catch(() => ({}))
  if (!respuesta.ok) throw new Error(datos.error ?? 'No se pudo completar la solicitud')
  return datos as T
}