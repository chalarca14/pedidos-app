import { pool } from "../config/db";

export async function topProductos() {
  // unir, sumar unidades, ordenar y tomar 5
  const [filas] = await pool.query(`
    SELECT p.id, p.nombre, SUM(d.cantidad) AS unidades
    FROM detalle_pedido d
    INNER JOIN productos p ON p.id = d.producto_id
    GROUP BY p.id, p.nombre
    ORDER BY unidades DESC
    LIMIT 5
  `);
  return filas;
}