import config from "../config/env.js";

export const accessTokenProperties = {
  httpOnly: true,
  maxAge: 15 * 60 * 1000, // 15 minutes,
  secure: config.server.nodeEnv === "production",
  sameSite: "Strict",
};
export const refreshTokenProperties = {
  httpOnly: true,
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days,
  secure: config.server.nodeEnv === "production",
  sameSite: "Strict",
};
