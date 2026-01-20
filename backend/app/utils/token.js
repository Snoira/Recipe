import jwt from "jsonwebtoken";
import config from "../config/env.js";

export function generateTokens(user) {
  const accessToken = jwt.sign({ id: user._id }, config.jwt.accessTokenSecret, {
    expiresIn: config.jwt.expiresIn,
  });
  const refreshToken = jwt.sign(
    { id: user._id },
    config.jwt.refreshTokenSecret,
    { expiresIn: config.jwt.refreshExpiresIn },
  );
  return {
    accessToken,
    refreshToken,
  };
}
