const UNA_HORA = 60 * 60 * 1000; // milisegundos
let cache: { valor: number; hasta: number } | null = null; // última tasa guardada

export async function obtenerTasaUsd(): Promise<number | null> {
  if (cache && Date.now() < cache.hasta) return cache.valor; // usar la tasa guardada si no ha pasado una hora

  try {
    const respuesta = await fetch("https://open.er-api.com/v6/latest/COP", { // API externa para obtener la tasa de cambio
      signal: AbortSignal.timeout(4000),        // si la API externa no responde en 4 segundos, abortar
    });
    const datos = (await respuesta.json()) as { rates?: { USD?: number } };
    const valor = datos.rates?.USD;              // si la API externa no devuelve la tasa, seguir usando la tasa guardada en cache 
    if (!valor) return cache?.valor ?? null;     // usar la tasa guardada en cache si la API externa no devuelve la tasa

    cache = { valor, hasta: Date.now() + UNA_HORA };
    return valor;
  } catch {
    return cache?.valor ?? null;                // si no responde usa la tasa guardada en cache
  }
}