# Kelab Budaya Korporat — Klinik Pergigian Bandar Mentakab (2027)

Pakej ini mengandungi kod penuh untuk sistem bayaran bulanan dan aliran tunai kelab:
- `Code.gs` — Backend Google Apps Script + pembina pangkalan data Google Sheets (66 staf gabungan PKPDTB & KP Bandar Mentakab).
- `index.html` — Antaramuka dashboard responsif (PC, Android, iOS).
- `app.js` — Logik profil pengguna, bayaran berbilang bulan, bayaran bagi pihak rakan lain, pautan WhatsApp Bendahari (+60 19-533 4020), graf Chart.js, dan panel Admin.
- `logo.png` — Logo Kelab KPM (dipaparkan dalam bingkai squircle — sedikit petak, sedikit bulat).
- `manifest.json` & `sw.js` — Konfigurasi Progressive Web App (PWA).

## Apa Yang Baharu (Kemaskini Dis 2026)
- **Tema putih & biru rasmi** (`#004b9b`) di seluruh app — sidebar putih, kad putih, tiada lagi tema gelap/teal lama. Warna helaian Google Sheets dalam `Code.gs` turut diselaraskan.
- **Kumpulan gred disatukan:** Gred **1–4** sekali, **5–8** sekali, **9 ke atas** sekali (tidak lagi diasingkan satu-satu).
  - Gred dibaca daripada kod jawatan (cth: UG14, UG9, U7, W5, N2, N1, H1).
  - Jawatan tanpa nombor gred dipadankan mengikut skim: Pegawai Pergigian → 9+, Juruterapi/Juruteknologi Pergigian & Penolong Akauntan → 5–8, jawatan pembantu/pemandu → 1–4.
- **Aliran pilih nama baharu:** Pilih **kumpulan gred dahulu** (Langkah 1), senarai **nama di bawahnya** (Langkah 2) hanya aktif selepas gred dipilih — di skrin Log Masuk Ahli dan di mod "Bayar bagi pihak rakan lain".
- **Log masuk lebih rasmi:** Kepala biru rasmi Kementerian Kesihatan Malaysia + logo kelab, lencana "Sistem Rasmi Kelab", untuk Log Masuk Ahli dan Log Masuk Bendahari.
- **Dwi-bahasa BM/EN:** Toggle **BM | EN** di bar atas — menukar keseluruhan antara muka termasuk nama bulan.
- **Dark mode:** Butang ikon **bulan & bintang** di bar atas (bertukar ikon matahari apabila aktif). Pilihan bahasa & dark mode disimpan pada peranti.

## Kemaskini v3 (Ciri Baharu — Dis 2026)
- **#1 Tunggakan & Peringatan (tab Admin):** Senarai ahli aktif belum lunas bulan rujukan, dengan butang **WhatsApp Peringatan** siap mesej. Memerlukan nombor telefon ahli — isi melalui **Senarai Ahli > Edit** (lajur baharu `No_Telefon` dalam helaian Ahli; nombor hanya dihantar ke paparan Admin, bukan awam). Ahli berstatus "Menunggu Semakan" ditanda, tidak dihantar peringatan.
- **#2 Prestasi Mengikut Gred:** Panel Prestasi kini ada toggle **Mengikut Jawatan / Mengikut Gred** (band 1–4, 5–8, 9+).
- **#3 Laporan Suku Tahun (tab Admin):** Pilih Q1–Q4, jana laporan kewangan rasmi (baki awal suku, yuran disahkan, lain-lain masuk, perbelanjaan ikut kategori, baki akhir suku) dan **Cetak / PDF**.
- **#7 Pengumuman Kelab:** Papan pengumuman di dashboard; Admin terbit/padam melalui tab Pengumuman (helaian baharu `Pengumuman`).
- **#17 Jawatankuasa (AJK):** Kad AJK di dashboard dengan butang WhatsApp; Admin urus melalui tab AJK (helaian baharu `AJK`, dimulakan dengan Bendahari sahaja — tambah AJK lain di panel Admin).
- **#19 Peti Cadangan Tanpa Nama:** Ahli hantar cadangan tanpa nama direkodkan (helaian baharu `Cadangan`); Admin baca/padam melalui tab Cadangan Ahli.
- **#20 Hari Lahir Ahli:** Widget "Sambutan Hari Lahir Bulan Ini" di dashboard (papar hari & bulan sahaja). Tarikh lahir diisi melalui **Senarai Ahli > Edit** (lajur baharu `Tarikh_Lahir`).

**Penting untuk deployment sedia ada:** Selepas ganti `Code.gs`, jalankan `setupDatabase()` **sekali lagi** dalam Apps Script — ia selamat (tidak menggandakan data) dan akan cipta helaian/lajur baharu v3. Kemudian *Deploy > New deployment* untuk Web App.

