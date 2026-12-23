import type { PoolConnection, RowDataPacket } from "mysql2/promise";
import { pool } from "../config/db";

export async function listarProductos(){
    const [ filas ] = await pool.query<RowDataPacket[]>(
        "SELECT id, nombre,precio_cop, stock FROM productos ORDER BY nombre"
    );
    return filas;
}

export async function buscarParaActualizarProducto(conexion: PoolConnection, id: number){
    const [ filas ] = await conexion.execute<RowDataPacket[]>(
        " SELECT nombre, precio_cop, stock FROM productos WHERE id = ? FOR UPDATE",
        [id],
    );
    return filas[0];
}

export async function descontarStockProducto(conexion: PoolConnection, id: number, cantidad: number){
    await conexion.execute(
        " UPDATE productos SET stock = stock - ? WHERE id = ?",
        [cantidad, id]
    )
}