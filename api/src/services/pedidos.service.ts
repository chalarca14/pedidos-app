import { pool } from "../config/db";
import { AppError } from "../errors/AppError";
import * as pedidos from "../repositories/pedidos.repository";
import * as productos from "../repositories/productos.repository";
import type { Item } from "../schemas/pedidos.schema";
import { agruparItems } from "../utils/agruparItems";

// un renglón del pedido: el producto, la cantidad y el precio del momento
type DetallePedido = Item & { precio: number };

export async function crearPedido(usuarioId: number, items: Item[]) {
  const conexion = await pool.getConnection(); // una conexión para la transacción
  try {
    await conexion.beginTransaction();        

    let totalCop = 0;                          // suma del pedido en pesos
    const detalles: DetallePedido[] = [];      // renglones validados, listos para guardar

    for (const item of agruparItems(items)) {
      const producto = await productos.buscarParaActualizarProducto(conexion, item.producto_id);

      if (!producto) {
        throw new AppError(404, `El producto ${item.producto_id} no existe`);
      }
      if (producto.stock < item.cantidad) {    // 409: choca con el estado actual
        throw new AppError(409, `Stock insuficiente de ${producto.nombre}. Disponible: ${producto.stock}`);
      }

      totalCop += producto.precio_cop * item.cantidad; // el precio sale de la base
      detalles.push({ ...item, precio: producto.precio_cop });
    }

    const pedidoId = await pedidos.crearPedido(conexion, usuarioId, totalCop);

    for (const detalle of detalles) {
      await pedidos.agregarDetallePedido(conexion, pedidoId, detalle.producto_id, detalle.cantidad, detalle.precio);
      await productos.descontarStockProducto(conexion, detalle.producto_id, detalle.cantidad);
    }

    await conexion.commit();                   // guardar definitivamente
    return { id: pedidoId, total_cop: totalCop };
  } catch (error) {
    await conexion.rollback();                 // deshacer todo
    throw error;                               // lo responde errorHandler
  } finally {
    conexion.release();                        // devolver la conexión siempre
  }
}