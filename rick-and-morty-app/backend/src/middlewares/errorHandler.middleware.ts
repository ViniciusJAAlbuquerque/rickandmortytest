import { Request, Response, NextFunction } from "express";

export function errorHandler(
  error: Error,
  _: Request,
  res: Response,
  __: NextFunction
) {
  console.error(error);
  res.status(500).json({
    message: "Erro interno no servidor",
  });
}