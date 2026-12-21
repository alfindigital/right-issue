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
npm install
npm run dev        # buka http://localhost:4321
npm test           # jalankan tes (vitest)
npm run build      # hasil di dist/, lalu scripts/check-build.mjs memeriksa HTML mentah
```

Tumpukan teknologi: Astro 7 (output statis) + React 18 island, TypeScript, Tailwind CSS + shadcn/ui, Recharts, Vitest.

## Deploy (Cloudflare Pages)

Project Pages: `ri-lotmetrik` (domain `ri.lotmetrik.my.id`).

```sh
npm test && npm run build && npx wrangler pages deploy dist --project-name ri-lotmetrik --branch main
```

- `/`, `/edukasi`, `/embed` dirender statis (teks terbaca di HTML mentah); kalkulator tetap interaktif (React island).
- `/admin` dan `/ri/:ticker` hanya klien dan `noindex` (tidak ada data per ticker). `public/_redirects` mengarahkan `/ri/*` ke `/ri`.
- PWA offline dimatikan. `public/sw.js` adalah service worker pembunuh yang membersihkan worker/cache versi lama di browser pengguna. Manifest tetap ada.

## Catatan privasi / Privacy

Perhitungan berjalan di browser. Situs live memakai skrip statistik pengunjung Plausible dan Microsoft Clarity (lihat `src/layouts/Base.astro`).

## Catatan / Disclaimer

Alat bantu hitung dan informasi, bukan saran investasi. / A calculation and information aid, not investment advice.

## Lisensi / License

[MIT](LICENSE)
