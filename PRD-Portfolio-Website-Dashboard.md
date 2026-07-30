# Product Requirements Document (PRD)
## Website Portofolio & Dashboard Portofolio

| | |
|---|---|
| **Dokumen** | PRD - Portfolio Website & Dashboard |
| **Versi** | 1.0 |
| **Tanggal** | 30 Juli 2026 |
| **Status** | Draft |

---

## 1. Ringkasan Proyek

Proyek ini terdiri dari dua bagian utama yang saling terhubung:

1. **Website Portofolio (Public-Facing)** — Halaman yang menampilkan profil, karya, dan informasi profesional pemilik portofolio kepada publik (recruiter, klien, pengunjung umum).
2. **Dashboard Portofolio (Admin Panel)** — Panel privat untuk mengelola (create, read, update, delete) konten yang ditampilkan di website portofolio, seperti proyek, pengalaman, skill, dan informasi kontak.

Kedua bagian dibangun menggunakan **Tailwind CSS** sebagai utility-first CSS framework untuk memastikan konsistensi desain dan efisiensi development.

> **Catatan:** Data portofolio (proyek, biodata, pengalaman, dll.) bersifat *placeholder* pada tahap ini dan akan diisi/diupdate langsung pada fase coding/implementasi.

---

## 2. Tujuan Produk

- Menyediakan tampilan portofolio yang profesional, modern, dan responsif untuk publik.
- Menyediakan dashboard yang mudah digunakan untuk mengelola konten portofolio tanpa perlu mengedit kode secara langsung.
- Memastikan desain konsisten antara website dan dashboard melalui satu sistem desain (design system) yang sama.

---

## 3. Target Pengguna

| Peran | Deskripsi |
|---|---|
| **Pengunjung/Visitor** | Recruiter, klien, atau pengunjung umum yang mengakses website portofolio |
| **Admin/Owner** | Pemilik portofolio yang login ke dashboard untuk mengelola konten |

---

## 4. Ruang Lingkup (Scope)

### 4.1 Website Portofolio
- Landing page / Home
- Halaman About / Tentang Saya
- Halaman Proyek / Portfolio (list & detail)
- Halaman Skill / Keahlian
- Halaman Pengalaman (Experience/Education)
- Halaman Kontak
- Navigasi responsif (desktop & mobile)
- Dark/Light mode *(opsional, dapat ditentukan saat coding)*

### 4.2 Dashboard Portofolio
- Halaman Login (autentikasi admin)
- Dashboard Overview (ringkasan statistik konten)
- Manajemen Proyek (CRUD)
- Manajemen Skill (CRUD)
- Manajemen Pengalaman (CRUD)
- Manajemen Informasi Profil/About
- Manajemen Data Kontak/Sosial Media

### 4.3 Di Luar Cakupan (Out of Scope)
- Sistem multi-user/multi-admin (kecuali dinyatakan lain di kemudian hari)
- Integrasi pembayaran
- Blog/CMS artikel (kecuali ditambahkan sebagai fase lanjutan)

---

## 5. Tech Stack

| Layer | Teknologi |
|---|---|
| Styling | **Tailwind CSS** |
| Struktur Data Konten | *Ditentukan pada fase coding* (misal: JSON, database, atau CMS headless) |
| Framework Frontend | *Ditentukan pada fase coding* (misal: React/Next.js/Vue, dst.) |

---

## 6. Design System

### 6.1 Palet Warna

| Nama Warna | Hex Code | Contoh Swatch | Penggunaan yang Disarankan |
|---|---|---|---|
| Primary / Dark Accent | `#659287` | 🟩 (hijau tua kebiruan) | Warna utama brand, tombol utama (primary button), heading penting, elemen navigasi aktif |
| Secondary | `#88BDA4` | 🟢 (hijau sage) | Aksen sekunder, hover state, ikon, border aktif |
| Tertiary / Soft Accent | `#B1D3B9` | 🟢 (hijau pastel) | Background section alternatif, card background, badge |
| Background / Neutral Light | `#E6F2DD` | ⬜ (hijau sangat muda) | Background utama halaman, area konten netral |

