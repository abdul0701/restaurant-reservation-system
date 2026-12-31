import jwt from "jsonwebtoken";

export function authenticateAdmin(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Authentication required. Please login."
            });
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Invalid authentication token."
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                issuer: "restaurant-reservation-api",
                audience: "restaurant-admin"
            }
        );

        if (decoded.role !== "admin" || !decoded.id) {
            return res.status(403).json({
                success: false,
                message: "Admin access required."
            });
        }

        req.admin = {
            id: decoded.id,
            username: decoded.username,
            role: decoded.role
        };

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired authentication token."
        });
    }
}