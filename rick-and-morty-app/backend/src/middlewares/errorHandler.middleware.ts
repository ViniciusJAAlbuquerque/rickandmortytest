import { Request, Response, NextFunction } from "express";

export function errorHandler(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error(error);

  const statusCode =
    error.message.includes("obrigatórios") ||
    error.message.includes("inválidos") ||
    error.message.includes("Já existe") ||
    error.message.includes("pelo menos")
      ? 400
      : error.message.includes("limitou")
      ? 429
      : 500;

  res.status(statusCode).json({
    message: error.message || "Erro interno no servidor",
  });
}