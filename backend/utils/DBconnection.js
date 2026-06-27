import mongoose from "mongoose";
import config from "../config/index.js";
import logger from "./logger.js";

let database;

const connectDB = async () => {
  const mongodb_url = config.Mongodb_url;

  if (database) {
    return;
  }
  await mongoose
    .connect(mongodb_url)
    .then((connection) => {
      database = connection;
      logger.info("MongoDB connected");
    })
    .catch((error) => {
      logger.error("MongoDB connection error: ", error);
    });
};
export default connectDB;
