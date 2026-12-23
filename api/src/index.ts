import express from "express";
import helmet from "helmet";
import cors from "cors";
import { env } from "./config/env";
import { pool } from "./config/db";

const app = express();                
app.use(helmet());                    
app.use(cors({ origin: "http://localhost:5173" })); 
app.use(express.json({ limit: "10kb" }));          

app.get("/health", async (_req, res) => {
  await pool.query("SELECT 1");        // comprobar la base
  res.json({ status: "ok" });
});

app.listen(env.PORT, () => {           // encender el servidor
  console.log(`API en http://localhost:${env.PORT}`);
});