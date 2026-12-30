
import mysql from "mysql2/promise";
import dotenv from "dotenv";
import { readFileSync } from "node:fs";

dotenv.config();

// Common database configuration
const commonConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 10,
    idleTimeout: 60000,
    queueLimit: 0
};

// Local MySQL or Cloud MySQL connection
let db;

if (process.env.DB_SOCKET) {
    // Local MySQL connection
    db = mysql.createPool({
        ...commonConfig,
        socketPath: process.env.DB_SOCKET
    });
} else {
    // Cloud MySQL connection with SSL
    db = mysql.createPool({
        ...commonConfig,
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 3306),
        ssl: {
            ca: readFileSync(
                new URL("../certs/ca.pem", import.meta.url)
            ),
            rejectUnauthorized: true
        }
    });
}

export default db;
