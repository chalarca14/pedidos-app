import type { Item } from "../schemas/pedidos.schema";

export function agruparItems(items: Item[]): Item[] {
  const cantidades = new Map<number, number>();
  for (const { producto_id, cantidad } of items) {   // sumar repetidos
    cantidades.set(producto_id, (cantidades.get(producto_id) ?? 0) + cantidad);
  }
  return [...cantidades]
    .sort(([a], [b]) => a - b)   // mismo orden siempre: evita bloqueos cruzados
    .map(([producto_id, cantidad]) => ({ producto_id, cantidad }));
}