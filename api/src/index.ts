import express from "express";
import helmet from "helmet";
import cors from "cors";
import { env } from "./config/env";
import { pool } from "./config/db";
import { authRouter } from "./routes/auth.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
app.set("trust proxy", 1); // si la app está detrás de un proxy (como Nginx) para que express-rate-limit funcione correctamente                
app.use(helmet());                    
app.use(cors({ origin: "http://localhost:5173" })); 
app.use(express.json({ limit: "10kb" }));
app.use(authRouter);

app.get("/health", async (_req, res) => {
    await pool.query("SELECT 1");        // comprobar la base
    res.json({ status: "ok" });
});
app.use(errorHandler);

app.listen(env.PORT, () => {           // encender el servidor
  console.log(`API en http://localhost:${env.PORT}`);
});