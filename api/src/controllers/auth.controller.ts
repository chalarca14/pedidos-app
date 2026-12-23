import type { Request, Response } from "express";
import { loginSchema } from "../schemas/auth.schema";
import { login } from "../services/auth.service";

export async function loginController(req: Request, res: Response){
    const entrada = loginSchema.safeParse(req.body);
    if (!entrada.success) {
        return res.status(400).json({ error: "Datos invalidos"});
    }
    res.json(await login(entrada.data.email, entrada.data.password)); 
}
