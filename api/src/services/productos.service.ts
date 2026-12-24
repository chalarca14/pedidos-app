import * as productos from "../repositories/productos.repository";
import { obtenerTasaUsd } from "./tasa";

export async function listarCatalogoProductos() {
    const [ filas, tasa ] = await Promise.all([productos.listarProductos(), obtenerTasaUsd()]); // obtener la lista de productos y la tasa de cambio al mismo tiempo
    
    return filas.map((p) => ({
        ...p,
        precio_usd: tasa ? Number((p.precio_cop * tasa).toFixed(2)) : null, // si no hay tasa de cambio, poner null
    }));
}

