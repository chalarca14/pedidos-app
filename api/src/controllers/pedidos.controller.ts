import type { Request, Response } from "express";
import { pedidoSchema } from "../schemas/pedidos.schema";
import { crearPedido } from "../services/pedidos.service";

export async function crearPedidoController(req: Request, res: Response) {
  const entrada = pedidoSchema.safeParse(req.body);
  if (!entrada.success) {
    return res.status(400).json({ error: "Pedido inválido" });
  }
  // el usuario sale del token, no del cuerpo
  res.status(201).json(await crearPedido(res.locals.usuarioId, entrada.data.items));
}