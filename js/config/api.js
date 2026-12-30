
const API_URL = window.location.hostname === "localhost" ||
                window.location.hostname === "127.0.0.1"
    ? "http://localhost:5001"
    : "https://restaurant-reservation-backend-3z48.onrender.com";

export const API_BASE_URL = `${API_URL}/api`;
