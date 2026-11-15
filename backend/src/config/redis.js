import { createClient } from "redis";
import dotenv from "dotenv";

dotenv.config();

export const RedisClient = createClient({
    username: "default",
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: process.env.REDIS_HOST_ID,
        port: 15976
    }
});

RedisClient.on("error", (err) => {
    console.error("Redis Error:", err);
});

RedisClient.on("connect", () => {
    console.log("Redis Connected");
});

RedisClient.on("ready", () => {
    console.log("Redis Ready");
});

export const connectRedis = async () => {
    try {
        await RedisClient.connect();

        // Temporary activity check
        await RedisClient.set("activity_check", "CodeNova active");

        const result = await RedisClient.get("activity_check");

        console.log("Redis Activity Check:", result);

    } catch (error) {
        console.error("Redis Connection Failed:", error);
    }
};
