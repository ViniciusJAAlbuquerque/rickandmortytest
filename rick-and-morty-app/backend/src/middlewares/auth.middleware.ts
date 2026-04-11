import { Request, Response, NextFunction } from "express";
import { JwtPayload } from "jsonwebtoken";
import { verifyToken } from "../services/auth.service";

export type AuthenticatedRequest = Request & {
  user?: {
    sub: number;
    email: string;
    name: string;
  };
};

function isValidDecodedToken(
  value: string | JwtPayload
): value is JwtPayload & { sub: number; email: string; name: string } {
  return (
    typeof value !== "string" &&
    typeof value.sub === "number" &&
    typeof value.email === "string" &&
    typeof value.name === "string"
  );
}

export function authMiddleware(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Token não informado.",
    });
  }

  const token = authHeader.replace("Bearer ", "");

  try {
    const decoded = verifyToken(token);

    if (!isValidDecodedToken(decoded)) {
      return res.status(401).json({
        message: "Token inválido ou expirado.",
      });
    }

    req.user = {
      sub: decoded.sub,
      email: decoded.email,
      name: decoded.name,
    };

    next();
  } catch {
    return res.status(401).json({
      message: "Token inválido ou expirado.",
    });
  }
}