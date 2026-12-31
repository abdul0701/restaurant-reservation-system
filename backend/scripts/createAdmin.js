import db from "../config/db.js";
import bcrypt from "bcryptjs";
import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}

function askPassword() {
    process.stdout.write("Enter new admin password: ");

    return new Promise((resolve) => {
        let password = "";

        process.stdin.setRawMode(true);
        process.stdin.resume();

        process.stdin.on("data", function handler(key) {
            const char = key.toString();

            if (char === "\u0003") {
                process.stdin.setRawMode(false);
                process.exit(1);
            }

            if (char === "\r" || char === "\n") {
                process.stdin.setRawMode(false);
                process.stdin.pause();
                process.stdin.removeListener("data", handler);
                console.log();
                resolve(password);
            } else if (char === "\u007f") {
                password = password.slice(0, -1);
            } else {
                password += char;
            }
        });
    });
}

async function updateAdmin() {
    try {
        const currentUsername = (await ask("Current admin username: ")).trim();
        const newUsername = (await ask("New admin username: ")).trim();

        if (!currentUsername || !newUsername || newUsername.length > 100) {
            throw new Error("Username must be between 1 and 100 characters.");
        }

        const [admins] = await db.execute(
            "SELECT id FROM admin_users WHERE username = ?",
            [currentUsername]
        );

        if (admins.length === 0) {
            throw new Error("Current admin username not found.");
        }

        const newPassword = await askPassword();

        if (newPassword.length < 12) {
            throw new Error("Password must be at least 12 characters.");
        }

        const passwordHash = await bcrypt.hash(newPassword, 12);

        await db.execute(
            `UPDATE admin_users
             SET username = ?, password_hash = ?
             WHERE id = ?`,
            [newUsername, passwordHash, admins[0].id]
        );

        console.log("Admin username and password updated successfully!");
    } catch (error) {
        console.error("Admin update failed:", error.message);
        process.exitCode = 1;
    } finally {
        rl.close();
        await db.end();
    }
}

updateAdmin();