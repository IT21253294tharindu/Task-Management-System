import express from "express";
import mongoose from "mongoose";
import 'dotenv/config';
import cors from "cors";
import bodyParser from "body-parser";
import connectDB from "./utils/DBconnection.js";
import logger from "./utils/logger.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import authGuard from "./middlewares/authguard.js";


const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());


const PORT = process.env.PORT || 5000;




app.get("/", (req, res) => {
    res.send("Task Management System API is running");
});

// Routes
app.use("/auth", authRoutes);
app.use(authGuard);
app.use("/tasks", taskRoutes);

app.listen(PORT, () => {
    logger.info(`Server is running on port ${PORT}`);
    connectDB();
});