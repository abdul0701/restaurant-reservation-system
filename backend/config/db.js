import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();
// Validate database configuration
if (
    !process.env.DB_SOCKET ||
    !process.env.DB_USER ||
    !process.env.DB_PASSWORD ||
    !process.env.DB_NAME
) {
    throw new Error(
        "Missing required MySQL configuration in environment variables."
    );
}
const db = mysql.createPool({
    socketPath: process.env.DB_SOCKET,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 10,
    idleTimeout: 60000,
    queueLimit: 0
});

export default db;