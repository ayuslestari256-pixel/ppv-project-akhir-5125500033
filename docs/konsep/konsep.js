// konsep.js — Konsep Produk BubuList (Tugas 7 PPV)
const KONSEP = {
  nama: 'BubuList',
  tagline: 'Catat tugas praktik, pantau progres harian, dan temani sesi nugas dengan musik lokal dalam satu halaman.',
  persona: {
    nama: 'Debora dian s',
    siapa: 'Mahasiswa D3 Teknologi Multimedia dan Broadcasting PENS yang membutuhkan pencatat tugas praktikum sederhana, terstruktur, dan dilengkapi pemutar musik fokus dalam satu halaman web.',
    keseharian: 'Menjalani perkuliahan dan praktikum dari pagi hingga sore, lalu mengerjakan revisi tugas di laptop sambil mendengarkan playlist lagu agar tetap fokus.',
    masalah: 'Daftar tugas praktikum dengan prioritas dan tenggat waktu berbeda sering tercecer sehingga sulit memantau persentase penyelesaiannya sekaligus menjaga fokus saat belajar.',
  },
  masalah: 'Mahasiswa praktikum sering mencatat tenggat tugas di banyak tempat sehingga prioritas pekerjaan sulit dipantau. Akibatnya tugas dengan deadline terdekat kerap terlewat atau baru dikerjakan mendadak. Selain itu, membuka banyak tab sekaligus untuk catatan dan pemutar musik memecah konsentrasi saat mengerjakan tugas.',
  solusi: 'Satu aplikasi web ringan untuk mencatat tugas lengkap dengan tingkat prioritas, deadline, dan status pengerjaan. Pengguna dapat melihat persentase progres secara otomatis serta memutar playlist audio lokal tanpa berpindah halaman. Seluruh data tersimpan otomatis di peramban menggunakan localStorage.',
  fitur: [
    {
      nama: 'Tambah tugas dengan validasi judul, prioritas, dan deadline (Sudah jadi — tag v0.4.0)',
      prioritas: 'wajib',
      alasan: 'Menjawab langsung masalah persona agar setiap tugas tercatat terstruktur lengkap dengan tenggat dan urgensi.',
    },
    {
      nama: 'Ubah status pengerjaan (Belum, On Progress, Selesai) dan hapus tugas (Sudah jadi — tag v0.4.0)',
      prioritas: 'wajib',
      alasan: 'Memungkinkan persona memperbarui perkembangan tiap tugas secara cepat hingga selesai.',
    },
    {
      nama: 'Indikator persentase progres penyelesaian otomatis (Sudah jadi — tag v0.4.0)',
      prioritas: 'wajib',
      alasan: 'Memberi gambaran visual langsung seberapa banyak target tugas yang sudah tuntas.',
    },
    {
      nama: 'Penyimpanan lokal otomatis via localStorage bubulist:v1 (Sudah jadi — tag v0.4.0 & commit P12)',
      prioritas: 'wajib',
      alasan: 'Menjaga daftar tugas tetap aman meskipun halaman dimuat ulang tanpa perlu akun server.',
    },
    {
      nama: 'Pemutar playlist audio lokal terintegrasi di halaman aplikasi (Sudah jadi — tag v0.4.0)',
      prioritas: 'sebaiknya',
      alasan: 'Mendukung kebiasaan persona mendengarkan musik saat mengerjakan tugas tanpa membuka tab lain, namun bukan fungsi inti pencatatan.',
    },
    {
      nama: 'Login akun cloud dan sinkronisasi multi-perangkat (Sengaja tidak dibuat)',
      prioritas: 'belum',
      alasan: 'Membutuhkan backend server dan basis data terpisah yang menambah kompleksitas tanpa menguji nilai utama pencatatan cepat.',
    },
  ],
  pembanding: [
    {
      nama: 'Google Keep / Aplikasi Catatan Bawaan',
      kelebihan: 'Cepat dibuka untuk menulis catatan bebas.',
      kekurangan: 'Tidak menghitung persentase progres tugas otomatis dan tidak memiliki pemutar musik fokus terintegrasi.',
    },
    {
      nama: 'Notion / Trello',
      kelebihan: 'Fitur manajemen proyek sangat lengkap dan kolaboratif.',
      kekurangan: 'Terlalu berat dan butuh konfigurasi panjang untuk sekadar mencatat tugas kuliah harian dari peramban.',
    },
  ],
  pembeda: 'Ringan tanpa instalasi maupun registrasi akun, menggabungkan pelacakan prioritas-progres tugas lokal dengan pemutar playlist fokus dalam satu antarmuka.',
};