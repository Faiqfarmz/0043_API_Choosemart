
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function tanya(pertanyaan) {
    return new Promise((resolve) => {
        rl.question(pertanyaan, resolve);
    });
}

async function buatAdmin() {
    try {
        const nama = await tanya("Masukkan nama Admin: ");
        const email = await tanya("Masukkan email Admin: ");
        const password = await tanya("Masukkan password Admin: ");

        if (!nama.trim() || !email.trim() || !password) {
            throw new Error("Semua data wajib diisi.");
        }

        if (password.length < 8) {
            throw new Error("Password minimal 8 karakter.");
        }

        const [existing] = await db.query(
            "SELECT id FROM admin WHERE email = ?",
            [email.trim()]
        );

        if (existing.length > 0) {
            throw new Error("Email Admin sudah terdaftar.");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.query(
            "INSERT INTO admin (nama, email, password) VALUES (?, ?, ?)",
            [nama.trim(), email.trim(), hashedPassword]
        );

        console.log("\nAkun Admin berhasil dibuat!");
        console.log("Nama:", nama);
        console.log("Email:", email);
        console.log("Password tersimpan dalam bentuk hash.");

    } catch (error) {
        console.error("\nGagal membuat Admin:", error.message);
    } finally {
        rl.close();
        await db.end();
    }
}

buatAdmin();
