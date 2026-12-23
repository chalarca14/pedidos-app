import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace("Bearer ", "");  // sacar el token del encabezado Authorization
  if (!token) { // si no hay token, no se puede continuar
    return res.status(401).json({ error: "Falta el token" });
  }

  try {
    const datos = jwt.verify(token, env.JWT_SECRET) as { id: number }; // firma y vencimiento
    res.locals.usuarioId = datos.id;   // guardar quién es
    next();                            // continuar a la ruta
  } catch {
    res.status(401).json({ error: "Sesión inválida o vencida" });
  }
}