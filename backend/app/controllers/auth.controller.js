import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import config from "../config/env.js";
import Logger from "../utils/logger.js";
import { MongooseError } from "mongoose";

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
  maxAge: 15 * 60 * 1000, // 15 minutes,
  secure: config.server.nodeEnv === "production",
  sameSite: "Strict",
};
const refreshTokenProperties = {
  httpOnly: true,
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days,
  secure: config.server.nodeEnv === "production",
  sameSite: "Strict",
};

export async function login(req, res) {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await bcrypt.compare(password, user.password))) {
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
    if (error instanceof MongooseError) {
      Logger.error("Mongoose error logging in user:", error);
      return res.status(500).json({ message: error.message });
    }
    Logger.error("Error logging in user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function register(req, res) {
  const { email, password, firstName, lastName } = req.body;

  if (!email || !password || !firstName || !lastName) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const checkEmail = await User.findOne({ email });

    if (checkEmail) {
      return res.status(400).json({ message: "The email is already taken" });
    }

    const user = await User.create(req.body);
    const tokens = generateTokens(user);

    const safeUser = {
      _id: user._id,
      email: user.email,
    };

    res.cookie("accessToken", tokens.accessToken, accessTokenProperties);
    res.cookie("refreshToken", tokens.refreshToken, refreshTokenProperties);

    return res.status(201).json(safeUser);
  } catch (error) {
    if (error instanceof MongooseError) {
      Logger.error("Mongoose error creating user:", error);
      return res.status(500).json({ message: error.message });
    }
    Logger.error("Error creating user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function logout(req, res) {
  try {
    res.clearCookie("accessToken", accessTokenProperties);
    res.clearCookie("refreshToken", refreshTokenProperties);
    return res.sendStatus(204);
  } catch (error) {
    Logger.error("Error logging out user: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
