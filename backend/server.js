
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";

import reservationRoutes from "./modules/reservations/routes/reservationRoutes.js";
import adminRoutes from "./modules/admin/routes/adminRoutes.js";

import { errorHandler } from "./middleware/errorHandler.js";
import { apiLimiter } from "./middleware/rateLimiter.js";

dotenv.config();

// Validate environment variables
const hasDatabaseConnection =
    process.env.DB_SOCKET || process.env.DB_HOST;

if (
    !hasDatabaseConnection ||
    !process.env.DB_USER ||
    !process.env.DB_PASSWORD ||
    !process.env.DB_NAME
) {
    console.error(
        "Missing required database environment variables."
    );
    process.exit(1);
}

const app = express();

// Allowed frontend origins
const allowedOrigins = [
    "http://127.0.0.1:5500",
    "http://localhost:5500",
    process.env.FRONTEND_URL
].filter(Boolean);

// CORS configuration
app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Apply rate limiter to all API routes
app.use("/api", apiLimiter);

// Parse JSON requests
app.use(express.json({
    limit: "10kb"
}));

// Register API routes
app.use("/api/reservations", reservationRoutes);
app.use("/api/admin", adminRoutes);

// Root route
app.get("/", (req, res) => {
    res.send("Restaurant Reservation Backend is Running!");
});

// Database connection test
app.get("/api/test-db", async (req, res, next) => {
    try {
        const [rows] = await db.query(
            "SELECT DATABASE() AS databaseName"
        );

        return res.status(200).json({
            success: true,
            message: "MySQL connected successfully!",
            database: rows[0].databaseName
        });

    } catch (error) {
        return next(error);
    }
});

// Global error handling middleware
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5001;

const server = app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

server.on("error", (error) => {
    console.error("Server startup error:", error.message);
    process.exit(1);
});
