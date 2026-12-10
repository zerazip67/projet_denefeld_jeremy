import { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { accessTokenSecret } from "../config";

export const authenticateToken: RequestHandler = (req, res, next) => {
  const authorization = req.header("Authorization");
  const match = authorization?.match(/^Bearer ([^\s]+)$/);

  if (!match) {
    res.status(401).json({ message: "Authentification requise (Bearer token)." });
    return;
  }

  try {
    jwt.verify(match[1], accessTokenSecret, { algorithms: ["HS256"] });
    next();
  } catch {
    res.status(401).json({ message: "Token invalide ou expiré." });
  }
};
