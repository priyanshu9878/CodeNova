import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config({
    path: fileURLToPath(new URL("../.env", import.meta.url))
});

import express from "express";
import main from "./config/db.js";

import cookieParser from "cookie-parser";
import { RedisClient } from "./config/redis.js";

import authRouter from "./routes/userAuth.js";
import problemRouter from "./routes/problem.routes.js";
import submitRouter from "./routes/submit.route.js";
import chatRouter from "./routes/aichat.js";
import videoRouter from "./routes/videoCreator.js";

import cors from "cors";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://code-nova-three.vercel.app",
    "https://code-nova-git-main-priyanshu-p-projects14.vercel.app",
  ],
  credentials: true,
}));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CodeNova Backend is running 🚀",
  });
});

app.use("/user", authRouter);
app.use("/problem", problemRouter);
app.use("/submission", submitRouter);
app.use("/ai", chatRouter);
app.use("/video", videoRouter);

const InitializeConnection = async () => {
  try {
    await main();

    console.log("MongoDB connected");

    await RedisClient.connect();

    console.log("Redis connected");

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
      console.log(`Server listening at port ${PORT}`);
    });

  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
  }
};

InitializeConnection();