# Lotmetrik Right Issue: Kalkulator HMETD Saham IDX / Right Issue Calculator

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**ID:** Kalkulator gratis untuk pemegang saham yang menerima right issue (HMETD) di Bursa Efek Indonesia. Masukkan rasio, harga tebus, dan jumlah lot, lalu lihat biaya tebus, rata-rata baru, dan TERP. Tersedia dalam Bahasa Indonesia dan Inggris.

**EN:** A free calculator for shareholders of IDX-listed companies facing a rights issue (HMETD). Enter the ratio, exercise price and lots to get the redemption cost, new average price and TERP. The UI is bilingual (Indonesian/English).

**Coba langsung / Live demo: https://ri.lotmetrik.my.id**

## Yang bisa dilakukan / Features

- Hitung hak yang didapat, biaya tebus, harga rata-rata baru, dan TERP dari rasio, harga tebus, harga cum, dan jumlah lot.
- Mode tanpa kepemilikan: simulasi membeli HMETD dari pasar.
- Modul waran, simulator dilusi, analisis target harga (what-if), dan perbandingan skenario.
- Perencana anggaran lot (Budget Lot Planner) dengan riwayatnya.
- Bagikan hasil: tautan, simpan atau salin sebagai gambar, ekspor PDF, dan kode embed kalkulator mini (halaman `/embed`).
- Halaman edukasi (`/edukasi`) dan halaman per kode saham (`/ri/:ticker`).
- Bisa dipasang sebagai PWA, tema gelap, dua bahasa. Riwayat hitungan disimpan di penyimpanan lokal browser.

## Cara menjalankan di komputer sendiri / Run locally

Butuh [Bun](https://bun.sh) (skrip `predev` dan `prebuild` memakai `bunx tsx`). Tidak perlu backend atau file `.env`.

```sh
git clone https://github.com/alfindigital/right-issue.git
cd right-issue
bun install
bun run dev        # buka http://localhost:8080
bunx vitest run    # jalankan tes
bun run build      # hasil di dist/
```

Tumpukan teknologi: Vite, React 18, TypeScript, Tailwind CSS + shadcn/ui, Recharts, vite-plugin-pwa, Vitest.

## Catatan privasi / Privacy

Perhitungan berjalan di browser. Situs live memakai skrip statistik pengunjung Plausible dan Microsoft Clarity (lihat `index.html`), dan hosting Lovable menambahkan skrip statistiknya sendiri.

## Catatan / Disclaimer

Alat bantu hitung dan informasi, bukan saran investasi. / A calculation and information aid, not investment advice.

## Lisensi / License

[MIT](LICENSE)
