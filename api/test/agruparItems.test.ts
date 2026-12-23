import { test } from "node:test";           // pruebas incluidas en Node
import assert from "node:assert/strict"; // para comparar resultados
import { agruparItems } from "../src/utils/agruparItems";

test("suma los repetidos y ordena por producto", () => {
  const resultado = agruparItems([
    { productoId: 7, cantidad: 3 },
    { productoId: 1, cantidad: 1 },
    { productoId: 7, cantidad: 3 },
  ]);
  assert.deepEqual(resultado, [             // lo que esperamos
    { productoId: 1, cantidad: 1 },
    { productoId: 7, cantidad: 6 },
  ]);
});