
import db from "../config/db.js";
import bcrypt from "bcryptjs";
import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Username input
function ask(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}

// Hidden password input
function askPassword() {
    return new Promise((resolve, reject) => {
        const stdin = process.stdin;
        let password = "";

        if (!stdin.isTTY) {
            reject(new Error("Please run this script in a terminal."));
            return;
        }

        rl.pause();

        stdin.setRawMode(true);
        stdin.resume();

        function cleanup() {
            stdin.removeListener("data", handler);
            stdin.setRawMode(false);
            stdin.pause();
            rl.resume();
        }

        function handler(key) {
            const char = key.toString();

            if (char === "\u0003") {
                cleanup();
                reject(new Error("Operation cancelled."));
                return;
            }

            if (char === "\r" || char === "\n") {
                cleanup();
                console.log();
                resolve(password);
            } else if (char === "\u007f" || char === "\b") {
                password = password.slice(0, -1);
            } else {
                password += char;
            }
        }

        stdin.on("data", handler);
    });
}

async function createProductionAdmin() {
    try {
        const username = (await ask("Enter admin username: ")).trim();

        if (!username || username.length > 100) {
            throw new Error("Username must be between 1 and 100 characters.");
        }

        const [existing] = await db.execute(
            "SELECT id FROM admin_users WHERE username = ?",
            [username]
        );

        if (existing.length > 0) {
            throw new Error("This admin username already exists.");
        }

        const password = await askPassword();

        if (password.length < 12 || password.length > 128) {
            throw new Error("Password must be between 12 and 128 characters.");
        }

        const passwordHash = await bcrypt.hash(password, 12);

        await db.execute(
            `INSERT INTO admin_users (username, password_hash)
             VALUES (?, ?)`,
            [username, passwordHash]
        );

        console.log("Production admin created successfully!");

    } catch (error) {
        console.error("Admin creation failed:", error.message);
        process.exitCode = 1;
    } finally {
        rl.close();
        await db.end();
    }
}

createProductionAdmin();
