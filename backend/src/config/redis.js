
import { createClient } from "redis";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config({
    path: fileURLToPath(new URL("../../.env", import.meta.url))
});

const host = process.env.REDIS_HOST_ID;
const password = process.env.REDIS_PASSWORD;

if (!host || !password) {
    throw new Error("Redis host or password is missing");
}

export const RedisClient = createClient({
    username: process.env.REDIS_USERNAME || "default",
    password,
    socket: {
        host,
        port: 16576
    }
});

RedisClient.on("error", (err) => {
    console.error("Redis Client Error:", err.message);
});

RedisClient.on("ready", () => {
    console.log("Redis Ready");
});

export const connectRedis = async () => {
    try {
        await RedisClient.connect();

        await RedisClient.set("activity_check", "CodeNova active");

        const result = await RedisClient.get("activity_check");

        console.log("Redis Activity Check:", result);
    } catch (error) {
        console.error("Redis Connection Failed:", error);
        throw error;
    }
};
