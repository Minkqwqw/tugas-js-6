// main.mjs
import { index, store, destroy } from "./controller.mjs";

const main = () => {
    // Tampilkan data awal
    index();

    // Tambahkan minimal 2 data [cite: 37, 54]
    store({ nama: 'Guest 1', umur: 20, alamat: 'Jakarta', email: 'guest1@mail.com' });
    store({ nama: 'Guest 2', umur: 22, alamat: 'Bandung', email: 'guest2@mail.com' });

    // Tampilkan setelah ditambah
    index();

    // Hapus data
    destroy();

    // Tampilkan hasil akhir
    index();
};

main();