import { test } from "node:test";           // pruebas incluidas en Node
import assert from "node:assert/strict"; // para comparar resultados
import { agruparItems } from "../src/utils/agruparItems";

test("suma los repetidos y ordena por producto", () => {
  const resultado = agruparItems([
    { producto_id: 7, cantidad: 3 },
    { producto_id: 1, cantidad: 1 },
    { producto_id: 7, cantidad: 3 },
  ]);
  assert.deepEqual(resultado, [             // lo que esperamos
    { producto_id: 1, cantidad: 1 },
    { producto_id: 7, cantidad: 6 },
  ]);
});