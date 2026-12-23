import express from "express";
import helmet from "helmet";
import cors from "cors";
import { env } from "./config/env";
import { pool } from "./config/db";
import { authRouter } from "./routes/auth.routes";
import { productosRouter } from "./routes/productos.routes";
import { pedidosRouter } from "./routes/pedidos.routes";
import { reportesRouter } from "./routes/reportes.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
app.set("trust proxy", 1); // detrás de Nginx: usar la IP real para el límite de intentos
app.use(helmet());
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json({ limit: "10kb" }));

app.use(authRouter);
app.use(productosRouter);
app.use(pedidosRouter);
app.use(reportesRouter);

app.get("/health", async (_req, res) => {
  await pool.query("SELECT 1");        // comprobar la base
  res.json({ status: "ok" });
});

app.use(errorHandler);                 // siempre de último

app.listen(env.PORT, () => {
  console.log(`API en http://localhost:${env.PORT}`);
});