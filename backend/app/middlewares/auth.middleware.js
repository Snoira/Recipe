import jwt from "jsonwebtoken";
import config from "../config/env.js";
import Logger from "../utils/logger.js";

export function verifyAccessToken(token) {
  const verifiedToken = jwt.verify(token, config.jwt.accessTokenSecret);
  return verifiedToken;
}

export function authMiddleware(req, res, next) {
  try {
    const cookie = req.cookies.accessToken;
    const verifiedToken = verifyAccessToken(cookie);
    req.userId = verifiedToken.id;

    return next();
  } catch (error) {
    Logger.error("Auth middleware error:", error);
    return res.status(401).json({
      message: "User not authorized",
    });
  }
}
