
import db from "../config/db.js";

async function setupProductionAdmin() {
    try {
        await db.execute(`
            CREATE TABLE IF NOT EXISTS admin_users (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(100) NOT NULL UNIQUE,
                password_hash VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        console.log("Admin users table created or already exists.");

    } catch (error) {
        console.error("Admin table setup failed:", error.message);
        process.exitCode = 1;

    } finally {
        await db.end();
    }
}

setupProductionAdmin();
