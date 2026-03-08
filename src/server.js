import express from "express";
import redisClient from "./config/redisClient.js";
import { rateLimiter } from "./middleware/rateLimiter.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Rate Limiter API Running");
});

app.get("/api/data", rateLimiter, (req, res) => {
    res.json({
        message: "API response success"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});