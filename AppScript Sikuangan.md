# SiKuangan - Sistem Pencatatan Keuangan UMKM 📊

SiKuangan adalah aplikasi pencatatan keuangan dan manajemen stok yang sederhana, rapi, dan berbasis cloud. Dibangun menggunakan **Google Apps Script** dan **Google Sheets**, aplikasi ini dirancang khusus untuk membantu para pelaku UMKM (seperti usaha Sirup Markisa) agar tidak perlu mengeluarkan biaya untuk *software* akuntansi berbayar.

## ✨ Fitur Utama
*   **Pencatatan Pemasukan & Pengeluaran**: Dilengkapi form input terstruktur yang minim risiko *human error*.
*   **Manajemen Penjualan**: Catat transaksi penjualan dengan cepat; data otomatis mengurangi stok barang.
*   **Manajemen Stok *Real-time***: Memantau barang masuk/keluar serta memberikan peringatan (alert) saat stok menipis.
*   **Laporan Otomatis**: Generate laporan harian, bulanan, dan tahunan tanpa perlu rekap manual.
*   **Berbasis Cloud & Gratis**: Sepenuhnya memanfaatkan ekosistem Google, sehingga dapat diakses kapan saja dan dari mana saja secara gratis.

## 🛠️ Teknologi yang Digunakan
*   **Frontend**: HTML, CSS, JavaScript (via file `.html`)
*   **Backend / Logic**: Google Apps Script (via `kode.gs`)
*   **Database**: Google Sheets

## 📁 Struktur Proyek

*   `WebApp.html`: Halaman utama / *dashboard* aplikasi (UI).
*   `Form*.html`: Kumpulan file UI untuk berbagai form *input* (seperti `FormPenjualan.html`, `FormStok.html`, `FormPemasukan.html`, dll).
*   `Styles.html`: File CSS untuk mengatur gaya dan *layout* halaman.
*   `kode.gs`: *Script* utama Google Apps Script yang mengatur logika *backend*, CRUD, dan *routing*.
*   `PRD_Aplikasi_Keuangan_UMKM.md`: Dokumen Product Requirements (PRD) yang berisi detail perancangan, metrik kesuksesan, dan *roadmap* aplikasi.

## 🚀 Cara Instalasi / Deployment

Untuk menggunakan atau mengembangkan SiKuangan, ikuti langkah-langkah berikut:

1.  Buat dokumen **Google Sheets** baru.
2.  Buka menu **Extensions > Apps Script** di dalam Google Sheets tersebut.
3.  Salin (copy) kode dari file `kode.gs` di repository ini, lalu tempel (paste) ke editor Apps Script.
4.  Buat file-file HTML baru di editor Apps Script (dengan mengklik ikon '+' > HTML) dan beri nama yang **sama persis** dengan file HTML di *repository* ini (seperti `WebApp`, `FormPenjualan`, `Styles`, dll). Lalu salin isinya masing-masing.
5.  Simpan seluruh *file*.
6.  Klik tombol **Deploy > New deployment**.
7.  Pilih tipe deployment **Web app**.
8.  Atur *Who has access* sesuai kebutuhan Anda (misalnya, `Only myself` atau `Anyone with Google account`).
9.  Klik **Deploy** dan berikan izin akses (*authorize access*) jika diminta.
10. Salin **Web app URL** yang diberikan. Aplikasi SiKuangan Anda sudah siap digunakan!

## 🤝 Kontribusi

Aplikasi ini dapat dikembangkan lebih lanjut (contohnya: notifikasi email, multi-cabang, dll). Anda sangat dipersilakan untuk berkontribusi! 
Silakan buat *fork* *repository* ini, tambahkan fitur baru atau perbaiki *bug*, dan kirimkan *Pull Request*.

## 📄 Lisensi

*Repository* ini dirilis di bawah [MIT License](LICENSE). Silakan gunakan dan modifikasi secara bebas.

---
*Dibuat dengan ❤️ untuk mendukung kemajuan UMKM.*
