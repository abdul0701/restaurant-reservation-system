import jwt from "jsonwebtoken";
import { verifyAdminCredentials } from "../services/adminService.js";

export async function adminLogin(req, res, next) {
    try {
        const { username, password } = req.body;

        const admin = await verifyAdminCredentials(
            username,
            password
        );

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password."
            });
        }

        const token = jwt.sign(
            {
                id: admin.id,
                username: admin.username,
                role: "admin"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h",
                issuer: "restaurant-reservation-api",
                audience: "restaurant-admin"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Admin login successful.",
            token,
            admin: {
                id: admin.id,
                username: admin.username
            }
        });

    } catch (error) {
        return next(error);
    }
}


export function getAdminSession(req, res) {

    return res.status(200).json({
        success: true,
        message: "Admin session is valid.",
        admin: {
            id: req.admin.id,
            username: req.admin.username
        }
    });

}
