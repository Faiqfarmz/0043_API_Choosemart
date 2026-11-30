
const db = require("./src/config/db");

async function testConnection() {
    try {
        const connection = await db.getConnection();

        console.log("Koneksi MySQL berhasil!");
        console.log("Database CHOOSEMART terhubung.");

        connection.release();
        await db.end();

    } catch (error) {
        console.error("Koneksi MySQL gagal:", error.message);
    }
}

testConnection();
