
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const productRoutes = require("./src/routes/productRoutes");
const adminRoutes = require("./src/routes/adminRoutes");
const kategoriRoutes = require("./src/routes/KategoriRoutes");

app.use("/api/produk", productRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/kategori", kategoriRoutes);

// Health check
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "CHOOSEMART API berhasil dijalankan"
    });
});

// Menjalankan server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server CHOOSEMART berjalan di http://localhost:${PORT}`);
});