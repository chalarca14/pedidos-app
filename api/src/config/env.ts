import "dotenv/config";
import { z } from "zod";         // libreiria para validar los tipos de datos

const schema = z.object({
  PORT: z.coerce.number().default(3000),
    DB_HOST: z.string().min(1),
    DB_PORT: z.coerce.number().default(3306),
    DB_USER: z.string().min(1),
    DB_PASSWORD: z.string().min(1),
    DB_NAME: z.string().min(1),
    JWT_SECRET: z.string().min(32),
});

export const env = schema.parse(process.env);  // si falta algo la app no va a iniciar y va a tirar un error