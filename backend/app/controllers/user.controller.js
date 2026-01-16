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
