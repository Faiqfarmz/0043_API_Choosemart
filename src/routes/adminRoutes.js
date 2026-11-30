const express = require("express");
const router = express.Router();

const {
    loginAdmin
} = require("../controllers/adminController");

const {
    authenticateToken,
    requireAdmin
} = require("../middleware/authMiddleware");

// Login Admin
router.post("/login", loginAdmin);

// Memeriksa akses Admin
router.get(
    "/profile",
    authenticateToken,
    requireAdmin,
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Akses Admin berhasil",
            data: req.admin
        });
    }
);

module.exports = router;