## Langkah Ringkas
1. Cipta Google Sheet baharu, buka **Extensions > Apps Script**, tampal `Code.gs`, jalankan `setupDatabase()`, dan *Deploy* sebagai **Web app** (`Execute as: Me`, `Who has access: Anyone`).
2. Salin *Web app URL* dan gantikan `TAMPAL_URL_WEB_APP_GOOGLE_APPS_SCRIPT_DI_SINI` di baris pertama `app.js`.
3. Muat naik `index.html`, `app.js`, `logo.png`, `manifest.json`, dan `sw.js` ke Cloudflare Pages atau Netlify.

## Nota v3.1 (6 Dis 2026)
- Betulkan kontras dark mode: tajuk biru gelap (#0a2a52) dan nilai jenama (#004b9b) kini cerah atas latar gelap; kotak cerah #f4f7fb/#e8f1fa digelapkan supaya teks kekal boleh dibaca.
- Cache PWA dinaikkan ke kbk-kpm-v3-1.

## Nota v3.2 (6 Dis 2026)
- Log masuk & bayar bagi pihak rakan: senarai nama dipapar terus (gred kini penapis pilihan, bukan syarat). Placeholder ditukar kepada "Pilih nama anda".
- Grid Status Yuran: kotak bulan kini tunjuk nama bulan dan status sahaja, tanpa jumlah RM.
- Cache PWA dinaikkan ke kbk-kpm-v3-2.

## Nota v3.3 (6 Dis 2026)
- Panel Prestasi Kutipan (Mengikut Jawatan): label jawatan kini tanpa kod gred dan kumpulan sama digabung (cth Pegawai Pergigian UG9 + UG14 + YM menjadi satu baris "Pegawai Pergigian"). Paparan Mengikut Gred kekal seperti biasa.
- Cache PWA dinaikkan ke kbk-kpm-v3-3.

## Nota v3.4 (6 Dis 2026)
- Log masuk kembali ke pilih gred dahulu: senarai nama disembunyikan sehingga kumpulan gred dipilih (atau "tunjukkan semua gred"), kemudian nama dalam gred itu dipapar.
- Label jawatan pada Hari Lahir dan Prestasi (Mengikut Jawatan) kini tanpa gred, tanpa "Daerah"/"YM" — cth "Pegawai Pergigian Daerah UG14" menjadi "Pegawai Pergigian".
- Cache PWA dinaikkan ke kbk-kpm-v3-4.

## Kemas Kini v4 (6 Disember 2026)
- Dashboard dibahagi kepada 5 tab: Ringkasan / Kalendar / Bayaran Saya / Prestasi / Kelab.
- Log masuk ahli dengan PIN peribadi: daftar kali pertama (pilih nama → cipta PIN), log masuk seterusnya guna PIN. PIN disimpan sebagai hash SHA-256 (lajur PIN_Ahli). Bendahari boleh reset PIN ahli di panel Admin (tab Senarai Ahli).
- Butang Admin hanya muncul untuk profil Bendahari (Dr. Amirah). Tiada lagi "Tukar Profil" — gunakan Log Keluar.
- Kalendar 2027: cuti umum Pahang (BKPP), cuti sekolah KPM Kumpulan B termasuk cuti tambahan perayaan, dan hari jadi ahli — dibezakan mengikut warna; tekan tarikh untuk perincian.
- Carta organisasi AJK 2027–2029 (carta-ajk.jpg) dipaparkan dalam tab Kelab; senarai AJK diisi automatik oleh setupDatabase().
- Ucapan "Selamat Datang" menggunakan nama panggilan (nama kedua).
- Cadangan pasang aplikasi (PWA) muncul selepas log masuk; hilang selepas dipasang/ditutup.
- Titik notifikasi pada tab Kelab untuk pengumuman baharu.
- LANGKAH DEPLOY v4: (1) Gantikan Code.gs, jalankan setupDatabase() sekali, deploy semula Web App (versi baharu). (2) Upload semua fail frontend termasuk carta-ajk.jpg.

## Kemas Kini v4.1 (6 Disember 2026)
- Panel Admin > tab Tunggakan & Peringatan: butang "✓ Bayar Manual" pada setiap ahli yang belum bayar — Bendahari tanda ahli yang sudah bayar tunai di luar sistem. Rekod dicipta terus berstatus Disahkan (ID transaksi TX-MANUAL-..., catatan "Bayaran manual di luar sistem") dan ditulis dalam Log Audit. Jika bulan itu sudah Disahkan atau sedang Menunggu Semakan, sistem menolak dan memaklumkan Bendahari.

## Kemas Kini v4.2 (6 Disember 2026)
- Nama panggilan "Selamat Datang": 16 pembetulan khas oleh Noah dimasukkan sebagai PANGGILAN_OVERRIDE dalam app.js (ikut ID staf) — Matron Akma, Dr Nora, Dr Nazihah, Dr Noraisyah, Dr Syarifah, Dr Zawin, Dr Flora, Dr Meerashyn, Dr Yue Yong, Sister Suhanida, Zailatul, Farah, Liss, Husna, Hisyam, Airul.
- Ejaan nama STF014 dalam seed setupDatabase dibetulkan: "Dr Numazihah" → "Dr Nur Nazihah binti Mohd Shukor" (rekod sedia ada dalam Sheet perlu dibetulkan melalui Admin > Senarai Ahli > Edit).

## Kemas Kini v4.3 (6 Disember 2026)
- Susunan AJK dibetulkan ikut carta: 1 Penaung, 2 Pengerusi, 3 Naib Pengerusi, 4 Bendahari, 5 Setiausaha Agung, 6 AJK Makanan, 7 Ketua Biro Sukan & Aktiviti Luar, 8 AJK Biro Hadiah, 9 AJK Persiapan Tempat. setupDatabase() kini menyelaraskan Turutan rekod sedia ada; senarai AJK dalam app juga disusun ikut Turutan.
- Ejaan "Dr Noraisyah binti Kamarulzaman" (sebelum ini "Noraisyiah") dibetulkan dalam seed dan pada rekod sedia ada (staf STF015 & AJK Naib Pengerusi) apabila setupDatabase() dijalankan semula.
- Kalendar: Hari Gaji 2027 (jadual emolumen SPANM Bil. 5/2026) ditanda hijau dengan label "RM" dan disenaraikan dalam perincian tarikh; keutamaan warna Hari Gaji mengatasi Cuti Sekolah apabila bertembung (cth. 20 Dis).
- Sel kalendar kini berborder lebih jelas (border-2) dengan warna mengikut jenis cuti.

## Kemas Kini v4.4 (6 Disember 2026)
- Paparan lebih berwarna: kad statistik kini berlatar warna lembut (biru muda, sky, rose, indigo) dengan border tebal berwarna, header bergradasi biru muda, latar halaman bergradasi.
- Border diperbanyak & ditebalkan di seluruh app: kad utama border-2 biru (#9db9dd), kotak bulan Status Yuran border-2, baris senarai admin border-2, modal log masuk border biru, bar navigasi bawah border atas tebal.
- Kalendar versi PC: tulisan lebih besar dan tebal (md:text-base, font-bold), tajuk bulan lebih besar, nombor hujung minggu (Sabtu & Ahad) berwarna merah.
- Tiada perubahan Code.gs dalam v4.4 (sama seperti v4.3).

## Kemas Kini v4.5 (6 Disember 2026)
- Lebih berwarna: bar sisi (PC & jalur jenama mudah alih) kini bergradasi biru gelap dengan tulisan putih/biru muda; tab aktif kekal biru terang.
- Kepala jadual (thead) kini biru penuh dengan tulisan putih.
- Carta donut: palet dikembangkan kepada 10 warna. Bar Prestasi kini bergradasi biru → biru langit dan lebih tebal.
- Kalendar: kepala hari Sabtu & Ahad berwarna merah; butang bulan sebelum/berikut kini biru penuh.
- Tiada perubahan Code.gs dalam v4.5 (sama seperti v4.3).

## Kemas Kini v4.6 (6 Disember 2026)
- Betulkan dark mode: kad "Sistem Yuran & Aliran Tunai Kelab" kini berlatar gradasi biru gelap dalam mod gelap (sebelum ini teks tajuk tidak kelihatan pada latar cerah).
- Tab bawah (mudah alih): tab dipilih kini berbentuk pil biru penuh berborder dengan tulisan putih; bar bawah ikut tema gelap dalam dark mode.
- PWA boleh dipasang semula: manifest.json kini merujuk ikon sebenar icon-192.png, icon-512.png dan icon-maskable-512.png (sebelum ini hanya logo.png 680x676 — punca Chrome kata "cannot be installed" dan tunjuk ikon generik). Pautan favicon & apple-touch-icon ditambah.
- Tiada perubahan Code.gs dalam v4.6 (sama seperti v4.3).

## Kemas Kini v4.7 (6 Disember 2026)
- Nama app dipasang ditukar kepada "KBK" (manifest name & short_name).
- Ikon baharu (logo putih berborder biru/emas, semua teks di dalam: KELAB BUDAYA KORPORAT, KP BANDAR MENTAKAB, PKPD TEMERLOH BERA) sebagai icon.svg + icon-maskable.svg — diluluskan Noah sebelum push. Fail PNG ikon dikekalkan sebagai sandaran dalam manifest.
- Tiada perubahan Code.gs dalam v4.7 (sama seperti v4.3).
