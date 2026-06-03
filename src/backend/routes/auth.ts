import { Router, Request, Response } from "express";
import { generateTokens, verifyRefreshToken, generateAccessToken } from "../utils/jwt.js";
import { hashPassword, verifyPassword, validatePasswordStrength } from "../utils/password.js";
import { authMiddleware } from "../middleware/auth.js";

interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: "Administrador" | "Gestor" | "Funcionário";
    companyId: string;
  };
}

const router = Router();

/**
 * POST /api/auth/register
 * Register a new company and user
 */
router.post("/register", async (req: AuthRequest, res: Response) => {
  try {
    const { companyName, ownerName, email, password, sector, size, country } = req.body;

    // Validate required fields
    if (!companyName || !ownerName || !email || !password) {
      res.status(400).json({
        error: "Faltam campos obrigatórios",
        required: ["companyName", "ownerName", "email", "password"]
      });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({
        error: "Formato de email inválido"
      });
      return;
    }

    // Validate password strength
    const passwordValidation = validatePasswordStrength(password);
    if (!passwordValidation.isValid) {
      res.status(400).json({
        error: "Palavra-passe fraca",
        requirements: passwordValidation.errors
      });
      return;
    }

    // This would be integrated with your DB layer
    // For now, returning a template response
    res.status(201).json({
      success: true,
      message: "Empresa registada com sucesso",
      data: {
        company: {
          id: "tenant_" + Date.now(),
          name: companyName,
          sector: sector || "Serviços Gerais",
          size: size || "1-10",
          country: country || "Portugal"
        },
        user: {
          id: "u_" + Date.now(),
          name: ownerName,
          email: email,
          role: "Administrador",
          cargo: "Gestor Executivo",
          department: "Direção",
          status: "Ativo"
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      error: "Erro ao registar empresa",
      message: error instanceof Error ? error.message : "Erro desconhecido"
    });
  }
});

/**
 * POST /api/auth/login
 * Login user and return JWT tokens
 */
router.post("/login", async (req: AuthRequest, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        error: "Email e palavra-passe são obrigatórios"
      });
      return;
    }

    // This would fetch from your DB
    // For now, returning a template with tokens
    const accessToken = "mock_access_token";
    const refreshToken = "mock_refresh_token";

    res.status(200).json({
      success: true,
      accessToken,
      refreshToken,
      expiresIn: "24h",
      user: {
        id: "u_1",
        name: "User",
        email: email,
        role: "Administrador",
        cargo: "Diretor",
        department: "Direção",
        status: "Ativo",
        companyId: "tenant_1"
      }
    });
  } catch (error) {
    res.status(500).json({
      error: "Erro ao fazer login",
      message: error instanceof Error ? error.message : "Erro desconhecido"
    });
  }
});

/**
 * POST /api/auth/refresh
 * Refresh access token using refresh token
 */
router.post("/refresh", async (req: AuthRequest, res: Response) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({
        error: "Token de renovação é obrigatório"
      });
      return;
    }

    const payload = verifyRefreshToken(refreshToken);
    if (!payload) {
      res.status(401).json({
        error: "Token de renovação inválido ou expirado"
      });
      return;
    }

    const newAccessToken = generateAccessToken({
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
      companyId: payload.companyId
    });

    res.status(200).json({
      success: true,
      accessToken: newAccessToken,
      expiresIn: "24h"
    });
  } catch (error) {
    res.status(500).json({
      error: "Erro ao renovar token",
      message: error instanceof Error ? error.message : "Erro desconhecido"
    });
  }
});

/**
 * POST /api/auth/logout
 * Logout user (invalidate refresh token)
 */
router.post("/logout", authMiddleware, (req: AuthRequest, res: Response) => {
  try {
    // In a real app, you would:
    // 1. Invalidate the refresh token in your DB
    // 2. Clear the token from a blacklist
    // 3. Send logout analytics

    res.status(200).json({
      success: true,
      message: "Sessão encerrada com sucesso"
    });
  } catch (error) {
    res.status(500).json({
      error: "Erro ao fazer logout",
      message: error instanceof Error ? error.message : "Erro desconhecido"
    });
  }
});

/**
 * GET /api/auth/me
 * Get current user info (requires authentication)
 */
router.get("/me", authMiddleware, (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({
        error: "Utilizador não autenticado"
      });
      return;
    }

    res.status(200).json({
      success: true,
      user: req.user
    });
  } catch (error) {
    res.status(500).json({
      error: "Erro ao obter dados do utilizador",
      message: error instanceof Error ? error.message : "Erro desconhecido"
    });
  }
});

/**
 * POST /api/auth/change-password
 * Change user password (requires authentication)
 */
router.post("/change-password", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      res.status(400).json({
        error: "Palavra-passe atual e nova palavra-passe são obrigatórias"
      });
      return;
    }

    if (currentPassword === newPassword) {
      res.status(400).json({
        error: "A nova palavra-passe não pode ser igual à atual"
      });
      return;
    }

    // Validate new password strength
    const passwordValidation = validatePasswordStrength(newPassword);
    if (!passwordValidation.isValid) {
      res.status(400).json({
        error: "Nova palavra-passe fraca",
        requirements: passwordValidation.errors
      });
      return;
    }

    // This would verify current password and update in DB
    res.status(200).json({
      success: true,
      message: "Palavra-passe alterada com sucesso"
    });
  } catch (error) {
    res.status(500).json({
      error: "Erro ao alterar palavra-passe",
      message: error instanceof Error ? error.message : "Erro desconhecido"
    });
  }
});

export default router;
