import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { loginController } from "../controllers/auth.controller";

const limite = rateLimit({
    windowMs: 15 * 1000, // 15 segundos
    limit: 3,                  // máximo 3 intentos
    skipSuccessfulRequests: true, // no contar los intentos exitosos
    message: { error: "Demasiados intentos de inicio de sesión. Intenta de nuevo más tarde." }
});

export const authRouter = Router();
authRouter.post("/login", limite, loginController);