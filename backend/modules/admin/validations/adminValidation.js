export function validateAdminLogin(req, res, next) {
    const { username, password } = req.body || {};

    if (
        typeof username !== "string" ||
        typeof password !== "string"
    ) {
        return res.status(400).json({
            success: false,
            message: "Username and password are required."
        });
    }

    const cleanUsername = username.trim();

    if (
        !cleanUsername ||
        cleanUsername.length > 100 ||
        !password ||
        password.length < 12 ||
        password.length > 128
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid username or password format."
        });
    }

    req.body.username = cleanUsername;

    next();
}