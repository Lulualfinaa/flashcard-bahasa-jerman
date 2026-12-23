# 🇩🇪 Flashcard Bahasa Jerman A1

Web app belajar Bahasa Jerman level **A1 (Goethe Start Deutsch 1)** untuk pemula dari nol — flashcard, kuis, latihan menulis, kuis artikel *der/die/das*, dan simulasi ujian, lengkap dengan audio pengucapan dan cara baca setiap kata.

> Dibuat supaya belajar terasa menyenangkan: jawaban benar dipuji, jawaban salah tetap disemangati sambil dikasih solusinya — nggak ada yang dibuat minder.

## 🔗 Demo Live

**[https://lulualfinaa.github.io/flashcard-bahasa-jerman/](https://lulualfinaa.github.io/flashcard-bahasa-jerman/)**

Bisa langsung dibuka di HP/desktop tanpa akun. Progres belajar tersimpan otomatis di browser masing-masing.

## ✨ Fitur

- **300 flashcard A1** — 84 kalimat, 180 kosakata, 36 grammatik, terbagi dalam 10 bab:
  perkenalan, angka & waktu, keluarga, keseharian, makan & belanja, kerja, rumah & kota, hobi & cuaca, kesehatan & pakaian, perjalanan & arah
- **Arti + cara baca** di balik setiap kartu, plus tombol **Dengarkan** (328 file audio pengucapan Bahasa Jerman)
- **Latihan VN (voice note)** — rekam suaramu, putar ulang, bandingkan dengan contoh, unduh/bagikan rekaman
- **Kuis** pilih arti dan **Tulis** ketik jawaban, dengan feedback romantis yang menyemangati
- **Panduan + kuis artikel *der · die · das*** — pola pemakaian, pengecualian, trik warna (der biru, die pink, das emas), dan latihan 10 soal per ronde
- **Simulasi Goethe A1** — Hören (15 soal audio), Lesen (15 soal), Schreiben (formulir + pesan ±30 kata), Sprechen (3 bagian), lengkap dengan timer, penilaian per modul (maks. 25, total 100, lulus 60), dan pembahasan
- **Progres tersimpan permanen** di HP/browser masing-masing (localStorage): tanda "sudah hafal", posisi kartu terakhir, skor terbaik, dan nilai simulasi — dibuka lagi berhari-hari kemudian lanjut dari situ
- **Dark mode navy & light mode cream**, font Poppins
- **Animasi halus** — GSAP + ScrollTrigger (judul muncul per kata), Lenis smooth scroll, animasi tombol & card saat dipencet, skeleton shimmer loading, dan kucing mungil yang berjalan bolak-balik 🐱
- Sambutan romantis *"Welcome, sweetheart, for learning Deutsch 💙"* setiap web dibuka

## 🛠️ Teknologi

| Bagian | Teknologi |
|---|---|
| Struktur & tampilan | HTML5, CSS3 (custom properties untuk dark/light mode) |
| Interaksi | JavaScript (vanilla, tanpa framework) |
| Animasi | [GSAP](https://gsap.com) + ScrollTrigger, [Lenis](https://lenis.dev) smooth scroll |
| Font | [Poppins](https://fonts.google.com/specimen/Poppins) (Google Fonts) |
| Audio | 328 file MP3 pengucapan, lazy-loaded |
| Penyimpanan progres | `localStorage` |
| Hosting | GitHub Pages (HTTPS) |

Source code terpisah rapi per bagian (HTML, CSS, JavaScript) — tanpa build step, tanpa backend, tanpa database.

## ▶️ Cara Menjalankan

**Cara termudah:** buka demo live di atas.

**Jalankan lokal:**

```bash
git clone https://github.com/Lulualfinaa/flashcard-bahasa-jerman.git
cd flashcard-bahasa-jerman
```

Lalu buka `index.html` di browser. Untuk fitur rekam suara (Latihan VN), jalankan lewat server lokal supaya izin mikrofon aktif:

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

## 📁 Struktur Proyek

```
flashcard-bahasa-jerman/
├── index.html          # Struktur halaman (HTML)
├── css/
│   └── style.css       # Seluruh tampilan: dark navy, light cream, animasi CSS
├── js/
│   ├── theme.js        # Tema awal dari localStorage (anti-kedip)
│   ├── script.js       # Logika aplikasi: data 300 kartu, kuis, tulis,
│   │                   #   kuis artikel, simulasi Goethe, progres localStorage
│   └── animation.js    # Animasi GSAP + ScrollTrigger + Lenis smooth scroll
├── README.md           # Dokumen ini
└── assets/
    └── audio/          # 328 file MP3 pengucapan
        ├── kalimat-*.mp3   # Audio 84 kartu kalimat
        ├── kosakata-*.mp3  # Audio 180 kosakata
        ├── grammatik-*.mp3 # Audio 36 grammatik
        ├── hoeren-*.mp3    # Audio soal Hören simulasi
        └── sprechen-*.mp3  # Audio contoh Sprechen simulasi
```

## 👩‍💻 Tentang

Dibuat oleh **Lulu Alfina Zahra** — S1 Informatika Universitas Trisakti — sebagai media belajar Bahasa Jerman dari nol sekaligus proyek portofolio web.

- GitHub: [@Lulualfinaa](https://github.com/Lulualfinaa)
- LinkedIn: [linkedin.com/in/lulualfinazahra](https://www.linkedin.com/in/lulualfinazahra)

*Viel Erfolg beim Deutschlernen!* 💙
