import { Router } from "express";
import { topProductosController } from "../controllers/reportes.controller";
import { requireAuth } from "../middleware/requireAuth";

export const reportesRouter = Router();
reportesRouter.get("/reportes/top-productos", requireAuth, topProductosController);