import type { Item } from "../schemas/pedidos.schema";

export function agruparItems(items: Item[]): Item[] {
  const cantidades = new Map<number, number>();
  for (const { productoId, cantidad } of items) {   // sumar repetidos
    cantidades.set(productoId, (cantidades.get(productoId) ?? 0) + cantidad);
  }
  return [...cantidades]
    .sort(([a], [b]) => a - b)   // mismo orden siempre: evita bloqueos cruzados
    .map(([productoId, cantidad]) => ({ productoId, cantidad }));
}