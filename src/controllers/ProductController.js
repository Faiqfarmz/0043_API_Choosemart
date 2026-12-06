
const db = require("../config/db");

// Mengambil semua produk
const getAllProducts = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                p.id,
                p.nama_produk AS nama,
                p.harga,
                p.stok,
                p.deskripsi,
                k.nama_kategori AS kategori,
                p.kategori_id,
                p.gambar
            FROM produk p
            LEFT JOIN kategori k
                ON p.kategori_id = k.id
            ORDER BY p.id DESC
        `);

        res.status(200).json({
            success: true,
            message: "Data produk berhasil diambil",
            data: rows
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Mengambil detail produk berdasarkan ID
const getProductById = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                p.id,
                p.nama_produk AS nama,
                p.harga,
                p.stok,
                p.deskripsi,
                k.nama_kategori AS kategori,
                p.kategori_id,
                p.gambar
            FROM produk p
            LEFT JOIN kategori k
                ON p.kategori_id = k.id
            WHERE p.id = ?
        `, [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Produk tidak ditemukan"
            });
        }

        res.status(200).json({
            success: true,
            data: rows[0]
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Validasi data produk
const validateProduct = (data) => {
    const {
        nama_produk,
        deskripsi,
        harga,
        stok,
        kategori_id
    } = data;

    if (
        !nama_produk ||
        !deskripsi ||
        harga === undefined ||
        stok === undefined ||
        kategori_id === undefined
    ) {
        return "Nama, deskripsi, harga, stok, dan kategori wajib diisi.";
    }

    if (
        !Number.isFinite(Number(harga)) ||
        Number(harga) < 0
    ) {
        return "Harga harus berupa angka minimal 0.";
    }

    if (
        !Number.isInteger(Number(stok)) ||
        Number(stok) < 0
    ) {
        return "Stok harus berupa bilangan bulat minimal 0.";
    }

    if (
        !Number.isInteger(Number(kategori_id)) ||
        Number(kategori_id) <= 0
    ) {
        return "Kategori tidak valid.";
    }

    return null;
};

// Menambahkan produk
const createProduct = async (req, res) => {
    try {
        const validationError = validateProduct(req.body);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const {
            nama_produk,
            deskripsi,
            harga,
            stok,
            kategori_id,
            gambar
        } = req.body;

        const [result] = await db.query(
            `INSERT INTO produk
            (nama_produk, deskripsi, harga, stok, kategori_id, gambar)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                nama_produk.trim(),
                deskripsi.trim(),
                Number(harga),
                Number(stok),
                Number(kategori_id),
                gambar || null
            ]
        );

        res.status(201).json({
            success: true,
            message: "Produk berhasil ditambahkan",
            data: {
                id: result.insertId
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Mengubah produk
const updateProduct = async (req, res) => {
    try {
        const validationError = validateProduct(req.body);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const {
            nama_produk,
            deskripsi,
            harga,
            stok,
            kategori_id,
            gambar
        } = req.body;

        const id = req.params.id;

        // Memastikan produk tersedia
        const [produkAda] = await db.query(
            "SELECT id FROM produk WHERE id = ?",
            [id]
        );

        if (produkAda.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Produk tidak ditemukan."
            });
        }

        // Memperbarui data produk
        await db.query(
            `UPDATE produk
            SET
                nama_produk = ?,
                deskripsi = ?,
                harga = ?,
                stok = ?,
                kategori_id = ?,
                gambar = COALESCE(?, gambar)
            WHERE id = ?`,
            [
                nama_produk.trim(),
                deskripsi.trim(),
                Number(harga),
                Number(stok),
                Number(kategori_id),
                gambar || null,
                id
            ]
        );

        // Mengambil data produk terbaru
        const [rows] = await db.query(`
            SELECT
                p.id,
                p.nama_produk AS nama,
                p.harga,
                p.stok,
                p.deskripsi,
                k.nama_kategori AS kategori,
                p.kategori_id,
                p.gambar
            FROM produk p
            LEFT JOIN kategori k
                ON p.kategori_id = k.id
            WHERE p.id = ?
        `, [id]);

        res.status(200).json({
            success: true,
            message: "Produk berhasil diperbarui",
            data: rows[0]
        });

    } catch (error) {
        console.error("Error update produk:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Menghapus produk
const deleteProduct = async (req, res) => {
    try {
        const [result] = await db.query(
            "DELETE FROM produk WHERE id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Produk tidak ditemukan."
            });
        }

        res.status(200).json({
            success: true,
            message: "Produk berhasil dihapus"
        });

    } catch (error) {
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(409).json({
                success: false,
                message: "Produk tidak dapat dihapus karena sudah digunakan dalam pesanan."
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
