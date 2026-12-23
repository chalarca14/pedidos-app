import { z } from "zod";

export const pedidoSchema = z.object({
    items: z.array(
        z.object({
        producto_id: z.number().int().positive(),
        cantidad: z.number().int().positive().max(100),
    }))
    .min(1)
    .max(10),
});

export type Item = z.infer<typeof pedidoSchema>["items"][number];

