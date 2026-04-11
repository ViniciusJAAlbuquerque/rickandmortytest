import { Request, Response, NextFunction } from "express";

export function requestLogger(req: Request, _: Response, next: NextFunction) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
}