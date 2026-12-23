# Flashcard Bahasa Jerman A1

Web buat belajar Bahasa Jerman level A1 dari nol. Isinya flashcard, kuis, latihan menulis, kuis artikel der/die/das, dan simulasi ujian Goethe A1. Setiap kartu ada arti, cara baca, dan audio pengucapannya.

Demo: https://lulualfinaa.github.io/flashcard-bahasa-jerman/

Bisa dibuka di HP atau laptop, nggak perlu akun. Progres belajar kesimpan di browser masing-masing.

## Fitur

- 300 flashcard (84 kalimat, 180 kosakata, 36 grammatik) dalam 10 bab
- Tombol Dengarkan buat dengar pengucapan tiap kartu
- Latihan VN: rekam suara sendiri, putar ulang, bandingkan sama contohnya
- Kuis pilih arti dan mode Tulis buat latihan nulis jawaban
- Panduan dan kuis artikel der/die/das
- Simulasi Goethe A1: Hören, Lesen, Schreiben, Sprechen, lengkap sama timer dan penilaian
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
└── assets/audio/   # 328 file MP3 pengucapan
```

## Tentang

Dibuat oleh Lulu Alfina Zahra, S1 Informatika Universitas Trisakti, buat belajar Bahasa Jerman dari nol sekalian portofolio.

- GitHub: [@Lulualfinaa](https://github.com/Lulualfinaa)
- LinkedIn: [linkedin.com/in/lulualfinazahra](https://www.linkedin.com/in/lulualfinazahra)
