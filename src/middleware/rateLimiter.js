import redisClient from "../config/redisClient.js";

const WINDOW_SIZE = 60; // seconds
const MAX_REQUESTS = 5;

export const rateLimiter = async (req, res, next) => {
    try {
        const userId = req.headers["api-key"] || req.ip;

        const key = `rate_limit:${userId}`;

        const requests = await redisClient.get(key);

        if (requests === null) {
            await redisClient.set(key, 1, {
                EX: WINDOW_SIZE
            });

            return next();
        }

        if (parseInt(requests) >= MAX_REQUESTS) {
            return res.status(429).json({
                message: "Too many requests. Try again later."
            });
        }

        await redisClient.incr(key);

        next();
    } catch (err) {
        console.error(err);
        next();
    }
};