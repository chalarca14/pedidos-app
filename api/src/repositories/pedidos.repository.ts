import { PoolConnection, ResultSetHeader } from "mysql2/promise";

export async function crearPedido(
    conexion: PoolConnection,
    usuarioId: number,
    total: number
){
    const [ resultado ] = await conexion.execute<ResultSetHeader>(
        " INSERT INTO pedidos (usuario_id, total_cop) VALUES (?, ?) ",
        [usuarioId, total]
    );
    return resultado.insertId; // devuelve el id del pedido recién creado
}

export async function agregarDetallePedido(
    conexion: PoolConnection,
    pedidoId: number,
    producto_id: number,
    cantidad: number,
    precio: number,
) {
    await conexion.execute(
        " INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?) ",
        [pedidoId, producto_id, cantidad, precio]
    );
}


