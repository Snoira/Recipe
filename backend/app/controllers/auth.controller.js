import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import config from "../config/env.js";
import Logger from "../utils/logger.js";

function generateTokens(user) {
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

const accessTokenProperties = {
  httpOnly: true,
  maxAge: config.jwt.expiresIn,
  secure: config.server.nodeEnv === "production",
  sameSite: "Strict",
};
const refreshTokenProperties = {
  httpOnly: true,
  maxAge: config.jwt.refreshExpiresIn,
  secure: config.server.nodeEnv === "production",
  sameSite: "Strict",
};

export async function loginUser(req, res) {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const tokens = generateTokens(user);

    const safeUser = {
      _id: user._id,
      email: user.email,
      username: user.username,
    };

    res.cookie("accessToken", tokens.accessToken, accessTokenProperties);
    res.cookie("refreshToken", tokens.refreshToken, refreshTokenProperties);
    
    return res.status(200).json(safeUser);
  } catch (error) {
    Logger.error("Error logging in user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
