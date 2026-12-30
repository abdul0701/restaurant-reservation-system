// Global error handling middleware
export function errorHandler(err, req, res, next) {
    console.error("Server Error:", err);

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: statusCode === 500
            ? "Internal server error"
            : err.message
    });
}