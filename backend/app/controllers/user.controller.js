import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import Logger from "../utils/logger.js";

export async function getUser(req, res) {
  const userID = req.userId;

  if (!userID) {
    return res.status(401).json({
      message: "User not authorized",
    });
  }

  try {
    const user = await User.findById(userID).select(
      "-password -createdAt -updatedAt -__v",
    );
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(user);
  } catch (error) {
    Logger.error("Error getting user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function changePassword(req, res) {
  const userID = req.userId;
  const { oldPassword, newPassword } = req.body;

  if (!userID) {
    return res.status(401).json({
      message: "User not authorized",
    });
  }

  try {
    const user = await User.findById(userID).select("+password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Old password is incorrect" });
    }

    if (newPassword === oldPassword) {
      return res
        .status(400)
        .json({ message: "New password must be different from old password" });
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    Logger.error("Error changing password:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
