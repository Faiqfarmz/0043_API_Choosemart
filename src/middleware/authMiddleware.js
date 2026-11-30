const jwt = require("jsonwebtoken");

// Memeriksa token JWT
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Token tidak ditemukan. Silakan login terlebih dahulu."
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.admin = decoded;

        next();

    } catch (error) {
        return res.status(403).json({
            success: false,
            message: "Token tidak valid atau sudah kedaluwarsa."
        });
    }
};

// Memastikan pengguna adalah Admin
const requireAdmin = (req, res, next) => {
    if (!req.admin || req.admin.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Akses hanya diperbolehkan untuk Admin."
        });
    }

    next();
};

module.exports = {
    authenticateToken,
    requireAdmin
};
