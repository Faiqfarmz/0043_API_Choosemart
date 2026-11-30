
const db = require("../config/db");

// Mengambil semua produk
const getAllProducts = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT
                p.id,
                p.nama_produk AS nama,
                p.harga,
                p.deskripsi,
                k.nama_kategori AS kategori,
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
                p.deskripsi,
                k.nama_kategori AS kategori,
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

module.exports = {
    getAllProducts,
    getProductById
};
