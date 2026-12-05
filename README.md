# Kelab Budaya Korporat — Klinik Pergigian Bandar Mentakab (2027)

Pakej ini mengandungi kod penuh untuk sistem bayaran bulanan dan aliran tunai kelab:
- `Code.gs` — Backend Google Apps Script + pembina pangkalan data Google Sheets (66 staf gabungan PKPDTB & KP Bandar Mentakab).
- `index.html` — Antaramuka dashboard responsif (PC, Android, iOS).
- `app.js` — Logik profil pengguna, bayaran berbilang bulan, bayaran bagi pihak rakan lain, pautan WhatsApp Bendahari (+60 19-533 4020), graf Chart.js, dan panel Admin.
- `manifest.json` & `sw.js` — Konfigurasi Progressive Web App (PWA).
- `logo.png`, `logo-emblem.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png` — Logo dan ikon app (logo rasmi kelab 2027-2029; `logo.png` = logo penuh, `logo-emblem.png` = lambang sahaja).

## Langkah Ringkas
1. Cipta Google Sheet baharu, buka **Extensions > Apps Script**, tampal `Code.gs`, jalankan `setupDatabase()`, dan *Deploy* sebagai **Web app** (`Execute as: Me`, `Who has access: Anyone`).
2. Salin *Web app URL* dan gantikan `TAMPAL_URL_WEB_APP_GOOGLE_APPS_SCRIPT_DI_SINI` di baris pertama `app.js`.
3. Muat naik **semua fail** (termasuk gambar logo/ikon) ke Cloudflare Pages atau Netlify.

## Tukar Logo
Gantikan `logo.png` (skrin pemuatan), `logo-emblem.png` (sidebar) dan fail ikon (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png`) dengan nama fail yang sama. Naikkan `CACHE_NAME` dalam `sw.js` (cth `kbk-kpm-v6`) supaya peranti lama mengambil logo baharu.

## Bunyi & Getaran
Ikon gear di header membuka Tetapan (bunyi sentuhan, getaran, bunyi bayaran disahkan, kelantangan). Bunyi pengesahan: `pembayaran-disahkan.mp3`. App menyemak pelayan setiap 60 saat dan bila dibawa semula ke depan.

## Tetapan Bendahari (tab Tetapan & QR)
- **Paparan kepada ahli**: senarai tertunggak (nama, bulan, RM), baki kelab, aliran tunai, pecahan perbelanjaan. Bila dimatikan, data berkenaan tidak dihantar kepada ahli. Bendahari sentiasa nampak semua. Lalai: senarai tertunggak mati, yang lain hidup.
- **Peraturan**: bulan semasa dikira tertunggak selepas hari ke-N (1–28); tahun mula, aktif dan akhir.
- **Notis** di dashboard dan **templat mesej WhatsApp** (`{bendahari} {nama} {jawatan} {bulan} {jumlah} {tahun} {rujukan} {catatan}`).
- Tab **Tertunggak** (admin): senarai penuh + eksport CSV.
- Tetapan baharu disimpan dalam helaian `Tetapan_Admin` dan dicipta sendiri bila pertama kali disimpan. Tiada perubahan helaian diperlukan.

## Sandaran Mingguan Google Sheet
1. Buka Apps Script, pilih fungsi `setupWeeklyBackup`, tekan **Run** sekali dan beri kebenaran.
2. Salinan Sheet dibuat setiap Ahad sekitar 3 pagi ke folder Drive `Sandaran Kelab Budaya Korporat`. 12 salinan terbaru disimpan, yang lebih lama dibuang ke tong sampah Drive.
3. Selepas menampal `Code.gs` baharu, **Deploy > Manage deployments > Edit > New version** supaya perubahan berkuat kuasa.
