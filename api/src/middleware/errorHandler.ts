import type { ErrorRequestHandler } from 'express';
import { AppError } from '../errors/AppError';


export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
    if (error instanceof AppError) {
        return res.status(error.status).json({ error: error.message });
    }
    console.error(error);
    res.status(error.status ?? 500).json({error: "Error interno del servidor"});
};