**Rekomendasi penggunaan dalam Tailwind Config:**

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#659287',
        secondary: '#88BDA4',
        tertiary: '#B1D3B9',
        background: '#E6F2DD',
      },
    },
  },
}
```

**Panduan Kontras & Aksesibilitas:**
- Gunakan `#659287` untuk teks pada background terang (`#E6F2DD`) demi kontras yang cukup.
- Hindari kombinasi teks `#B1D3B9` di atas `#E6F2DD` karena kontrasnya rendah — gunakan hanya untuk elemen dekoratif, bukan teks penting.
- Untuk teks body pada background gelap (`#659287`), gunakan warna putih atau `#E6F2DD` agar tetap terbaca.

### 6.2 Tipografi

| Jenis Font | Fungsi |
|---|---|
| **Sans-Serif** | Teks utama (body text) & heading |
| **Monospace** | Aksen, label teknis, dan snippet kode (misal pada bagian "Tech Stack" proyek) |

**Saran Kombinasi Font (Font Pairing):**

| Kebutuhan | Rekomendasi Font | Alasan |
|---|---|---|
| Heading & Body (Sans-Serif) | `Inter`, `Plus Jakarta Sans`, atau `Manrope` | Modern, sangat mudah dibaca di berbagai ukuran layar, banyak digunakan pada tampilan portofolio & dashboard |
| Monospace (Aksen/Kode) | `JetBrains Mono`, `Fira Code`, atau `IBM Plex Mono` | Jelas membedakan elemen teknis dari teks umum, cocok untuk badge skill/tech stack |

**Contoh konfigurasi Tailwind:**

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular'],
      },
    },
  },
}
```

**Contoh penggunaan:**
- `font-sans` → digunakan pada heading (`h1`–`h6`) dan paragraf.
- `font-mono` → digunakan pada tag teknologi/skill (misal: `React`, `Node.js`) atau elemen kode.

---

## 7. Struktur Data Portofolio (Placeholder)

Struktur data di bawah ini adalah **kerangka awal** dan akan diperbarui/diisi pada fase coding sesuai kebutuhan aktual.

```json
{
  "profile": {
    "name": "",
    "title": "",
    "bio": "",
    "photo": "",
    "socials": []
  },
  "projects": [
    {
      "id": "",
      "title": "",
      "description": "",
      "techStack": [],
      "image": "",
      "link": "",
      "repo": ""
    }
  ],
  "skills": [],
  "experience": [
    {
      "role": "",
      "company": "",
      "period": "",
      "description": ""
    }
  ]
}
```

---

## 8. Alur Pengguna (User Flow) — Ringkas

**Website Portofolio:**
Visitor → Landing Page → Navigasi ke About/Projects/Contact → Melihat detail proyek → Menghubungi via form/kontak

**Dashboard Portofolio:**
Admin → Login → Dashboard Overview → Pilih menu (Projects/Skills/Experience/Profile) → CRUD data → Data tersimpan → Perubahan otomatis tercermin di Website Portofolio

---

## 9. Kebutuhan Non-Fungsional

- **Responsif:** Tampil optimal di perangkat mobile, tablet, dan desktop (mobile-first approach dengan Tailwind).
- **Performa:** Waktu muat halaman cepat, gambar dioptimasi.
- **Keamanan:** Halaman dashboard wajib memiliki autentikasi (login) dan tidak dapat diakses publik.
- **Konsistensi Desain:** Seluruh komponen UI mengikuti design system (warna & tipografi) yang telah ditetapkan di atas.

---

## 10. Tahapan Pengembangan (Milestone)

| Fase | Deskripsi |
|---|---|
| Fase 1 | Setup project, konfigurasi Tailwind CSS, penerapan design system (warna & font) |
| Fase 2 | Pembangunan UI Website Portofolio (statis dengan data dummy) |
| Fase 3 | Pembangunan UI Dashboard Portofolio |
| Fase 4 | Integrasi data dinamis (data portofolio aktual diinput di fase ini) |
| Fase 5 | Testing, optimasi, dan deployment |

---

## 11. Catatan Tambahan

- Data portofolio (nama, foto, proyek, pengalaman, dsb.) **belum final** dan akan diinput langsung selama proses coding.
- Struktur JSON/data model pada bagian 7 dapat disesuaikan lagi berdasarkan pilihan teknologi backend/database yang digunakan.
