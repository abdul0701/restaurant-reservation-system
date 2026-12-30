import rateLimit from "express-rate-limit";

// API Rate Limiter
export const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 100, // Maximum 100 requests
    standardHeaders: true,
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

// Create Reservation Rate Limiter
export const createReservationLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 10, // Maximum 10 reservation requests
    standardHeaders: true,
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many reservation attempts. Please try again later."
    }
});