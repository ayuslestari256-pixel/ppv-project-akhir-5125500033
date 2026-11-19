# Peta Modul (Module Map) - BubuList

Dokumentasi ini menjelaskan arsitektur modular (ES Modules) pada aplikasi BubuList[cite: 8].

## 1. Peta Ketergantungan (Alur Impor Satu Arah)
Alur impor antar-modul bersifat satu arah (tidak ada *circular dependency*) dengan struktur sebagai berikut[cite: 8]:
* `index.html` ➔ mengimpor ➔ `src/main.js`[cite: 8]
* `src/main.js` ➔ mengimpor ➔ `src/script.js`[cite: 8]
* `src/script.js` ➔ mengimpor ➔ `src/state.js` & `src/ui.js`[cite: 8]
* `src/state.js` ➔ mengimpor ➔ `src/storage.js`
* `src/ui.js` ➔ mengimpor ➔ `src/state.js` & `src/komponen.js`[cite: 8]

## 2. Tanggung Jawab Modul
* **`main.js`**: Titik masuk utama (*entry point*) aplikasi yang memicu inisialisasi setelah DOM dimuat[cite: 8].
* **`script.js`**: Mengelola *event listener* utama, navigasi tab, proses login/salam pengguna, validasi form tugas, dan kontrol pemutar musik[cite: 8].
* **`state.js`**: Bertindak sebagai pusat manajemen *state* aplikasi (`tasks` dan `currentUser`) serta operasi perubahan data tugas[cite: 8].
* **`storage.js`**: Menangani baca-tulis data ke `localStorage` (`bubulist:v1`) secara aman dengan validasi dan blok `try/catch`[cite: 3].
* **`komponen.js`**: Menyediakan komponen pembuatan elemen DOM untuk tiap item tugas beserta *event* perubahan status dan penghapusan[cite: 4].
* **`ui.js`**: Bertanggung jawab penuh atas manipulasi DOM utama untuk merender daftar tugas ke antarmuka dan menghitung persentase statistik progres[cite: 8].
* **`ui-pustaka.js`**: Menyediakan fungsi *helper* bantu untuk pembuatan elemen DOM secara dinamis[cite: 8].

## 3. Bagian yang Belum Dimodulkan & Alasannya
* **`style.css`**: Belum dipecah menjadi modul-modul kecil karena skala aplikasi masih tergolong sederhana, sehingga pengelolaan gaya dalam satu file terpusat jauh lebih efisien dan mudah dirawat[cite: 8].
* **Eksternal Bootstrap 5.3.3**: Menggunakan pustaka pihak ketiga melalui CDN untuk menjaga konsistensi desain UI responsif tanpa perlu menulis ulang pustaka dasar dari awal[cite: 8].