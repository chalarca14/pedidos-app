import { Router } from "express";
import { listarProductosController } from "../controllers/productos.controller";
import { requireAuth } from "../middleware/requireAuth";

export const productosRouter = Router();
productosRouter.get("/productos", requireAuth, listarProductosController); // Ruta protegida que requiere autenticación para listar productos

