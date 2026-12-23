import type { Request, Response } from "express";
import { obtenerTopProductos } from "../services/reportes.service";

export async function topProductosController(_req: Request, res: Response) {
  res.json(await obtenerTopProductos());
}