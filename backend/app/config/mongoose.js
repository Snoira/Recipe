import mongoose from "mongoose";
import config from "./env.js";
import Logger from "../utils/logger.js";

export function connect(dbURI = config.database.path) {
  mongoose
    .connect(dbURI)
    .then(() => {
      Logger.info("Mongoose has connected");
    })
    .catch((error) => {
      Logger.error("ERROR: Mongoose did not connect", error);
    });
}
