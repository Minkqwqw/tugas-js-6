# Laporan Tugas 6 - JavaScript

**Nama:** Muhammad Amir Al Aqwa  
**Asal Kampus:** STT Terpadu Nurul Fikri

## Deskripsi Tugas
Tugas ini mengimplementasikan sistem manajemen user sederhana menggunakan **ES Modules** (`import/export`). Program dibagi menjadi tiga bagian: data, controller, dan main program.

## Fitur & Implementasi
- **Data Management**: Menyimpan 10 data awal dalam `data.mjs`.
- **View Data**: Menampilkan data ke konsol menggunakan metode `.map()`.
- **Add Data**: Menambahkan minimal 2 data baru ke dalam array.
- **Delete Data**: Menghapus data dari array.

## Konsep yang Digunakan
1. **ES Modules**: Menggunakan `export default`, `export { ... }`, dan `import` untuk modularitas kode.
2. **Array Methods**: Menggunakan `.map()` untuk iterasi data dan `.push()` / `.pop()` untuk manipulasi array.
3. **Arrow Functions**: Menggunakan sintaks fungsi modern `() => {}`.

## Hasil Output (Screenshot)
Berikut adalah tampilan hasil eksekusi program:

![Output Program](./.img/output.png)

## Cara Menjalankan
1. Pastikan Node.js sudah terinstal.
2. Jalankan perintah berikut di terminal:
   ```bash
   node main.mjs