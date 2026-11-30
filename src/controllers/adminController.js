const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Login Admin
const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email dan password wajib diisi"
            });
        }

        const [rows] = await db.query(
            "SELECT id, nama, email, password FROM admin WHERE email = ?",
            [email.trim()]
        );

        if (rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Email atau password salah"
            });
        }

        const admin = rows[0];

        const passwordValid = await bcrypt.compare(
            password,
            admin.password
        );

        if (!passwordValid) {
            return res.status(401).json({
                success: false,
                message: "Email atau password salah"
            });
        }

        const token = jwt.sign(
            {
                id: admin.id,
                email: admin.email,
                role: "admin"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        res.status(200).json({
            success: true,
            message: "Login Admin berhasil",
            data: {
                id: admin.id,
                nama: admin.nama,
                email: admin.email,
                token: token
            }
        });

    } catch (error) {
        console.error("Login Admin error:", error.message);

        res.status(500).json({
            success: false,
            message: "Terjadi kesalahan pada server"
        });
    }
};

module.exports = {
    loginAdmin
};
