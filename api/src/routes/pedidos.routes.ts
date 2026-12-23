import { Router } from "express";
import { crearPedidoController } from "../controllers/pedidos.controller";
import { requireAuth } from "../middleware/requireAuth";

export const pedidosRouter = Router();
pedidosRouter.post("/pedidos", requireAuth, crearPedidoController);