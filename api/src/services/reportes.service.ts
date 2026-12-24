import * as reportes from "../repositories/reportes.repository";

export function obtenerTopProductos() {
  return reportes.topProductos();   
}