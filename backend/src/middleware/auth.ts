import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export type AuthUser = {
  id: string;
  email: string;
  role: "ADMIN" | "TENANT";
  tenantId: string | null;
};

function readToken(req: Request) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return null;
  }
  return header.replace("Bearer ", "");
}

function verifyUser(token: string) {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("Server authentication is not configured.");
  }
  return jwt.verify(token, secret) as AuthUser;
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = readToken(req);

  if (!token) {
    return res.status(401).json({ message: "Please log in to continue." });
  }

  try {
    res.locals.user = verifyUser(token);
    next();
  } catch (error) {
    if (error instanceof Error && error.message.includes("not configured")) {
      return res.status(500).json({ message: error.message });
    }
    return res.status(401).json({ message: "Your session has expired. Please log in again." });
  }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  requireAuth(req, res, () => {
    const user = res.locals.user as AuthUser;
    if (user.role !== "ADMIN") {
      return res.status(403).json({ message: "Administrator access is required." });
    }
    next();
  });
}

export function requireManager(req: Request, res: Response, next: NextFunction) {
  requireAuth(req, res, () => {
    const user = res.locals.user as AuthUser;
    if (user.role !== "ADMIN" && user.role !== "TENANT") {
      return res.status(403).json({ message: "You do not have permission to manage listings." });
    }
    next();
  });
}

export function currentUser(res: Response) {
  return res.locals.user as AuthUser;
}
