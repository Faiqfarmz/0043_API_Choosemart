
const db = require("../config/db");

// Mengambil seluruh kategori
const getKategori = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM kategori ORDER BY id ASC"
        );

        res.status(200).json({
            success: true,
            message: "Data kategori berhasil diambil",
            data: rows
        });

    } catch (error) {
        console.error("Get kategori error:", error.message);

        res.status(500).json({
            success: false,
            message: "Gagal mengambil data kategori"
        });
    }
};

// Menambahkan kategori
const createKategori = async (req, res) => {
    try {
        const { nama_kategori } = req.body;

        if (
            !nama_kategori ||
            typeof nama_kategori !== "string" ||
            !nama_kategori.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Nama kategori wajib diisi"
            });
        }

        const namaKategori = nama_kategori.trim();

        const [result] = await db.query(
            "INSERT INTO kategori (nama_kategori) VALUES (?)",
            [namaKategori]
        );

        res.status(201).json({
            success: true,
            message: "Kategori berhasil ditambahkan",
            data: {
                id: result.insertId,
                nama_kategori: namaKategori
            }
        });

    } catch (error) {
        console.error("Create kategori error:", error.message);

        // Memeriksa kategori duplikat
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "Nama kategori sudah tersedia."
            });
        }

        res.status(500).json({
            success: false,
            message: "Gagal menambahkan kategori"
        });
    }
};

module.exports = {
    getKategori,
    createKategori
};
