# Flashcard Bahasa Jerman A1

Web buat belajar Bahasa Jerman level A1 dari nol. Isinya flashcard, kuis, latihan menulis, kuis artikel der/die/das, dan simulasi ujian Goethe A1. Setiap kartu ada arti, cara baca, dan audio pengucapannya.

Demo: https://lulualfinaa.github.io/flashcard-bahasa-jerman/

Bisa dibuka di HP atau laptop, nggak perlu akun. Progres belajar kesimpan di browser masing-masing.

## Fitur

- 324 flashcard (84 kalimat, 180 kosakata, 60 grammatik) dalam 10 bab
- 24 kartu grammatik terbaru ada latihan gaya Goethe A1: teks pendek + soal 3 pilihan yang langsung dinilai
- Tombol Dengarkan buat dengar pengucapan tiap kartu
- Latihan VN: rekam suara sendiri, putar ulang, bandingkan sama contohnya
- Kuis pilih arti dan mode Tulis buat latihan nulis jawaban
- Panduan dan kuis artikel der/die/das
- Simulasi Goethe A1 gaya Modellsatz Start Deutsch 1 (soal dibuat sendiri): Hören 6 dialog + 4 pengumuman Richtig/Falsch sekali putar + 5 pesan telepon, Lesen 5+5+5, Schreiben formulir 5 kolom hilang + pesan ±30 kata, Sprechen 2 tema tanya-jawab + permintaan & reaksi, lengkap sama timer dan penilaian
- Progres tersimpan (tanda sudah hafal, posisi terakhir, skor terbaik)
- Dark mode navy dan light mode cream, font Poppins
- Animasi pakai GSAP dan Lenis

## Teknologi

HTML, CSS, dan JavaScript biasa tanpa framework. Animasi pakai GSAP + ScrollTrigger dan Lenis. Progres disimpan pakai localStorage. Hosting di GitHub Pages.

## Cara jalanin lokal

```bash
git clone https://github.com/Lulualfinaa/flashcard-bahasa-jerman.git
cd flashcard-bahasa-jerman
python3 -m http.server 8000
```

Terus buka http://localhost:8000. Pakai server lokal biar fitur rekam suara bisa minta izin mikrofon.

## Struktur

```
flashcard-bahasa-jerman/
├── index.html
├── css/style.css
├── js/
│   ├── theme.js
│   ├── script.js
│   └── animation.js
└── assets/audio/   # 393 file MP3 pengucapan
```
