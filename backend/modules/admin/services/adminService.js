import db from "../../../config/db.js";
import bcrypt from "bcryptjs";

export async function verifyAdminCredentials(username, password) {
    const [admins] = await db.execute(
        `SELECT id, username, password_hash
         FROM admin_users
         WHERE username = ?
         LIMIT 1`,
        [username]
    );

    if (admins.length === 0) {
        return null;
    }

    const admin = admins[0];

    const isPasswordValid = await bcrypt.compare(
        password,
        admin.password_hash
    );

    if (!isPasswordValid) {
        return null;
    }

    return {
        id: admin.id,
        username: admin.username
    };
}