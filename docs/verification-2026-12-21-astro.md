# Verifikasi migrasi Astro (21 Des 2026, branch astro)

Kata HTML mentah (UA GPTBot): live Lovable `/` 23, `/edukasi` 23, `/embed` 23 -> baru `/` 161, `/edukasi` 860, `/embed` 43.
Kalkulator: 3 skenario (200:57; 5:2; 10:3 + waran 1:1) x 375/1280 px, teks halaman setelah Hitung identik dengan live (selisih hanya badge "Edit with" milik Lovable).
Konsol: 96 muat (16 x 3 halaman x 2 lebar), 0 error. `npm test` 78/78. Bug hidrasi yang ditemukan dan diperbaiki: `useOnlineStatus` (server Node merender banner offline) dan `<style>` di Footer (escape `>` dan `"`).
