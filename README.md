# 🏠 Smart Home Control Panel (Simulasi Saklar Rumah Pintar)

Aplikasi panel kontrol smart home interaktif (*Smart Home Control Panel*) berbasis JavaScript murni untuk menyalakan dan mematikan simulasi perangkat rumah tangga (Lampu, AC, dan TV) secara real-time disertai indikator status dinamis.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **Checkbox State Monitoring (`checked`):**
   Memantau status keaktifan elemen saklar bertipe checkbox guna menentukan kondisi aktif atau nonaktif dari suatu perangkat.
2. **Dynamic CSS Class Manipulation (`classList.add/remove`):**
   Mengubah warna latar belakang kartu perangkat dan memperbarui label status teks secara instan berdasarkan interaksi pengguna.
3. **Master Aggregator State Calculation:**
   Menghitung jumlah total perangkat yang sedang aktif guna menampilkan ringkasan status keseluruhan sistem pada elemen footer.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Kartu perangkat, saklar toggle custom, & footer master status
├── style.css        # Desain Neobrutalism biru-pop, slider saklar, & warna latar aktif
└── script.js        # Logika pemantau status perangkat, kalkulator aktif, & DOM handler
