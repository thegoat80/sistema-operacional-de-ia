import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt.js";

interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: "Administrador" | "Gestor" | "Funcionário";
    companyId: string;
  };
}

/**
 * Extract JWT from Authorization header
 */
function extractToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  return authHeader.substring(7);
}

/**
 * Middleware to verify JWT token
 */
export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void {
  const token = extractToken(req);

  if (!token) {
    res.status(401).json({
      error: "Token de autenticação ausente",
      code: "NO_TOKEN"
    });
    return;
  }

  const payload = verifyAccessToken(token);
  if (!payload) {
    res.status(401).json({
      error: "Token de autenticação inválido ou expirado",
      code: "INVALID_TOKEN"
    });
    return;
  }

  req.user = payload;
  next();
}

/**
 * Middleware to check if user has required role
 */
export function requireRole(allowedRoles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        error: "Utilizador não autenticado",
        code: "NOT_AUTHENTICATED"
      });
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        error: `Acesso negado. Função necessária: ${allowedRoles.join(", ")}`,
        code: "INSUFFICIENT_PERMISSION"
      });
      return;
    }

    next();
  };
}

/**
 * Middleware to check if user owns the resource (company)
 */
export function requireCompanyAccess(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void {
  if (!req.user) {
    res.status(401).json({
      error: "Utilizador não autenticado",
      code: "NOT_AUTHENTICATED"
    });
    return;
  }

  const requestedCompanyId = req.params.companyId || req.body.companyId;

  if (requestedCompanyId && requestedCompanyId !== req.user.companyId) {
    res.status(403).json({
      error: "Acesso negado para esta empresa",
      code: "COMPANY_ACCESS_DENIED"
    });
    return;
  }

  next();
}

/**
 * Optional auth middleware - doesn't fail if no token
 */
export function optionalAuthMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void {
  const token = extractToken(req);

  if (token) {
    const payload = verifyAccessToken(token);
    if (payload) {
      req.user = payload;
    }
  }

  next();
}
