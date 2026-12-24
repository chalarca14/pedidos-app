import type { Request, Response} from "express";
import { listarCatalogoProductos } from "../services/productos.service";

export async function listarProductosController(_req: Request, res: Response){
    res.json(await listarCatalogoProductos());
}