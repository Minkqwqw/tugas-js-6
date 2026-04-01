// controller.mjs
import users from "./data.mjs";

// Menampilkan data menggunakan map()
const index = () => {
    console.log("\n=== DAFTAR USER ===");
    users.map((user, i) => {
        console.log(`${i + 1}. ${user.nama} | ${user.umur} Thn | ${user.alamat} | ${user.email}`);
    });
};

// Menambahkan data [cite: 51, 59]
const store = (user) => {
    users.push(user);
    console.log(`--- Berhasil menambahkan: ${user.nama} ---`);
};

// Menghapus data (contoh: hapus data terakhir)
const destroy = () => {
    const deleted = users.pop();
    console.log(`--- Berhasil menghapus: ${deleted.nama} ---`);
};

export { index, store, destroy };