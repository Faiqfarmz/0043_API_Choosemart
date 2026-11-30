
const express = require("express");
const router = express.Router();

const {
    getKategori,
    createKategori
} = require("../controllers/KategoriController");

const {
    authenticateToken,
    requireAdmin
} = require("../middleware/authMiddleware");

// Melihat kategori (Publik)
router.get("/", getKategori);

// Menambahkan kategori (Admin)
router.post(
    "/",
    authenticateToken,
    requireAdmin,
    createKategori
);

module.exports = router;
