import redisClient from "../config/redisClient.js";
import { userPlans } from "../config/userPlans.js";

export const rateLimiter = async (req, res, next) => {
    try {

        const apiKey = req.headers["api-key"];

        if (!apiKey) {
            return res.status(401).json({
                message: "API key required"
            });
        }

        const plan = userPlans[apiKey];

        if (!plan) {
            return res.status(403).json({
                message: "Invalid API key"
            });
        }

        const key = `rate_limit:${apiKey}`;

        const requests = await redisClient.get(key);

        if (!requests) {

            await redisClient.set(key, 1, { EX: plan.window });

            res.setHeader("X-RateLimit-Limit", plan.limit);
            res.setHeader("X-RateLimit-Remaining", plan.limit - 1);

            return next();
        }

        const requestCount = parseInt(requests);

        if (requestCount >= plan.limit) {

            res.setHeader("X-RateLimit-Limit", plan.limit);
            res.setHeader("X-RateLimit-Remaining", 0);

            return res.status(429).json({
                message: "Rate limit exceeded"
            });
        }

        await redisClient.incr(key);

        res.setHeader("X-RateLimit-Limit", plan.limit);
        res.setHeader("X-RateLimit-Remaining", plan.limit - requestCount - 1);

        next();

    } catch (err) {
        console.error(err);
        next();
    }
};