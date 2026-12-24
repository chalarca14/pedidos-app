import * as argon2 from "argon2";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../errors/AppError";
import * as usuarios from "../repositories/usuarios.repository";

export async function login (email: string, password: string) {
    const usuario = await usuarios.buscarUsuarioPorEmail(email); 

    // si no existe el usuario o la contraseña no coincide, lanzamos un error
    if (!usuario || !(await argon2.verify(usuario.password_hash, password))){
        throw new AppError(401, "Credenciales inválidas");
    
}

    const token = jwt.sign({ id: usuario.id }, env.JWT_SECRET, { expiresIn: "2h" });
    return { token, nombre: usuario.nombre };
}