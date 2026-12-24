import type { RowDataPacket } from "mysql2";  // para poder tipar el resultado de la consulta
import { pool } from "../config/db";

export async function buscarUsuarioPorEmail(email: string){
    const [ filas ] = await pool.execute<RowDataPacket[]>(
        "SELECT id, nombre, password_hash FROM usuarios WHERE email = ?", 
        [email]
    );
    return filas[0]; 
}