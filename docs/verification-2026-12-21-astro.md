# Verifikasi migrasi Astro (21 Des 2026, branch astro)

Kata HTML mentah (UA GPTBot): live Lovable `/` 23, `/edukasi` 23, `/embed` 23 -> baru `/` 161, `/edukasi` 860, `/embed` 43.
Kalkulator: 3 skenario (200:57; 5:2; 10:3 + waran 1:1) x 375/1280 px, teks halaman setelah Hitung identik dengan live (selisih hanya badge "Edit with" milik Lovable).
Konsol: 96 muat (16 x 3 halaman x 2 lebar), 0 error. `npm test` 78/78. Bug hidrasi yang ditemukan dan diperbaiki: `useOnlineStatus` (server Node merender banner offline) dan `<style>` di Footer (escape `>` dan `"`).

## Produksi (orkestrator, 21 Des 2026)

- Commit tambahan: `e57c874` (CI `test.yml` pindah ke npm + build Astro; `bun.lock`/`bun.lockb` basi dihapus; README), `e694eff` (Clarity dimuat 3 dtk setelah load atau saat sentuh/ketik; popup Telegram 1,2 -> 15 dtk). CI GitHub hijau.
- Pages project `ri-lotmetrik`; DNS `ri.lotmetrik.my.id` A 185.158.133.1 (Lovable) -> CNAME `ri-lotmetrik.pages.dev` proxied; custom domain `active`. Balik: kembalikan record A lama.
- Rute produksi: `/`, `/edukasi`, `/embed`, `/admin`, `/ri/BRIS` 200 (`/ri/*` noindex lewat `_redirects`), URL ngawur 404, `/sw.js` pembunuh, robots/llms/sitemap 200.
- Kalkulator Lovable vs pages.dev (Playwright Chrome 1280 & 1024 px, rasio 200:57, 5:2, 10:3; teks hasil setelah animasi angka selesai, jeda 5 dtk): 6/6 identik, 0 error. Uji 375 px tidak bisa mengisi input (keypad khusus, input readonly); 8 muat x 4 halaman pada 375 px: 0 error, 0 overflow.
- Kata HTML mentah (GPTBot): `/` 23 -> 161, `/edukasi` 23 -> 860, `/embed` 23 -> 43.
- Observatory (Singapura): sesudah migrasi `/` HP 62 (LCP 5,2 dtk; elemen LCP = teks popup Telegram yang muncul 1,2 dtk setelah hydrate; Clarity 0,7 dtk CPU) -> sesudah `e694eff` HP **80** (LCP 3,6 dtk, TBT 206 ms, CLS 0), desktop 94. `/edukasi` HP 76 -> **85**, desktop 96. Baseline Lovable tidak diukur.
- Sisa: hydrate island kalkulator penuh (client.js ±1 dtk CPU HP) menahan LCP; teks lama "Tebus atau Jual"/"rekomendasi tebus" di komponen edukasi belum diubah (perlu keputusan owner terkait aturan Lotmetrik tanpa sinyal).
