
const express = require("express");
const router = express.Router();

const {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/ProductController");

const {
    authenticateToken,
    requireAdmin
} = require("../middleware/authMiddleware");

// Endpoint publik
router.get("/", getAllProducts);
router.get("/:id", getProductById);

// Endpoint khusus Admin
router.post("/", authenticateToken, requireAdmin, createProduct);
router.put("/:id", authenticateToken, requireAdmin, updateProduct);
router.delete("/:id", authenticateToken, requireAdmin, deleteProduct);

module.exports = router;
