import { Request, Response, NextFunction } from "express";
import { loginUser, registerUser } from "../services/auth.service";

export function registerController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const data = registerUser(req.body);
    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
}

export function loginController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const data = loginUser(req.body);
    res.json(data);
  } catch (error) {
    next(error);
  }
}