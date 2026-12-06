const GAS_API_URL = 'https://script.google.com/macros/s/AKfycbxEZTSUerKumklcZDsPvLeZC1tBGc1qzPVVoA88CpbAP_ucY8TL4nvnvcLBIBY5AVPItQ/exec';

const MONTHS_MY = [
  'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
  'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'
];

const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const I18N = {
  ms: {
    network_banner: 'Tiada sambungan internet atau pelayan perlahan. Semak sambungan sebelum menghantar rekod.',
    ministry: 'Kementerian Kesihatan Malaysia', clinic_line: 'Klinik Pergigian Bandar Mentakab, Pahang',
    clinic_name: 'Klinik Pergigian Bandar Mentakab', brand_title: 'Kelab Budaya Korporat Klinik Pergigian Bandar Mentakab dan PKPD Temerloh Bera',
    nav_dashboard: 'Dashboard Utama', nav_payment: 'Akaun & Bayaran Saya', nav_performance: 'Prestasi Mengikut Jawatan',
    nav_admin: 'Log Masuk Bendahari / Admin', year_record: 'Tahun Rekod:', treasurer: 'Bendahari',
    sys_title: 'Sistem Yuran & Aliran Tunai Kelab', sys_sub: 'Paparan ringkasan telus untuk semua ahli & pengesahan bayaran bulanan',
    change_profile: 'Tukar Profil', welcome_guest: 'Selamat Datang, Tetamu', welcome_prefix: 'Selamat Datang', set_profile: 'Sila tetapkan profil anda',
    kpi_balance: 'Baki Semasa Kelab', opening_balance: 'Baki permulaan', kpi_in: 'Jumlah Kutipan Masuk', kpi_in_sub: 'Yuran disahkan & lain-lain',
    kpi_out: 'Jumlah Perbelanjaan Keluar', kpi_out_sub: 'Jamuan, pertandingan & aktiviti', kpi_compliance: 'Pematuhan Bulan Semasa',
    compliance_sub: 'staf aktif lunas', projection: 'Unjuran Akhir Tahun',
    chart_cashflow: 'Aliran Tunai Bulanan (Masuk vs Keluar)', chart_expense: 'Pecahan Perbelanjaan Keluar', chart_expense_sub: 'Ringkasan kategori sahaja',
    chart_in: 'Masuk (RM)', chart_out: 'Keluar (RM)', chart_no_expense: 'Tiada Perbelanjaan',
    fee_title: 'Status Yuran & Rekod Bayaran', fee_sub_default: 'Pilih kotak bulan di bawah untuk menanda bayaran',
    personal_account: 'Akaun peribadi', paying_for: 'Membayar untuk',
    pay_other_label: 'Bayar bagi pihak rakan lain', other_mode_title: 'Mod Bayaran Bagi Pihak Rakan Sejawat',
    step1_grade: 'Langkah 1 — Pilih Kumpulan Gred', step2_name: 'Langkah 2 — Pilih Nama Anda', step2_name_other: 'Langkah 2 — Pilih Nama',
    search_name_ph: 'Cari nama rakan...', search_your_name_ph: 'Taip nama anda...',
    grade_label: 'Gred', grade_9plus: 'Gred 9 ke atas', grade_all: 'atau tunjukkan semua gred', grade_all_option: 'Semua Kumpulan Gred',
    grade_prompt: 'Pilih kumpulan gred dahulu', grade_prompt_name: '— Pilih nama anda —', grade_first_ph: '— Pilih gred dahulu —',
    tab_calendar: 'Kalendar', tab_club: 'Kelab', logout_btn: 'Log Keluar', step3_pin: 'Langkah 3 — PIN Anda',
    tab_event: 'Dashboard', event_title: 'Perancangan Event Akan Datang', event_sub: 'Semua ahli boleh melihat perancangan event kelab di sini.',
    event_add_title: 'Tambah Event', event_tajuk_ph: 'Tajuk event (cth: Bowling Santai Kelab)', event_masa_ph: 'Masa (cth: 9:00 pagi)',
    event_tempat_ph: 'Tempat (cth: Pusat Bowling Temerloh)', event_catatan_ph: 'Catatan (pilihan)', event_add_btn: '+ Tambah Event',
    event_upcoming: 'Akan Datang', event_past: 'Telah Berlalu', event_none: 'Tiada event dirancang buat masa ini.', event_by: 'Oleh',
    event_delete: 'Padam', event_added: 'Event telah ditambah.', event_deleted: 'Event telah dipadam.', event_fill: 'Sila isi tajuk dan tarikh event.',
    event_confirm_delete: 'Padam event ini?', nota_notice: 'Ringkasan ini hanya boleh dilihat oleh Bendahari dan Pengerusi',
    dash_next_event: 'Event Terdekat', dash_days_left: 'hari lagi', dash_today: 'HARI INI', dash_tomorrow: 'ESOK',
    dash_ann_title: 'Pengumuman Terkini', dash_birthday_title: 'Hari Lahir Bulan Ini',
    gallery_title: 'Galeri Aktiviti Kelab', gallery_sub: 'Foto aktiviti dan program kelab dalam album Google Photos.', gallery_btn: 'Lihat Album Foto',
    tip_title: 'Petua Pergigian Hari Ini',
    member_pin_ph: 'Masukkan PIN (4–6 digit)', member_pin2_ph: 'Sahkan PIN baharu',
    pin_hint_login: 'Masukkan PIN anda untuk log masuk.', pin_hint_register: 'Kali pertama: cipta PIN anda sendiri (4–6 digit nombor). Ingat PIN ini untuk log masuk akan datang.',
    pin_err_short: 'PIN mesti 4 hingga 6 digit nombor.', pin_err_mismatch: 'PIN dan pengesahan PIN tidak sama.', pin_err_empty: 'Sila masukkan PIN anda.',
    cal_title: 'Kalendar 2027', cal_umum: 'Cuti Umum', cal_sekolah: 'Cuti Sekolah', cal_kedua: 'Kedua-dua', cal_jadi: 'Hari Jadi', cal_gaji: 'Hari Gaji', cal_no_event: 'Tiada cuti atau hari jadi pada tarikh ini.',
    cal_note: 'Cuti umum: jadual rasmi BKPP bagi Pahang 2027. Cuti sekolah: Kalendar Akademik KPM 2027, Kumpulan B (termasuk cuti tambahan perayaan). Hari gaji: jadual pembayaran emolumen SPANM Bil. 5/2026. Tarikh hari kelepasan Islam tertakluk kepada penglihatan anak bulan.',
    install_title: 'Pasang Aplikasi Kelab KPM', install_sub: 'Akses lebih pantas dari skrin utama telefon anda.', install_btn: 'Install',
    install_ios: 'Untuk iPhone: tekan butang Kongsi (Share) dalam Safari, kemudian pilih "Add to Home Screen".',
    ajk_chart_title: 'Carta Organisasi 2027–2029', pin_status: 'PIN', pin_set: 'Ada', pin_unset: 'Tiada', reset_pin: 'Reset PIN',
    reset_pin_confirm: 'Reset PIN ahli ini? Mereka perlu cipta PIN baharu semasa log masuk seterusnya.',
    legend_paid: 'Disahkan', legend_pending: 'Menunggu Semakan', legend_overdue: 'Tertunggak', legend_exempt: 'Belum Tiba / Dikecualikan',
    status_paid: 'Disahkan', status_pending: 'Menunggu Semakan', status_overdue: 'Tertunggak', status_unpaid: 'Belum Bayar',
    status_exempt: 'Dikecualikan', status_inactive: 'Tidak Aktif', selected_to_pay: 'Dipilih untuk bayar',
    pending_review_title: 'Rekod Menunggu Semakan Bendahari:', months_selected: 'Bulan Dipilih', total_payment: 'Jumlah Bayaran',
    show_qr: 'Papar Kod QR', submit_payment: 'Rekod & Hantar WhatsApp', saving: 'Menyimpan...',
    qr_title: 'Hantar Bukti Resit ke Bendahari', qr_empty: 'Imej QR belum dimuat naik oleh Bendahari',
    whatsapp_btn: 'Buka WhatsApp Bendahari', copy_btn: 'Salin Teks Mesej', download_qr: 'Muat Turun QR', copied: 'Teks mesej WhatsApp telah disalin.',
    fullscreen_qr: 'Skrin Penuh', qr_scan_pay: 'Imbas untuk bayar yuran kelab', close_btn: 'Tutup',
    perf_title: 'Prestasi Kutipan Mengikut Jawatan', perf_sub: 'Peratusan lunas sehingga bulan rujukan semasa (gabungan semua staf aktif)',
    perf_note: '* Rekod individu tidak dipaparkan secara umum bagi menjaga privasi ahli.',
    admin_badge: 'Mod Bendahari / Pentadbir', admin_title: 'Pengurusan Kewangan & Pengesahan',
    export_csv: 'Eksport CSV', print_pdf: 'Cetak PDF', admin_logout: 'Keluar Admin',
    tab_review: 'Semakan Bayaran', tab_flow: 'Duit Keluar & Masuk', tab_members: 'Senarai Ahli (66)', tab_settings: 'Tetapan & QR',
    admin_search_payment_ph: 'Cari nama pembayar atau bulan...', admin_search_staff_ph: 'Cari nama atau jawatan...',
    th_name: 'Nama Penerima', th_name2: 'Nama', th_month: 'Bulan', th_amount: 'Jumlah', th_paidby: 'Dibayar Oleh',
    th_status: 'Status', th_action: 'Tindakan', th_date: 'Tarikh', th_type: 'Jenis', th_category: 'Kategori',
    th_item: 'Perkara', th_delete: 'Padam', th_position: 'Jawatan', th_rate: 'Kadar', th_edit: 'Ubah',
    flow_item_ph: 'Perkara (cth: Jamuan Raya)', add_member: '+ Tambah Ahli Baharu', save_btn: 'Simpan',
    set_opening: 'Baki Permulaan Kelab (RM)', set_pin: 'Tukar PIN Admin (Kosongkan jika kekal)', set_pin_ph: 'Minimum 4 aksara',
    set_qr: 'Muat Naik / Tukar Imej Kod QR Kelab', save_settings: 'Simpan Tetapan',
    nav_summary: 'Ringkasan', nav_my_payment: 'Bayaran Saya', nav_perf_short: 'Prestasi',
    login_title: 'Log Masuk Ahli', official_system: 'Sistem Rasmi Kelab',
    login_sub: 'Pilih kumpulan gred anda, kemudian pilih nama dan masukkan PIN. Pilihan disimpan pada peranti ini sahaja.',
    cancel: 'Batal', enter_btn: 'Masuk', pin_title: 'Log Masuk Bendahari',
    pin_sub: 'Masukkan PIN Admin untuk mengesahkan bayaran & mengurus aliran tunai.', pin_ph: 'Masukkan PIN',
    field_fullname: 'Nama Penuh', field_exempt: 'Bulan Dikecualikan (cth: 6,7)',
    choose_profile_first: 'Sila tetapkan profil anda terlebih dahulu.', choose_name_alert: 'Sila pilih nama anda.',
    none: 'Tiada', cancel_btn: 'Batal', cancel_confirm: 'Batalkan rekod bayaran yang masih menunggu semakan ini?',
    server_error: 'Gagal berhubung dengan pelayan. Sila cuba lagi.',
    ann_title: 'Pengumuman Kelab', birthday_title: 'Sambutan Hari Lahir Bulan Ini', ajk_title: 'Jawatankuasa Kelab (AJK)',
    ajk_empty: 'Senarai AJK belum diisi oleh Admin.', sugg_title: 'Peti Cadangan',
    sugg_note: 'Cadangan dihantar tanpa nama. Nama anda tidak direkodkan.', sugg_ph: 'Tulis cadangan anda di sini...',
    sugg_send: 'Hantar Cadangan', sugg_admin_note: 'Cadangan diterima tanpa nama penghantar.',
    perf_by_position: 'Mengikut Jawatan', perf_by_grade: 'Mengikut Gred', grade_band: 'Kumpulan Gred',
    tab_arrears: 'Tunggakan & Peringatan', tab_report: 'Laporan Suku Tahun', tab_ann: 'Pengumuman', tab_ajk: 'AJK', tab_sugg: 'Cadangan Ahli',
    arrears_intro: 'Senarai ahli aktif yang belum disahkan bayaran bagi bulan rujukan',
    arrears_note: 'Klik WhatsApp untuk hantar peringatan mesra (nombor telefon diisi melalui tab Senarai Ahli > Edit). Jika ahli sudah bayar tunai di luar sistem, klik "Bayar Manual" untuk tanda lunas.',
    arrears_none: 'Tiada tunggakan. Semua ahli aktif telah lunas bagi bulan ini.', no_phone: 'Tiada nombor telefon', remind_btn: 'WhatsApp Peringatan',
    mark_paid_btn: '✓ Bayar Manual', mark_paid_confirm: 'Tanda {nama} sebagai sudah bayar tunai di luar sistem untuk {bulan} {tahun} (RM{kadar})?',
    report_quarter: 'Suku Tahun', report_generate: 'Jana Laporan', report_print: 'Cetak / PDF',
    ann_title_ph: 'Tajuk pengumuman', ann_body_ph: 'Kandungan pengumuman...', ann_publish: 'Terbitkan Pengumuman',
    field_phone: 'No. Telefon / WhatsApp', field_phone_ph: 'No. WhatsApp (6012...)', field_dob: 'Tarikh Lahir',
    delete_btn: 'Padam', edit_btn: 'Edit'
  },
  en: {
    network_banner: 'No internet connection or the server is slow. Check your connection before submitting records.',
    ministry: 'Ministry of Health Malaysia', clinic_line: 'Bandar Mentakab Dental Clinic, Pahang',
    clinic_name: 'Bandar Mentakab Dental Clinic', brand_title: 'Corporate Culture Club, Klinik Pergigian Bandar Mentakab & PKPD Temerloh Bera',
    nav_dashboard: 'Main Dashboard', nav_payment: 'My Account & Payments', nav_performance: 'Performance by Position',
    nav_admin: 'Treasurer / Admin Login', year_record: 'Record Year:', treasurer: 'Treasurer',
    sys_title: 'Club Fees & Cash Flow System', sys_sub: 'Transparent summary for all members & monthly payment confirmation',
    change_profile: 'Change Profile', welcome_guest: 'Welcome, Guest', welcome_prefix: 'Welcome', set_profile: 'Please set your profile',
    kpi_balance: 'Current Club Balance', opening_balance: 'Opening balance', kpi_in: 'Total Collections In', kpi_in_sub: 'Confirmed fees & others',
    kpi_out: 'Total Expenses Out', kpi_out_sub: 'Banquets, competitions & activities', kpi_compliance: 'Current Month Compliance',
    compliance_sub: 'active staff settled', projection: 'Year-End Projection',
    chart_cashflow: 'Monthly Cash Flow (In vs Out)', chart_expense: 'Expense Breakdown', chart_expense_sub: 'Category summary only',
    chart_in: 'In (RM)', chart_out: 'Out (RM)', chart_no_expense: 'No Expenses',
    fee_title: 'Fee Status & Payment Records', fee_sub_default: 'Select a month box below to mark a payment',
    personal_account: 'Personal account', paying_for: 'Paying for',
    pay_other_label: 'Pay on behalf of a colleague', other_mode_title: 'Paying on Behalf of a Colleague',
    step1_grade: 'Step 1 — Select Grade Group', step2_name: 'Step 2 — Select Your Name', step2_name_other: 'Step 2 — Select Name',
    search_name_ph: 'Search colleague name...', search_your_name_ph: 'Type your name...',
    grade_label: 'Grade', grade_9plus: 'Grade 9 & above', grade_all: 'or show all grades', grade_all_option: 'All Grade Groups',
    grade_prompt: 'Select a grade group first', grade_prompt_name: '— Select your name —', grade_first_ph: '— Select grade first —',
    tab_calendar: 'Calendar', tab_club: 'Club', logout_btn: 'Log Out', step3_pin: 'Step 3 — Your PIN',
    tab_event: 'Dashboard', event_title: 'Upcoming Event Planning', event_sub: 'All members can view the club event planning here.',
    event_add_title: 'Add Event', event_tajuk_ph: 'Event title (e.g. Club Bowling Day)', event_masa_ph: 'Time (e.g. 9:00 AM)',
    event_tempat_ph: 'Venue (e.g. Temerloh Bowling Centre)', event_catatan_ph: 'Notes (optional)', event_add_btn: '+ Add Event',
    event_upcoming: 'Upcoming', event_past: 'Past', event_none: 'No events planned at the moment.', event_by: 'By',
    event_delete: 'Delete', event_added: 'Event added.', event_deleted: 'Event deleted.', event_fill: 'Please fill in the event title and date.',
    event_confirm_delete: 'Delete this event?', nota_notice: 'This summary can only be viewed by the Treasurer and the Chairperson',
    dash_next_event: 'Next Event', dash_days_left: 'days to go', dash_today: 'TODAY', dash_tomorrow: 'TOMORROW',
    dash_ann_title: 'Latest Announcements', dash_birthday_title: 'Birthdays This Month',
    gallery_title: 'Club Activity Gallery', gallery_sub: 'Club activity and programme photos in a Google Photos album.', gallery_btn: 'View Photo Album',
    tip_title: "Today's Dental Tip",
    member_pin_ph: 'Enter PIN (4–6 digits)', member_pin2_ph: 'Confirm new PIN',
    pin_hint_login: 'Enter your PIN to log in.', pin_hint_register: 'First time: create your own PIN (4–6 digits). Remember it for future logins.',
    pin_err_short: 'PIN must be 4 to 6 digits.', pin_err_mismatch: 'PIN and confirmation do not match.', pin_err_empty: 'Please enter your PIN.',
    cal_title: 'Calendar 2027', cal_umum: 'Public Holiday', cal_sekolah: 'School Holiday', cal_kedua: 'Both', cal_jadi: 'Birthday', cal_gaji: 'Payday', cal_no_event: 'No holiday or birthday on this date.',
    cal_note: 'Public holidays: official BKPP schedule for Pahang 2027. School holidays: KPM Academic Calendar 2027, Group B (including additional festive breaks). Payday: SPANM emolument payment schedule No. 5/2026. Islamic holiday dates are subject to moon sighting.',
    install_title: 'Install the Kelab KPM App', install_sub: 'Faster access from your phone home screen.', install_btn: 'Install',
    install_ios: 'On iPhone: tap the Share button in Safari, then choose "Add to Home Screen".',
    ajk_chart_title: 'Organisation Chart 2027–2029', pin_status: 'PIN', pin_set: 'Set', pin_unset: 'None', reset_pin: 'Reset PIN',
    reset_pin_confirm: 'Reset this member\'s PIN? They will create a new PIN at their next login.',
    legend_paid: 'Confirmed', legend_pending: 'Pending Review', legend_overdue: 'Overdue', legend_exempt: 'Not Due / Exempted',
    status_paid: 'Confirmed', status_pending: 'Pending Review', status_overdue: 'Overdue', status_unpaid: 'Unpaid',
    status_exempt: 'Exempted', status_inactive: 'Inactive', selected_to_pay: 'Selected for payment',
    pending_review_title: 'Records Pending Treasurer Review:', months_selected: 'Selected Months', total_payment: 'Total Payment',
    show_qr: 'Show QR Code', submit_payment: 'Record & Send WhatsApp', saving: 'Saving...',
    qr_title: 'Send Receipt Proof to the Treasurer', qr_empty: 'QR image has not been uploaded by the Treasurer yet',
    whatsapp_btn: 'Open Treasurer WhatsApp', copy_btn: 'Copy Message Text', download_qr: 'Download QR', copied: 'WhatsApp message text copied.',
    fullscreen_qr: 'Full Screen', qr_scan_pay: 'Scan to pay club fees', close_btn: 'Close',
    perf_title: 'Collection Performance by Position', perf_sub: 'Percentage settled up to the current reference month (all active staff combined)',
    perf_note: '* Individual records are not displayed publicly to protect member privacy.',
    admin_badge: 'Treasurer / Admin Mode', admin_title: 'Financial Management & Confirmation',
    export_csv: 'Export CSV', print_pdf: 'Print PDF', admin_logout: 'Admin Logout',
    tab_review: 'Payment Review', tab_flow: 'Cash In & Out', tab_members: 'Member List (66)', tab_settings: 'Settings & QR',
    admin_search_payment_ph: 'Search payer name or month...', admin_search_staff_ph: 'Search name or position...',
    th_name: 'Recipient Name', th_name2: 'Name', th_month: 'Month', th_amount: 'Amount', th_paidby: 'Paid By',
    th_status: 'Status', th_action: 'Action', th_date: 'Date', th_type: 'Type', th_category: 'Category',
    th_item: 'Item', th_delete: 'Delete', th_position: 'Position', th_rate: 'Rate', th_edit: 'Edit',
    flow_item_ph: 'Item (e.g. Raya Banquet)', add_member: '+ Add New Member', save_btn: 'Save',
    set_opening: 'Club Opening Balance (RM)', set_pin: 'Change Admin PIN (Leave blank to keep)', set_pin_ph: 'Minimum 4 characters',
    set_qr: 'Upload / Change Club QR Code Image', save_settings: 'Save Settings',
    nav_summary: 'Summary', nav_my_payment: 'My Payments', nav_perf_short: 'Performance',
    login_title: 'Member Login', official_system: 'Official Club System',
    login_sub: 'Select your grade group, then select your name and enter your PIN. Your choice is stored on this device only.',
    cancel: 'Cancel', enter_btn: 'Login', pin_title: 'Treasurer Login',
    pin_sub: 'Enter the Admin PIN to confirm payments & manage cash flow.', pin_ph: 'Enter PIN',
    field_fullname: 'Full Name', field_exempt: 'Exempted Months (e.g. 6,7)',
    choose_profile_first: 'Please set your profile first.', choose_name_alert: 'Please select your name.',
    none: 'None', cancel_btn: 'Cancel', cancel_confirm: 'Cancel this payment record that is still pending review?',
    server_error: 'Failed to contact the server. Please try again.',
    ann_title: 'Club Announcements', birthday_title: 'Birthday Celebrations This Month', ajk_title: 'Club Committee (AJK)',
    ajk_empty: 'The committee list has not been filled in by Admin yet.', sugg_title: 'Suggestion Box',
    sugg_note: 'Suggestions are sent anonymously. Your name is not recorded.', sugg_ph: 'Write your suggestion here...',
    sugg_send: 'Send Suggestion', sugg_admin_note: 'Suggestions are received without the sender name.',
    perf_by_position: 'By Position', perf_by_grade: 'By Grade', grade_band: 'Grade Group',
    tab_arrears: 'Arrears & Reminders', tab_report: 'Quarterly Report', tab_ann: 'Announcements', tab_ajk: 'Committee', tab_sugg: 'Member Suggestions',
    arrears_intro: 'List of active members whose payment has not been confirmed for the reference month',
    arrears_note: 'Click WhatsApp to send a friendly reminder (phone numbers are filled in via Member List tab > Edit). If the member already paid in cash outside the system, click "Paid (Manual)" to mark them settled.',
    arrears_none: 'No arrears. All active members have settled for this month.', no_phone: 'No phone number', remind_btn: 'WhatsApp Reminder',
    mark_paid_btn: '✓ Paid (Manual)', mark_paid_confirm: 'Mark {nama} as paid in cash (outside the system) for {bulan} {tahun} (RM{kadar})?',
    report_quarter: 'Quarter', report_generate: 'Generate Report', report_print: 'Print / PDF',
    ann_title_ph: 'Announcement title', ann_body_ph: 'Announcement content...', ann_publish: 'Publish Announcement',
    field_phone: 'Phone / WhatsApp No.', field_phone_ph: 'WhatsApp No. (6012...)', field_dob: 'Date of Birth',
    delete_btn: 'Delete', edit_btn: 'Edit'
  }
};

function monthNames() { return state.lang === 'en' ? MONTHS_EN : MONTHS_MY; }
function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ms[key] || key; }

/* Kumpulan gred: 1-4 sekali, 5-8 sekali, 9 ke atas sekali.
   Gred dibaca daripada kod jawatan (cth UG14, U7, W5, N2, H1).
   Jawatan tanpa nombor gred dipadankan mengikut skim jawatan. */
// Paparan jawatan tanpa kod gred (cth "Pegawai Pergigian UG9" -> "Pegawai Pergigian")
function jawatanTanpaGred(j) {
  const cleaned = String(j || '')
    .replace(/\b(UG|UD|U|W|N|H|DG|NP|JA|J)\d{1,2}\b/g, '')
    .replace(/\bYM\b/g, '')
    .replace(/\bDaerah\b/g, '')
    .replace(/\(\s*TBK[^)]*\)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/[\s\-–]+$/, '')
    .trim();
  return cleaned || String(j || '');
}

/* ===== v4: Nama panggilan (nama tengah / nama kedua) ===== */
/* Pembetulan khas oleh Noah (6 Dis 2026) — mengatasi kiraan automatik */
const PANGGILAN_OVERRIDE = {
  'STF004': 'Matron Akma',
  'STF013': 'Dr Nora',
  'STF014': 'Dr Nazihah',
  'STF015': 'Dr Noraisyah',
  'STF016': 'Dr Syarifah',
  'STF020': 'Dr Zawin',
  'STF021': 'Dr Flora',
  'STF022': 'Dr Meerashyn',
  'STF024': 'Dr Yue Yong',
  'STF026': 'Sister Suhanida',
  'STF031': 'Zailatul',
  'STF035': 'Farah',
  'STF043': 'Liss',
  'STF046': 'Husna',
  'STF062': 'Hisyam',
  'STF064': 'Airul'
};
function namaPanggilan(staffObj) {
  if (staffObj && staffObj.id && PANGGILAN_OVERRIDE[staffObj.id]) return PANGGILAN_OVERRIDE[staffObj.id];
  const nama = staffObj && staffObj.nama ? staffObj.nama : staffObj;
  let n = String(nama || '').trim();
  let title = '';
  if (/^Dr\.?\s/i.test(n)) { title = 'Dr '; n = n.replace(/^Dr\.?\s/i, ''); }
  const clean = [];
  for (const w of n.split(/\s+/)) {
    if (/^(bin|binti|bt|bte|a\/p|a\/l)$/i.test(w)) break;
    if (w) clean.push(w);
  }
  const pick = clean.length >= 2 ? clean[1] : (clean[0] || '');
  return (title + pick).trim();
}

/* ===== v4: Tab dashboard ===== */
function switchTab(name) {
  if (name === 'ringkasan' && !isLeaderProfile()) name = 'event';
  state.activeTab = name;
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
  const panel = document.getElementById('tab-' + name);
  if (panel) panel.classList.remove('hidden');
  document.querySelectorAll('[data-tab-btn]').forEach(b => {
    const active = b.dataset.tabBtn === name;
    if (b.classList.contains('tab-btn')) {
      b.classList.toggle('bg-[#004b9b]', active);
      b.classList.toggle('text-white', active);
      b.classList.toggle('shadow-md', active);
      b.classList.toggle('text-[#c9dcf2]', !active);
    } else {
      b.classList.toggle('bg-[#004b9b]', active);
      b.classList.toggle('text-white', active);
      b.classList.toggle('border-[#0a2a52]', active);
      b.classList.toggle('shadow-md', active);
      b.classList.toggle('font-bold', active);
      b.classList.toggle('text-slate-600', !active);
    }
  });
  if (name === 'kelab') markAnnouncementsSeen();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ===== v5: Kawalan akses Ringkasan, Dashboard Event & Nota sulit ===== */
function escapeHtml_(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function normalizeNameJs(nama) {
  return String(nama || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}
function ajkRoleOfProfile() {
  const p = getProfileStaff();
  if (!p || !state.data) return '';
  const target = normalizeNameJs(p.nama);
  const row = (state.data.ajk || []).find(a => normalizeNameJs(a.nama) === target);
  return row ? row.peranan : '';
}
function isLeaderProfile() {
  const r = ajkRoleOfProfile();
  return r === 'Pengerusi' || r === 'Bendahari';
}
function canWriteEventProfile() {
  const p = getProfileStaff();
  if (!p) return false;
  return p.id === 'STF051' || ajkRoleOfProfile() !== '';
}
function applyAccessGating() {
  const leader = isLeaderProfile();
  document.querySelectorAll('[data-leader-only]').forEach(b => b.classList.toggle('hidden', !leader));
  if (!leader && state.activeTab === 'ringkasan') switchTab('event');
}
function fmtEventDate(iso) {
  const parts = String(iso || '').split('-');
  if (parts.length !== 3) return String(iso || '');
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (isNaN(d)) return String(iso || '');
  return { day: d.getDate(), mon: monthNames()[d.getMonth()], full: d.getDate() + ' ' + monthNames()[d.getMonth()] + ' ' + d.getFullYear() };
}
function eventCardHtml(ev, profile) {
  const fd = fmtEventDate(ev.tarikh);
  const canDelete = !!profile && (ev.olehId === profile.id || isLeaderProfile());
  const meta = [ev.masa, ev.tempat].filter(Boolean).join(' • ');
  return '<article class="flex gap-3 border-2 border-[#bcd3ee] rounded-xl p-3 bg-white">'
    + '<div class="flex-shrink-0 w-14 text-center bg-[#e8f1fa] border-2 border-[#9db9dd] rounded-lg py-1.5">'
    + '<p class="text-lg font-extrabold text-[#004b9b] leading-none">' + (fd.day || '-') + '</p>'
    + '<p class="text-[10px] font-bold text-[#0a2a52] mt-0.5">' + (fd.mon || '') + '</p></div>'
    + '<div class="flex-1 min-w-0">'
    + '<p class="text-sm font-bold text-[#0a2a52]">' + escapeHtml_(ev.tajuk) + '</p>'
    + (meta ? '<p class="text-xs text-slate-500 mt-0.5">' + escapeHtml_(meta) + '</p>' : '')
    + (ev.catatan ? '<p class="text-xs text-slate-600 mt-1">' + escapeHtml_(ev.catatan) + '</p>' : '')
    + '<p class="text-[11px] text-slate-400 mt-1">' + t('event_by') + ' ' + escapeHtml_(ev.olehNama || '-') + '</p>'
    + '</div>'
    + (canDelete ? '<button type="button" data-ev-del="' + ev.id + '" class="flex-shrink-0 self-start text-[11px] font-semibold text-rose-600 hover:underline">' + t('event_delete') + '</button>' : '')
    + '</article>';
}
function renderEvents() {
  const up = document.getElementById('eventListUpcoming');
  if (!up) return;
  const profile = getProfileStaff();
  const items = [...((state.data && state.data.events) || [])].sort((a, b) => String(a.tarikh).localeCompare(String(b.tarikh)));
  const now = new Date();
  const todayStr = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  const upcoming = items.filter(e => String(e.tarikh) >= todayStr);
  const past = items.filter(e => String(e.tarikh) < todayStr).slice().reverse();
  up.innerHTML = upcoming.length ? upcoming.map(e => eventCardHtml(e, profile)).join('') : '<p class="text-xs text-slate-500">' + t('event_none') + '</p>';
  const pastWrap = document.getElementById('eventPastWrap');
  const pastList = document.getElementById('eventListPast');
  if (past.length) {
    pastWrap.classList.remove('hidden');
    pastList.innerHTML = past.map(e => eventCardHtml(e, profile)).join('');
  } else {
    pastWrap.classList.add('hidden');
    pastList.innerHTML = '';
  }
  document.getElementById('eventFormCard').classList.toggle('hidden', !canWriteEventProfile());
}

const DENTAL_TIPS_BM = [
  'Berus gigi dua kali sehari selama dua minit dengan ubat gigi berfluorida.',
  'Flos setiap hari — berus gigi tidak sampai ke celah antara gigi.',
  'Tukar berus gigi setiap 3 bulan atau bila bulunya kembang.',
  'Kurangkan minuman manis dan bergas; asidnya menghakis enamel gigi.',
  'Berkumur dengan air selepas makan membantu meneutralkan asid dalam mulut.',
  'Jangan berus gigi serta-merta selepas makan makanan berasid — tunggu 30 minit.',
  'Periksa gigi sekurang-kurangnya setahun sekali walaupun tiada rasa sakit.',
  'Gigi yang sakit jangan dibiarkan — rawatan awal lebih murah dan kurang menyakitkan.',
  'Kanak-kanak perlu diawasi semasa memberus gigi sehingga umur 7 tahun.',
  'Gula dalam susu botol boleh merosakkan gigi bayi — elakkan tidur dengan botol susu.',
  'Merokok meningkatkan risiko penyakit gusi dan kanser mulut.',
  'Mulut kering? Minum air secukupnya dan kunyah gula-gula getah tanpa gula.',
  'Sukan lasak? Pakai pelindung mulut untuk elak kecederaan gigi.',
  'Gusi berdarah tanda awal penyakit gusi — jangan berhenti memberus, jumpa doktor gigi.'
];
const DENTAL_TIPS_EN = [
  'Brush twice a day for two minutes with fluoride toothpaste.',
  'Floss daily — a toothbrush cannot reach between the teeth.',
  'Replace your toothbrush every 3 months or when the bristles fray.',
  'Cut down on sugary and fizzy drinks; their acid erodes tooth enamel.',
  'Rinsing with water after meals helps neutralise acids in the mouth.',
  'Do not brush immediately after acidic food — wait 30 minutes.',
  'Get a dental check-up at least once a year even if nothing hurts.',
  'Do not ignore tooth pain — early treatment is cheaper and less painful.',
  'Supervise children while brushing until they are about 7 years old.',
  'Sugar in bottled milk can decay baby teeth — avoid sleeping with a bottle.',
  'Smoking raises the risk of gum disease and mouth cancer.',
  'Dry mouth? Drink enough water and chew sugar-free gum.',
  'Playing contact sports? Wear a mouthguard to protect your teeth.',
  'Bleeding gums are an early sign of gum disease — keep brushing and see a dentist.'
];
function renderDashboardExtras() {
  const items = [...((state.data && state.data.events) || [])].sort((a, b) => String(a.tarikh).localeCompare(String(b.tarikh)));
  const now = new Date();
  const todayStr = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  // 1. Hero event terdekat + kiraan hari
  const hero = document.getElementById('eventHero');
  const next = items.find(e => String(e.tarikh) >= todayStr);
  if (hero) {
    if (next) {
      hero.classList.remove('hidden');
      const fd = fmtEventDate(next.tarikh);
      document.getElementById('heroTajuk').textContent = next.tajuk;
      document.getElementById('heroMeta').textContent = [fd.full, next.masa, next.tempat].filter(Boolean).join(' • ');
      const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const p = String(next.tarikh).split('-');
      const target = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
      const diff = Math.round((target - start) / 86400000);
      document.getElementById('heroCountNum').textContent = diff === 0 ? '🎉' : (diff === 1 ? '1' : String(diff));
      document.getElementById('heroCountLabel').textContent = diff === 0 ? t('dash_today') : (diff === 1 ? t('dash_tomorrow') : t('dash_days_left'));
    } else hero.classList.add('hidden');
  }
  // 2. Pengumuman terkini (2 terbaru)
  const annCard = document.getElementById('dashAnnCard');
  const anns = (state.data && state.data.pengumuman) || [];
  if (annCard) {
    if (anns.length) {
      annCard.classList.remove('hidden');
      document.getElementById('dashAnnList').innerHTML = anns.slice(0, 2).map(a =>
        '<article class="border-b border-slate-100 pb-2.5 last:border-0 last:pb-0">'
        + '<p class="text-sm font-bold text-[#0a2a52]">' + escHtml(a.tajuk) + '</p>'
        + '<p class="text-xs text-slate-600 mt-0.5">' + escHtml(String(a.kandungan || '').substring(0, 120)) + (String(a.kandungan || '').length > 120 ? '…' : '') + '</p>'
        + '<p class="text-[11px] text-slate-400 mt-0.5">' + escHtml(a.tarikh || '') + '</p></article>'
      ).join('');
    } else annCard.classList.add('hidden');
  }
  // 3. Hari lahir bulan ini
  const bCard = document.getElementById('dashBirthdayCard');
  if (bCard) {
    const thisMonth = now.getMonth() + 1;
    const celebrants = (state.data ? state.data.staff : [])
      .filter(x => x.tarikhLahir && Number(String(x.tarikhLahir).substring(5, 7)) === thisMonth && x.status === 'Aktif')
      .sort((a, b) => Number(String(a.tarikhLahir).substring(8, 10)) - Number(String(b.tarikhLahir).substring(8, 10)));
    if (celebrants.length) {
      bCard.classList.remove('hidden');
      document.getElementById('dashBirthdayList').innerHTML = celebrants.map(x => {
        const day = Number(String(x.tarikhLahir).substring(8, 10));
        return '<div class="flex items-center gap-2.5">'
          + '<span class="w-9 h-9 rounded-full bg-[#e8f1fa] text-[#004b9b] font-extrabold flex items-center justify-center text-sm flex-shrink-0">' + day + '</span>'
          + '<div><p class="font-semibold text-slate-700">' + escHtml(x.nama) + '</p>'
          + '<p class="text-[11px] text-slate-400">' + day + ' ' + monthNames()[thisMonth - 1] + ' — ' + escHtml(jawatanTanpaGred(x.jawatan)) + '</p></div></div>';
      }).join('');
    } else bCard.classList.add('hidden');
  }
  // 7. Galeri album Google Photos
  const gCard = document.getElementById('galleryCard');
  if (gCard) {
    const url = (state.data && state.data.settings && state.data.settings.albumUrl) || '';
    if (url) {
      gCard.classList.remove('hidden');
      document.getElementById('galleryLink').href = url;
    } else gCard.classList.add('hidden');
  }
  // 8. Petua pergigian harian
  const tipEl = document.getElementById('tipText');
  if (tipEl) {
    const tips = state.lang === 'en' ? DENTAL_TIPS_EN : DENTAL_TIPS_BM;
    const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    tipEl.textContent = tips[dayOfYear % tips.length];
  }
}

/* ===== v4: Titik notifikasi pengumuman baharu ===== */
function latestAnnId() {
  const a = (state.data && state.data.pengumuman) || [];
  return a.length ? String(a[0].id) : '';
}
function updateAnnDot() {
  const show = !!latestAnnId() && localStorage.getItem('kbk_ann_seen') !== latestAnnId();
  document.querySelectorAll('.ann-dot').forEach(d => d.classList.toggle('hidden', !show));
}
function markAnnouncementsSeen() {
  if (latestAnnId()) localStorage.setItem('kbk_ann_seen', latestAnnId());
  updateAnnDot();
}

/* ===== v4: Akses admin khas Bendahari (Dr. Amirah) sahaja ===== */
function isBendahariProfile() {
  const p = getProfileStaff();
  if (!p || !state.data) return false;
  const bend = (state.data.settings && state.data.settings.namaBendahari) || 'Dr. Amirah binti Ahmad Zaki';
  const norm = s => String(s || '').toLowerCase().replace(/^dr\.?\s+/, '').replace(/\./g, '').replace(/\s+/g, ' ').trim();
  return norm(p.nama) === norm(bend);
}
function updateAdminEntryVisibility() {
  const show = isBendahariProfile();
  document.querySelectorAll('.admin-entry').forEach(b => b.classList.toggle('hidden', !show));
}

/* ===== v4: Kalendar 2027 — cuti umum Pahang (BKPP) & cuti sekolah KPM Kumpulan B ===== */
const CUTI_UMUM_2027 = {
  '2027-01-01': 'Tahun Baharu', '2027-02-06': 'Tahun Baharu Cina', '2027-02-07': 'Tahun Baharu Cina (Hari Kedua)',
  '2027-02-08': 'Ganti Tahun Baharu Cina', '2027-02-24': 'Hari Nuzul Al-Quran', '2027-03-10': 'Hari Raya Aidilfitri',
  '2027-03-11': 'Hari Raya Aidilfitri (Hari Kedua)', '2027-05-01': 'Hari Pekerja', '2027-05-17': 'Hari Raya Haji',
  '2027-05-20': 'Hari Wesak', '2027-05-22': 'Hari Hol Pahang', '2027-06-06': 'Awal Muharam',
  '2027-06-07': 'Hari Keputeraan YDP Agong', '2027-06-08': 'Ganti Awal Muharam', '2027-07-30': 'Hari Keputeraan Sultan Pahang',
  '2027-08-15': 'Maulidur Rasul', '2027-08-16': 'Ganti Maulidur Rasul', '2027-08-31': 'Hari Kebangsaan',
  '2027-09-16': 'Hari Malaysia', '2027-10-28': 'Hari Deepavali', '2027-12-25': 'Hari Krismas'
};
const CUTI_SEKOLAH_2027 = [
  ['2027-02-05', '2027-02-05', 'Cuti Tambahan Tahun Baharu Cina'],
  ['2027-02-09', '2027-02-12', 'Cuti Tambahan Tahun Baharu Cina'],
  ['2027-03-06', '2027-03-14', 'Cuti Penggal 1'],
  ['2027-05-18', '2027-05-19', 'Cuti Tambahan Hari Raya Haji'],
  ['2027-05-21', '2027-05-21', 'Cuti Tambahan Hari Wesak'],
  ['2027-05-22', '2027-06-06', 'Cuti Pertengahan Tahun'],
  ['2027-08-28', '2027-09-05', 'Cuti Penggal 2'],
  ['2027-10-27', '2027-10-27', 'Cuti Tambahan Deepavali'],
  ['2027-10-29', '2027-10-29', 'Cuti Tambahan Deepavali'],
  ['2027-12-04', '2027-12-31', 'Cuti Akhir Persekolahan']
];
/* Tarikh pembayaran emolumen bulanan 2027 (SPANM Bil. 5/2026) — Hari Gaji */
const GAJI_2027 = {
  '2027-01-25': 'Emolumen Januari', '2027-02-25': 'Emolumen Februari', '2027-03-25': 'Emolumen Mac',
  '2027-04-22': 'Emolumen April', '2027-05-12': 'Emolumen Mei', '2027-06-17': 'Emolumen Jun',
  '2027-07-21': 'Emolumen Julai', '2027-08-25': 'Emolumen Ogos', '2027-09-23': 'Emolumen September',
  '2027-10-21': 'Emolumen Oktober', '2027-11-25': 'Emolumen November', '2027-12-20': 'Emolumen Disember'
};
function calSekolahFor(iso) {
  for (const [mula, tamat, nama] of CUTI_SEKOLAH_2027) {
    if (iso >= mula && iso <= tamat) return nama;
  }
  return '';
}
function calBirthdaysFor(iso) {
  if (!state.data) return [];
  const md = iso.slice(5); // MM-DD
  return state.data.staff.filter(s => s.tarikhLahir && String(s.tarikhLahir).slice(5) === md && s.status === 'Aktif');
}
function renderCalDetail(iso) {
  const box = document.getElementById('calDetail');
  if (!iso) { box.classList.add('hidden'); return; }
  const umum = CUTI_UMUM_2027[iso] || '';
  const sekolah = calSekolahFor(iso);
  const gaji = GAJI_2027[iso] || '';
  const lahir = calBirthdaysFor(iso);
  const d = new Date(iso + 'T00:00:00');
  const tajuk = `${d.getDate()} ${monthNames()[d.getMonth()]} ${d.getFullYear()}`;
  let items = '';
  if (gaji) items += `<p class="flex gap-2"><span class="w-2.5 h-2.5 rounded bg-emerald-400 mt-0.5 flex-shrink-0"></span><span><strong>${t('cal_gaji')}:</strong> ${escHtml(gaji)} (SPANM)</span></p>`;
  if (umum) items += `<p class="flex gap-2 mt-1"><span class="w-2.5 h-2.5 rounded bg-rose-300 mt-0.5 flex-shrink-0"></span><span><strong>${t('cal_umum')}:</strong> ${escHtml(umum)}</span></p>`;
  if (sekolah) items += `<p class="flex gap-2 mt-1"><span class="w-2.5 h-2.5 rounded bg-amber-300 mt-0.5 flex-shrink-0"></span><span><strong>${t('cal_sekolah')}:</strong> ${escHtml(sekolah)}</span></p>`;
  lahir.forEach(s => {
    items += `<p class="flex gap-2 mt-1"><span class="w-2.5 h-2.5 rounded-full bg-[#004b9b] mt-0.5 flex-shrink-0"></span><span><strong>${t('cal_jadi')}:</strong> ${escHtml(s.nama)}</span></p>`;
  });
  if (!items) items = `<p class="text-slate-500">${t('cal_no_event')}</p>`;
  box.innerHTML = `<p class="font-bold text-[#0a2a52] mb-1.5">${tajuk}</p>${items}`;
  box.classList.remove('hidden');
}
function renderCalendar() {
  const grid = document.getElementById('calGrid');
  if (!grid || !state.data) return;
  const y = 2027, m = state.calMonth;
  document.getElementById('calMonthTitle').textContent = `${monthNames()[m - 1]} ${y}`;
  const daysShort = state.lang === 'en' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'];
  document.getElementById('calWeekHeader').innerHTML = daysShort.map((d, i) => `<span class="${i >= 5 ? 'text-rose-500' : ''}">${d}</span>`).join('');
  const first = new Date(y, m - 1, 1);
  const offset = (first.getDay() + 6) % 7; // minggu bermula Isnin
  const daysInMonth = new Date(y, m, 0).getDate();
  const todayIso = new Date().toISOString().slice(0, 10);
  let cells = '';
  for (let i = 0; i < offset; i++) cells += '<span></span>';
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const umum = !!CUTI_UMUM_2027[iso];
    const sekolah = !!calSekolahFor(iso);
    const gaji = !!GAJI_2027[iso];
    const lahir = calBirthdaysFor(iso).length > 0;
    const dow = new Date(state.year, state.calMonth - 1, d).getDay();
    let cls = 'bg-white hover:bg-[#e8f1fa] text-slate-700 border-2 border-slate-300';
    if (dow === 0 || dow === 6) cls = 'bg-white hover:bg-[#e8f1fa] text-rose-500 font-semibold border-2 border-slate-300';
    if (umum && sekolah) cls = 'bg-purple-100 hover:bg-purple-200 text-purple-900 font-semibold border-2 border-purple-400';
    else if (umum) cls = 'bg-rose-100 hover:bg-rose-200 text-rose-900 font-semibold border-2 border-rose-400';
    else if (gaji) cls = 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-semibold border-2 border-emerald-500';
    else if (sekolah) cls = 'bg-amber-100 hover:bg-amber-200 text-amber-900 font-semibold border-2 border-amber-400';
    if (iso === todayIso) cls += ' ring-2 ring-[#004b9b]';
    if (iso === state.calSelected) cls += ' outline outline-2 outline-[#0a2a52]';
    cells += `<button type="button" data-cal-date="${iso}" class="relative rounded-lg py-1.5 md:py-2.5 text-xs md:text-base md:font-bold ${cls}">${d}${gaji ? '<span class="block text-[8px] md:text-[10px] font-bold text-emerald-600 leading-tight">RM</span>' : ''}${lahir ? '<span class="block mx-auto mt-0.5 w-1.5 h-1.5 rounded-full bg-[#004b9b]"></span>' : ''}</button>`;
  }
  grid.innerHTML = cells;
  grid.querySelectorAll('[data-cal-date]').forEach(b => b.addEventListener('click', () => {
    state.calSelected = b.dataset.calDate;
    renderCalendar();
    renderCalDetail(state.calSelected);
  }));
  document.getElementById('btnCalPrev').disabled = m <= 1;
  document.getElementById('btnCalNext').disabled = m >= 12;
  if (state.calSelected && state.calSelected.startsWith(`2027-${String(m).padStart(2, '0')}`)) renderCalDetail(state.calSelected);
}

/* ===== v4: Cadangan install PWA (hilang selepas dipasang / ditolak) ===== */
function isAppInstalled() {
  let standalone = false;
  try { standalone = window.matchMedia('(display-mode: standalone)').matches; } catch (e) { /* abaikan */ }
  return localStorage.getItem('kbk_installed') === '1'
    || standalone
    || window.navigator.standalone === true;
}
function maybeShowInstallBanner() {
  const banner = document.getElementById('installBanner');
  if (!banner) return;
  const dismissedAt = Number(localStorage.getItem('kbk_install_dismissed') || 0);
  const recentlyDismissed = dismissedAt && (Date.now() - dismissedAt) < 30 * 24 * 3600 * 1000;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent || '');
  const canPrompt = !!state.deferredInstall || isIOS;
  const show = !!getProfileStaff() && !isAppInstalled() && !recentlyDismissed && canPrompt;
  banner.classList.toggle('hidden', !show);
  banner.classList.toggle('flex', show);
  if (show && isIOS && !state.deferredInstall) {
    document.getElementById('installHint').textContent = t('install_ios');
  }
}

/* ===== v4: Helper POST ke backend ===== */
async function apiPost(payload) {
  const res = await fetch(GAS_API_URL, { method: 'POST', body: JSON.stringify(payload) });
  return res.json();
}

/* ===== v4: Wiring tab, kalendar & install ===== */
document.querySelectorAll('[data-tab-btn]').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tabBtn)));
document.getElementById('btnEventAdd').addEventListener('click', async () => {
  const profile = getProfileStaff();
  const msg = document.getElementById('eventFormMsg');
  const tajuk = document.getElementById('evTajuk').value.trim();
  const tarikh = document.getElementById('evTarikh').value;
  msg.classList.remove('hidden');
  if (!profile || !tajuk || !tarikh) {
    msg.textContent = t('event_fill');
    msg.className = 'text-xs font-semibold text-rose-600';
    return;
  }
  const json = await postAction_({
    action: 'eventAdd', olehId: profile.id, tajuk, tarikh,
    masa: document.getElementById('evMasa').value.trim(),
    tempat: document.getElementById('evTempat').value.trim(),
    catatan: document.getElementById('evCatatan').value.trim()
  });
  msg.textContent = json.message || (json.ok ? t('event_added') : 'Error');
  msg.className = 'text-xs font-semibold ' + (json.ok ? 'text-emerald-700' : 'text-rose-600');
  if (json.ok) {
    document.getElementById('evTajuk').value = '';
    document.getElementById('evTarikh').value = '';
    document.getElementById('evMasa').value = '';
    document.getElementById('evTempat').value = '';
    document.getElementById('evCatatan').value = '';
    fetchDashboardData();
  }
});
document.getElementById('tab-event').addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-ev-del]');
  if (!btn) return;
  const profile = getProfileStaff();
  if (!profile) return;
  if (!confirm(t('event_confirm_delete'))) return;
  const json = await postAction_({ action: 'eventDelete', idEvent: btn.dataset.evDel, olehId: profile.id });
  if (json.ok) fetchDashboardData();
  else alert(json.message || 'Error');
});
document.getElementById('btnCalPrev').addEventListener('click', () => { if (state.calMonth > 1) { state.calMonth--; renderCalendar(); } });
document.getElementById('btnCalNext').addEventListener('click', () => { if (state.calMonth < 12) { state.calMonth++; renderCalendar(); } });
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); state.deferredInstall = e; maybeShowInstallBanner(); });
window.addEventListener('appinstalled', () => {
  localStorage.setItem('kbk_installed', '1');
  const banner = document.getElementById('installBanner');
  if (banner) { banner.classList.add('hidden'); banner.classList.remove('flex'); }
});
document.getElementById('btnInstallApp').addEventListener('click', async () => {
  if (state.deferredInstall) {
    state.deferredInstall.prompt();
    const choice = await state.deferredInstall.userChoice;
    if (choice && choice.outcome === 'accepted') {
      localStorage.setItem('kbk_installed', '1');
      const banner = document.getElementById('installBanner');
      if (banner) { banner.classList.add('hidden'); banner.classList.remove('flex'); }
    }
    state.deferredInstall = null;
  }
});
document.getElementById('btnInstallDismiss').addEventListener('click', () => {
  localStorage.setItem('kbk_install_dismissed', String(Date.now()));
  const banner = document.getElementById('installBanner');
  if (banner) { banner.classList.add('hidden'); banner.classList.remove('flex'); }
});

function getGradeBand(staffObj) {
  const j = String((staffObj && staffObj.jawatan) || '');
  const m = j.match(/(?:UG|UA|U|W|N|H)\s*(\d{1,2})/i);
  if (m) {
    const n = parseInt(m[1], 10);
    if (n <= 4) return '1-4';
    if (n <= 8) return '5-8';
    return '9+';
  }
  const low = j.toLowerCase();
  if (low.includes('pegawai pergigian')) return '9+';
  if (low.includes('juruterapi pergigian') || low.includes('juruteknologi pergigian') || low.includes('penolong akauntan')) return '5-8';
  return '1-4';
}
const GRADE_BANDS = ['1-4', '5-8', '9+'];

function applyLanguage() {
  document.documentElement.lang = state.lang === 'en' ? 'en' : 'ms';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = t(el.dataset.i18n);
    if (v && v !== el.dataset.i18n) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  const bm = document.getElementById('btnLangMs'), en = document.getElementById('btnLangEn');
  if (bm && en) {
    bm.className = 'px-3 py-1.5 ' + (state.lang === 'ms' ? 'bg-white text-[#0a2a52]' : 'bg-transparent text-white');
    en.className = 'px-3 py-1.5 ' + (state.lang === 'en' ? 'bg-white text-[#0a2a52]' : 'bg-transparent text-white');
  }
  if (state.data) { populateStaffDropdowns(); renderAll(); }
}

function applyDarkMode() {
  document.documentElement.classList.toggle('dark', !!state.dark);
  const moon = document.getElementById('iconMoonStar'), sun = document.getElementById('iconSun');
  if (moon && sun) { moon.classList.toggle('hidden', !!state.dark); sun.classList.toggle('hidden', !state.dark); }
}


const state = {
  year: 2027,
  data: null,
  profileStaffId: localStorage.getItem('kbk_profile_id') || '',
  payForOther: false,
  targetStaffId: '',
  selectedMonths: new Set(),
  adminPin: '',
  lang: localStorage.getItem('kbk_lang') || 'ms',
  dark: localStorage.getItem('kbk_dark') === '1',
  profileGradeBand: '',
  activeTab: 'ringkasan',
  calMonth: 1,
  calSelected: '',
  deferredInstall: null,
  perfMode: 'jawatan',
  reportHtml: '',
  otherGradeBand: '',
  lastWhatsappText: '',
  charts: { aliran: null, kategori: null }
};

window.addEventListener('online', () => document.getElementById('networkBanner').classList.add('hidden'));
window.addEventListener('offline', () => document.getElementById('networkBanner').classList.remove('hidden'));

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

function getReferenceMonthLimit(year) {
  const now = new Date();
  if (now.getFullYear() < year) return 1;
  if (now.getFullYear() > year) return 12;
  return now.getMonth() + 1;
}

async function fetchDashboardData() {
  try {
    const url = new URL(GAS_API_URL);
    url.searchParams.set('action', 'getDashboard');
    url.searchParams.set('year', state.year);
    if (state.adminPin) url.searchParams.set('pin', state.adminPin);

    const res = await fetch(url.toString());
    const json = await res.json();
    if (!json.ok) throw new Error(json.message || 'Gagal memuatkan data');

    state.data = json;
    renderAll();

    if (!state.profileStaffId && json.staff && json.staff.length > 0) {
      openProfileModal();
    }
  } catch (err) {
    console.error(err);
    document.getElementById('networkBanner').classList.remove('hidden');
  }
}

function getProfileStaff() {
  if (!state.data || !state.profileStaffId) return null;
  return state.data.staff.find(s => s.id === state.profileStaffId) || null;
}

function getActiveTargetStaff() {
  if (!state.data) return null;
  if (state.payForOther && state.targetStaffId) {
    return state.data.staff.find(s => s.id === state.targetStaffId) || null;
  }
  return getProfileStaff();
}

function renderAll() {
  if (!state.data) return;
  const { summary, settings, staff, payments } = state.data;
  const profile = getProfileStaff();

  document.getElementById('badgeYear').textContent = state.year;
  if (profile) {
    document.getElementById('welcomeGreeting').textContent = `${t('welcome_prefix')}, ${namaPanggilan(profile)}`;
    document.getElementById('welcomeRole').textContent = `${profile.jawatan} • ${profile.status}`;
  } else {
    document.getElementById('welcomeGreeting').textContent = t('welcome_guest');
    document.getElementById('welcomeRole').textContent = t('set_profile');
  }

  document.getElementById('kpiBaki').textContent = `RM ${summary.bakiSemasa.toFixed(2)}`;
  document.getElementById('kpiBakiAwal').textContent = `${t('opening_balance')}: RM ${summary.bakiPermulaan.toFixed(2)}`;
  document.getElementById('kpiMasuk').textContent = `RM ${summary.totalMasuk.toFixed(2)}`;
  document.getElementById('kpiKeluar').textContent = `RM ${summary.totalKeluar.toFixed(2)}`;

  const activeStaff = staff.filter(s => s.status === 'Aktif');
  const refMonth = getReferenceMonthLimit(state.year);
  const paidThisMonthIds = new Set(
    payments
      .filter(p => p.bulan === refMonth && p.status === 'Disahkan')
      .map(p => p.idStaf)
  );
  const pctCurrent = activeStaff.length ? Math.round((paidThisMonthIds.size / activeStaff.length) * 100) : 0;
  document.getElementById('kpiPematuhan').textContent = `${pctCurrent}%`;
  document.getElementById('kpiPematuhanSub').textContent = `${paidThisMonthIds.size} / ${activeStaff.length} ${t('compliance_sub')} (${monthNames()[refMonth - 1]})`;

  const totalExpectedYear = activeStaff.reduce((acc, s) => acc + (s.kadar * (12 - s.dikecualikan.length)), 0);
  const totalCollectedYuran = payments.filter(p => p.status === 'Disahkan').reduce((acc, p) => acc + p.jumlah, 0);
  const remainingExpected = Math.max(0, totalExpectedYear - totalCollectedYuran);
  document.getElementById('unjuranBakiBadge').textContent = `${t('projection')}: RM ${(summary.bakiSemasa + remainingExpected).toFixed(2)}`;

  renderCharts(summary);
  renderMonthsAndPayment();
  renderJawatanPerformance(activeStaff, payments, refMonth);
  renderPengumuman();
  renderBirthday();
  renderAjkPublic();
  renderEvents();
  renderDashboardExtras();
  applyAccessGating();

  const qrContainer = document.getElementById('qrImageContainer');
  const btnDownloadQr = document.getElementById('btnDownloadQr');
  if (settings.qrImageUrl) {
    qrContainer.innerHTML = `<img src="${settings.qrImageUrl}" alt="DuitNow QR Kelab" class="w-full h-full object-contain cursor-pointer" title="${t('fullscreen_qr')}" />`;
    qrContainer.querySelector('img').addEventListener('click', openQrFullscreen);
    btnDownloadQr.href = settings.qrImageUrl;
    btnDownloadQr.classList.remove('hidden');
    const btnFs = document.getElementById('btnFullscreenQr');
    if (btnFs) btnFs.classList.remove('hidden');
    const fsImg = document.getElementById('qrFsImg');
    if (fsImg) fsImg.src = settings.qrImageUrl;
  }

  if (state.adminPin) {
    renderAdminPanel();
  }

  /* v4 hooks */
  renderCalendar();
  updateAnnDot();
  updateAdminEntryVisibility();
  document.getElementById('btnLogout').classList.toggle('hidden', !profile);
  const btnLoMain = document.getElementById('btnLogoutMain');
  if (btnLoMain) btnLoMain.classList.toggle('hidden', !profile);
  maybeShowInstallBanner();
}

function renderCharts(summary) {
  const ctxAliran = document.getElementById('chartAliranBulanan').getContext('2d');
  if (state.charts.aliran) state.charts.aliran.destroy();
  state.charts.aliran = new Chart(ctxAliran, {
    type: 'bar',
    data: {
      labels: ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'],
      datasets: [
        { label: t('chart_in'), data: summary.monthlyMasuk, backgroundColor: '#005eb8', borderRadius: 4 },
        { label: t('chart_out'), data: summary.monthlyKeluar, backgroundColor: '#f43f5e', borderRadius: 4 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } },
      scales: { y: { beginAtZero: true } }
    }
  });

  const ctxKat = document.getElementById('chartKategoriKeluar').getContext('2d');
  if (state.charts.kategori) state.charts.kategori.destroy();
  const labels = Object.keys(summary.expenseByCategory);
  const values = Object.values(summary.expenseByCategory);
  state.charts.kategori = new Chart(ctxKat, {
    type: 'doughnut',
    data: {
      labels: labels.length ? labels : [t('chart_no_expense')],
      datasets: [{
        data: values.length ? values : [1],
        backgroundColor: values.length
          ? ['#0a2a52', '#2f7fd0', '#f59e0b', '#10b981', '#ec4899', '#8b5cf6', '#38bdf8', '#f43f5e', '#84cc16', '#64748b']
          : ['#e2e8f0']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'right', labels: { boxWidth: 12, font: { size: 11 } } } }
    }
  });
}

function renderMonthsAndPayment() {
  const target = getActiveTargetStaff();
  const grid = document.getElementById('monthsGrid');
  const pendingBox = document.getElementById('pendingUserBox');
  const pendingList = document.getElementById('pendingUserList');
  grid.innerHTML = '';
  pendingList.innerHTML = '';

  if (!target) {
    grid.innerHTML = `<p class="col-span-full text-xs text-slate-500">${t('choose_profile_first')}</p>`;
    return;
  }

  document.getElementById('subInfoPembayar').textContent = state.payForOther
    ? `${t('paying_for')}: ${target.nama} (${target.jawatan})`
    : `${t('personal_account')}: ${target.nama} (${target.jawatan})`;

  const userPayments = state.data.payments.filter(p => p.idStaf === target.id);
  const refMonth = getReferenceMonthLimit(state.year);
  const pendingRecords = [];

  for (let m = 1; m <= 12; m++) {
    const rec = userPayments.find(p => p.bulan === m);
    const isExempt = target.dikecualikan.includes(m);
    let statusType = 'unpaid';
    let badgeText = t('status_unpaid');
    let cardClass = 'border-slate-200 bg-white hover:border-blue-600 cursor-pointer';

    if (rec && rec.status === 'Disahkan') {
      statusType = 'paid';
      badgeText = t('status_paid');
      cardClass = 'month-paid border-emerald-300 bg-emerald-50 text-emerald-900 cursor-not-allowed';
    } else if (rec && rec.status === 'Menunggu Semakan') {
      statusType = 'pending';
      badgeText = t('status_pending');
      cardClass = 'month-pending border-amber-300 bg-amber-50 text-amber-900 cursor-not-allowed';
      pendingRecords.push(rec);
    } else if (isExempt || target.status === 'Tidak Aktif') {
      statusType = 'exempt';
      badgeText = target.status === 'Tidak Aktif' ? t('status_inactive') : t('status_exempt');
      cardClass = 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed';
    } else if (m <= refMonth) {
      statusType = 'overdue';
      badgeText = t('status_overdue');
      cardClass = 'month-overdue border-rose-300 bg-rose-50/70 text-rose-900 hover:border-rose-500 cursor-pointer';
    }

    const isSelected = state.selectedMonths.has(m);
    if (isSelected) {
      cardClass = 'border-2 border-blue-700 bg-blue-50 text-teal-950 ring-2 ring-blue-200 cursor-pointer';
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `p-2.5 rounded-xl border-2 text-left transition ${cardClass}`;
    btn.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold">${monthNames()[m - 1]}</span>
      </div>
      <p class="text-[10px] mt-1 font-medium">${isSelected ? t('selected_to_pay') : badgeText}</p>
    `;

    if (statusType === 'unpaid' || statusType === 'overdue') {
      btn.addEventListener('click', () => {
        if (state.selectedMonths.has(m)) state.selectedMonths.delete(m);
        else state.selectedMonths.add(m);
        renderMonthsAndPayment();
      });
    }

    grid.appendChild(btn);
  }

  if (pendingRecords.length > 0) {
    pendingBox.classList.remove('hidden');
    pendingRecords.forEach(r => {
      const row = document.createElement('div');
      row.className = 'flex items-center justify-between bg-white px-2.5 py-1.5 rounded border border-amber-200';
      row.innerHTML = `
        <span>${monthNames()[r.bulan - 1]} ${r.tahun} — <strong>RM${r.jumlah}</strong></span>
        <button type="button" class="text-rose-600 hover:underline font-semibold">${t('cancel_btn')}</button>
      `;
      row.querySelector('button').addEventListener('click', () => cancelPendingPayment(r.idTx));
      pendingList.appendChild(row);
    });
  } else {
    pendingBox.classList.add('hidden');
  }

  const sortedMonths = Array.from(state.selectedMonths).sort((a, b) => a - b);
  const totalRm = sortedMonths.length * target.kadar;
  document.getElementById('selectedMonthsText').textContent = sortedMonths.length
    ? sortedMonths.map(m => monthNames()[m - 1]).join(', ')
    : t('none');
  document.getElementById('selectedTotalAmount').textContent = `RM ${totalRm.toFixed(2)}`;
  document.getElementById('btnSubmitPayment').disabled = sortedMonths.length === 0;
}

function renderJawatanPerformance(activeStaff, payments, refMonth) {
  const container = document.getElementById('jawatanPerformanceList');
  container.innerHTML = '';

  if (state.perfMode === 'gred') {
    const bands = {};
    GRADE_BANDS.forEach(b => { bands[b] = { count: 0, dueMonths: 0, paidMonths: 0 }; });
    activeStaff.forEach(st => {
      const band = getGradeBand(st);
      bands[band].count += 1;
      for (let m = 1; m <= refMonth; m++) {
        if (!st.dikecualikan.includes(m)) {
          bands[band].dueMonths += 1;
          if (payments.some(pay => pay.idStaf === st.id && pay.bulan === m && pay.status === 'Disahkan')) bands[band].paidMonths += 1;
        }
      }
    });
    GRADE_BANDS.forEach(band => {
      const info = bands[band];
      const pct = info.dueMonths ? Math.round((info.paidMonths / info.dueMonths) * 100) : 100;
      const item = document.createElement('div');
      item.className = 'space-y-1';
      item.innerHTML = `
        <div class="flex justify-between text-xs">
          <span class="font-medium text-slate-700 truncate pr-2">${t('grade_band')} ${band === '9+' ? '9+' : band} (${info.count})</span>
          <span class="font-bold text-[#0a2a52]">${pct}%</span>
        </div>
        <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div class="bg-gradient-to-r from-[#004b9b] to-[#38bdf8] h-2.5 rounded-full transition-all" style="width: ${pct}%"></div>
        </div>`;
      container.appendChild(item);
    });
    return;
  }

  const groups = {};
  activeStaff.forEach(s => {
    const key = jawatanTanpaGred(s.jawatan);
    if (!groups[key]) groups[key] = { count: 0, dueMonths: 0, paidMonths: 0 };
    groups[key].count += 1;
    for (let m = 1; m <= refMonth; m++) {
      if (!s.dikecualikan.includes(m)) {
        groups[key].dueMonths += 1;
        const paid = payments.some(p => p.idStaf === s.id && p.bulan === m && p.status === 'Disahkan');
        if (paid) groups[key].paidMonths += 1;
      }
    }
  });

  Object.entries(groups)
    .sort((a, b) => b[1].count - a[1].count)
    .forEach(([jawatan, info]) => {
      const pct = info.dueMonths ? Math.round((info.paidMonths / info.dueMonths) * 100) : 100;
      const item = document.createElement('div');
      item.className = 'space-y-1';
      item.innerHTML = `
        <div class="flex justify-between text-xs">
          <span class="font-medium text-slate-700 truncate pr-2">${jawatan} (${info.count})</span>
          <span class="font-bold text-[#0a2a52]">${pct}%</span>
        </div>
        <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div class="bg-gradient-to-r from-[#004b9b] to-[#38bdf8] h-2.5 rounded-full transition-all" style="width: ${pct}%"></div>
        </div>
      `;
      container.appendChild(item);
    });
}

document.getElementById('btnSubmitPayment').addEventListener('click', async () => {
  const target = getActiveTargetStaff();
  const profile = getProfileStaff();
  const months = Array.from(state.selectedMonths).sort((a, b) => a - b);
  if (!target || months.length === 0) return;

  const btn = document.getElementById('btnSubmitPayment');
  btn.disabled = true;
  btn.textContent = t('saving');

  try {
    const payerName = profile ? profile.nama : target.nama;
    const catatan = state.payForOther && profile && profile.id !== target.id
      ? `Dibayar oleh: ${profile.nama}`
      : '';

    const res = await fetch(GAS_API_URL, {
      method: 'POST',
      body: JSON.stringify({
        action: 'submitPayment',
        idStaf: target.id,
        months,
        year: state.year,
        dibayarOleh: payerName,
        catatan
      })
    });
    const json = await res.json();
    if (!json.ok) {
      alert(json.message);
      return;
    }

    const totalRm = months.length * target.kadar;
    const bulanText = months.map(m => monthNames()[m - 1]).join(', ');
    const refIds = json.transactions.map(t => t.idTx).join(', ');
    const waLines = [
      `Assalamualaikum Dr. Amirah,`,
      `Saya telah membuat bayaran yuran Kelab Budaya Korporat ${state.year}:`,
      `• Nama Ahli: ${target.nama}`,
      `• Jawatan: ${target.jawatan}`,
      `• Bulan: ${bulanText}`,
      `• Jumlah: RM ${totalRm.toFixed(2)}`,
      catatan ? `• Catatan: ${catatan}` : '',
      `• Rujukan: ${refIds}`,
      `Berikut saya lampirkan resit bayaran.`
    ].filter(Boolean).join('\n');

    state.lastWhatsappText = waLines;
    const waPhone = (state.data && state.data.settings.noWhatsapp) || '60195334020';
    const waUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(waLines)}`;

    document.getElementById('linkWhatsappDirect').href = waUrl;
    document.getElementById('qrAndWhatsappBox').classList.remove('hidden');

    state.selectedMonths.clear();
    await fetchDashboardData();
    window.open(waUrl, '_blank');
  } catch (err) {
    alert(t('server_error'));
  } finally {
    btn.disabled = false;
    btn.textContent = t('submit_payment');
  }
});

async function cancelPendingPayment(idTx) {
  if (!confirm(t('cancel_confirm'))) return;
  const profile = getProfileStaff();
  const res = await fetch(GAS_API_URL, {
    method: 'POST',
    body: JSON.stringify({
      action: 'cancelPendingByUser',
      idTx,
      actorName: profile ? profile.nama : 'Staf'
    })
  });
  const json = await res.json();
  alert(json.message);
  if (json.ok) fetchDashboardData();
}

document.getElementById('btnShowQr').addEventListener('click', () => {
  document.getElementById('qrAndWhatsappBox').classList.toggle('hidden');
});

/* ===== v5.2: QR — muat turun sebenar & paparan skrin penuh ===== */
function driveDownloadUrl_(url) {
  const m = String(url || '').match(/[?&]id=([\w-]+)/) || String(url || '').match(/\/d\/([\w-]+)/);
  return m ? 'https://drive.google.com/uc?export=download&id=' + m[1] : '';
}
async function downloadQrImage() {
  const url = (state.data && state.data.settings && state.data.settings.qrImageUrl) || '';
  if (!url) return;
  try {
    const res = await fetch(url, { mode: 'cors' });
    if (!res.ok) throw new Error('fetch gagal');
    const blob = await res.blob();
    const objUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objUrl;
    a.download = 'QR_Kelab_Budaya_Korporat.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objUrl), 4000);
  } catch (e) {
    const dl = driveDownloadUrl_(url);
    window.open(dl || url, '_blank', 'noopener');
  }
}
function openQrFullscreen() {
  const ov = document.getElementById('qrFullscreen');
  if (!ov) return;
  ov.classList.remove('hidden');
  ov.classList.add('flex');
  if (ov.requestFullscreen) ov.requestFullscreen().catch(() => {});
}
function closeQrFullscreen() {
  const ov = document.getElementById('qrFullscreen');
  if (!ov) return;
  ov.classList.add('hidden');
  ov.classList.remove('flex');
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}
document.getElementById('btnDownloadQr').addEventListener('click', (e) => { e.preventDefault(); downloadQrImage(); });
document.getElementById('btnFullscreenQr').addEventListener('click', openQrFullscreen);
document.getElementById('btnDownloadQrFs').addEventListener('click', downloadQrImage);
document.getElementById('btnCloseQrFs').addEventListener('click', closeQrFullscreen);
document.getElementById('qrFullscreen').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeQrFullscreen(); });
document.addEventListener('fullscreenchange', () => {
  const ov = document.getElementById('qrFullscreen');
  if (!document.fullscreenElement && ov && !ov.classList.contains('hidden')) {
    ov.classList.add('hidden');
    ov.classList.remove('flex');
  }
});

document.getElementById('btnCopyWhatsappText').addEventListener('click', () => {
  const text = state.lastWhatsappText || 'Bayaran Yuran Kelab Budaya Korporat KP Bandar Mentakab';
  navigator.clipboard.writeText(text).then(() => alert(t('copied')));
});

document.getElementById('togglePayForOther').addEventListener('change', (e) => {
  state.payForOther = e.target.checked;
  state.selectedMonths.clear();
  const box = document.getElementById('otherStaffSelectorBox');
  if (state.payForOther) {
    box.classList.remove('hidden');
    populateStaffDropdowns();
  } else {
    box.classList.add('hidden');
  }
  renderMonthsAndPayment();
});

function populateStaffDropdowns() {
  if (!state.data) return;
  const sel = document.getElementById('filterGredOther');
  const current = state.otherGradeBand;
  sel.innerHTML = `<option value="">${t('grade_prompt')}</option>` +
    GRADE_BANDS.map(b => `<option value="${b}">${t('grade_label')} ${b === '9+' ? '9+' : b}</option>`).join('') +
    `<option value="ALL">${t('grade_all_option')}</option>`;
  sel.value = current;
  renderFilteredOtherStaff();
  renderFilteredProfileStaff();
}

function renderFilteredOtherStaff() {
  if (!state.data) return;
  const sel = document.getElementById('selectTargetStaff');
  const search = document.getElementById('searchNamaOther');
  sel.disabled = false; search.disabled = false;
  const qVal = search.value.toLowerCase();
  const list = state.data.staff.filter(x =>
    (!state.otherGradeBand || state.otherGradeBand === 'ALL' || getGradeBand(x) === state.otherGradeBand) &&
    (!qVal || x.nama.toLowerCase().includes(qVal))
  );
  sel.innerHTML = `<option value="">${t('grade_prompt_name')}</option>` +
    list.map(x => `<option value="${x.id}">${x.nama} — ${x.jawatan}</option>`).join('');
  if (state.targetStaffId) sel.value = state.targetStaffId;
}

document.getElementById('filterGredOther').addEventListener('change', (e) => {
  state.otherGradeBand = e.target.value;
  renderFilteredOtherStaff();
  state.selectedMonths.clear();
  renderMonthsAndPayment();
});
document.getElementById('searchNamaOther').addEventListener('input', () => {
  renderFilteredOtherStaff();
  state.selectedMonths.clear();
  renderMonthsAndPayment();
});
document.getElementById('selectTargetStaff').addEventListener('change', (e) => {
  state.targetStaffId = e.target.value;
  state.selectedMonths.clear();
  renderMonthsAndPayment();
});

function openProfileModal() {
  populateStaffDropdowns();
  document.getElementById('profileModal').classList.remove('hidden');
}
function renderFilteredProfileStaff() {
  if (!state.data) return;
  const sel = document.getElementById('profileSelectStaff');
  const search = document.getElementById('profileSearchNama');
  document.querySelectorAll('#profileGradeBands .grade-band-btn').forEach(b => {
    b.setAttribute('aria-pressed', b.dataset.gradeBand === state.profileGradeBand ? 'true' : 'false');
  });
  if (!state.profileGradeBand) {
    sel.innerHTML = `<option value="">${t('grade_first_ph')}</option>`;
    sel.disabled = true; search.disabled = true;
    return;
  }
  sel.disabled = false; search.disabled = false;
  const qVal = search.value.toLowerCase();
  const list = state.data.staff.filter(s =>
    (state.profileGradeBand === 'ALL' || getGradeBand(s) === state.profileGradeBand) &&
    (!qVal || s.nama.toLowerCase().includes(qVal))
  );
  sel.innerHTML = `<option value="">${t('grade_prompt_name')}</option>` +
    list.map(s => `<option value="${s.id}">${s.nama} (${s.jawatan})</option>`).join('');
  if (state.profileStaffId) sel.value = state.profileStaffId;
  refreshPinArea();
}

document.querySelectorAll('#profileGradeBands .grade-band-btn').forEach(b => {
  b.addEventListener('click', () => { state.profileGradeBand = b.dataset.gradeBand; renderFilteredProfileStaff(); });
});
document.getElementById('btnGradeAll').addEventListener('click', () => { state.profileGradeBand = 'ALL'; renderFilteredProfileStaff(); });

/* v4: Tiada tukar profil — log keluar dahulu untuk tukar pengguna */
function doLogout() {
  localStorage.removeItem('kbk_profile_id');
  state.profileStaffId = '';
  state.selectedMonths.clear();
  state.profileGradeBand = '';
  renderAll();
  openProfileModal();
}
document.getElementById('btnLogout').addEventListener('click', doLogout);
document.getElementById('btnLogoutMain').addEventListener('click', doLogout);
document.getElementById('profileSelectStaff').addEventListener('change', refreshPinArea);
document.getElementById('btnCloseProfileModal').addEventListener('click', () => {
  document.getElementById('profileModal').classList.add('hidden');
});
document.getElementById('profileSearchNama').addEventListener('input', renderFilteredProfileStaff);
/* v4: Log masuk ahli dengan PIN (daftar kali pertama / log masuk biasa) */
function showMemberPinError(msg) {
  const err = document.getElementById('memberPinError');
  err.textContent = msg;
  err.classList.remove('hidden');
}
function refreshPinArea() {
  const area = document.getElementById('pinArea');
  const sel = document.getElementById('profileSelectStaff');
  const st = state.data ? state.data.staff.find(s => s.id === sel.value) : null;
  if (!st) { area.classList.add('hidden'); return; }
  area.classList.remove('hidden');
  document.getElementById('memberPinError').classList.add('hidden');
  document.getElementById('pinAreaHint').textContent = st.adaPin ? t('pin_hint_login') : t('pin_hint_register');
  document.getElementById('inputMemberPin2').classList.toggle('hidden', !!st.adaPin);
}
function completeLogin(idStaf) {
  state.profileStaffId = idStaf;
  localStorage.setItem('kbk_profile_id', idStaf);
  state.selectedMonths.clear();
  document.getElementById('inputMemberPin').value = '';
  document.getElementById('inputMemberPin2').value = '';
  document.getElementById('profileModal').classList.add('hidden');
  renderAll();
  maybeShowInstallBanner();
}
document.getElementById('btnSaveProfile').addEventListener('click', async () => {
  const selectedId = document.getElementById('profileSelectStaff').value;
  if (!selectedId) return alert(t('choose_name_alert'));
  const st = state.data.staff.find(s => s.id === selectedId);
  const pin = document.getElementById('inputMemberPin').value.trim();
  const btn = document.getElementById('btnSaveProfile');
  btn.disabled = true;
  try {
    if (st && st.adaPin) {
      if (!pin) { showMemberPinError(t('pin_err_empty')); return; }
      const res = await apiPost({ action: 'memberLogin', idStaf: selectedId, pin });
      if (!res.ok) { showMemberPinError(res.message || 'PIN tidak tepat.'); return; }
    } else {
      const pin2 = document.getElementById('inputMemberPin2').value.trim();
      if (!/^\d{4,6}$/.test(pin)) { showMemberPinError(t('pin_err_short')); return; }
      if (pin !== pin2) { showMemberPinError(t('pin_err_mismatch')); return; }
      const res = await apiPost({ action: 'memberSetPin', idStaf: selectedId, pin });
      if (!res.ok) { showMemberPinError(res.message || 'Tidak berjaya.'); return; }
      if (st) st.adaPin = true;
    }
    completeLogin(selectedId);
  } catch (err) {
    showMemberPinError('Ralat sambungan. Cuba lagi.');
  } finally {
    btn.disabled = false;
  }
});

['btnAdminDesktop', 'btnAdminMobile'].forEach(id => {
  document.getElementById(id).addEventListener('click', () => {
    document.getElementById('pinErrorText').classList.add('hidden');
    document.getElementById('inputAdminPin').value = '';
    document.getElementById('pinModal').classList.remove('hidden');
  });
});

document.getElementById('btnClosePinModal').addEventListener('click', () => {
  document.getElementById('pinModal').classList.add('hidden');
});

document.getElementById('btnVerifyPin').addEventListener('click', async () => {
  const pin = document.getElementById('inputAdminPin').value.trim();
  if (!pin) return;
  const url = new URL(GAS_API_URL);
  url.searchParams.set('action', 'verifyPin');
  url.searchParams.set('pin', pin);
  const res = await fetch(url.toString());
  const json = await res.json();
  if (json.ok) {
    state.adminPin = pin;
    document.getElementById('pinModal').classList.add('hidden');
    document.getElementById('adminPanel').classList.remove('hidden');
    await fetchDashboardData();
    document.getElementById('adminPanel').scrollIntoView({ behavior: 'smooth' });
  } else {
    const errEl = document.getElementById('pinErrorText');
    errEl.textContent = json.message || 'PIN tidak sah.';
    errEl.classList.remove('hidden');
  }
});

document.getElementById('btnAdminLogout').addEventListener('click', () => {
  state.adminPin = '';
  document.getElementById('adminPanel').classList.add('hidden');
});

document.querySelectorAll('.admin-tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.admin-tab-btn').forEach(b => {
      b.classList.remove('bg-[#004b9b]', 'text-white');
      b.classList.add('bg-slate-100', 'text-slate-700');
    });
    btn.classList.add('bg-[#004b9b]', 'text-white');
    btn.classList.remove('bg-slate-100', 'text-slate-700');

    document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.add('hidden'));
    document.getElementById(btn.dataset.adminTab).classList.remove('hidden');
  });
});

function renderAdminPanel() {
  if (!state.data || !state.adminPin) return;
  const profile = getProfileStaff();
  const adminName = profile ? profile.nama : 'Dr. Amirah (Bendahari)';

  const searchP = document.getElementById('adminSearchPayment').value.toLowerCase();
  const filterS = document.getElementById('adminFilterPaymentStatus').value;
  const tbodyP = document.getElementById('adminPaymentsTableBody');
  tbodyP.innerHTML = '';

  state.data.payments
    .filter(p => (filterS === 'ALL' || p.status === filterS))
    .filter(p => !searchP || (p.namaPenerima || '').toLowerCase().includes(searchP) || monthNames()[p.bulan - 1].toLowerCase().includes(searchP))
    .forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="p-2.5 font-medium">${p.namaPenerima}</td>
        <td class="p-2.5">${monthNames()[p.bulan - 1]} ${p.tahun}</td>
        <td class="p-2.5 font-bold">RM${p.jumlah}</td>
        <td class="p-2.5 text-slate-500">${p.dibayarOleh || '-'}</td>
        <td class="p-2.5">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${p.status === 'Disahkan' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
            ${p.status}
          </span>
        </td>
        <td class="p-2.5 text-right space-x-1.5">
          ${p.status === 'Menunggu Semakan'
            ? `<button data-act="Disahkan" class="bg-emerald-600 text-white px-2.5 py-1 rounded font-semibold">Sah</button>
               <button data-act="Batal" class="bg-rose-600 text-white px-2.5 py-1 rounded font-semibold">Tolak</button>`
            : `<button data-act="TarikSah" class="bg-slate-200 text-slate-700 px-2.5 py-1 rounded font-semibold">Tarik Sah</button>`
          }
        </td>
      `;
      tr.querySelectorAll('button').forEach(b => {
        b.addEventListener('click', async () => {
          const decision = b.dataset.act;
          if (!confirm(`Teruskan tindakan "${decision}" untuk ${p.namaPenerima}?`)) return;
          const res = await fetch(GAS_API_URL, {
            method: 'POST',
            body: JSON.stringify({ action: 'adminReviewPayment', pin: state.adminPin, idTx: p.idTx, decision, adminName })
          });
          const json = await res.json();
          alert(json.message);
          if (json.ok) fetchDashboardData();
        });
      });
      tbodyP.appendChild(tr);
    });

  const tbodyA = document.getElementById('adminAliranTableBody');
  tbodyA.innerHTML = '';
  (state.data.adminAliran || []).forEach(a => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="p-2.5">${a.tarikh}</td>
      <td class="p-2.5 font-semibold ${a.jenis === 'Masuk' ? 'text-blue-800' : 'text-rose-600'}">${a.jenis}</td>
      <td class="p-2.5">${a.kategori}</td>
      <td class="p-2.5">${a.perkara}</td>
      <td class="p-2.5 font-bold">RM${Number(a.jumlah).toFixed(2)}</td>
      <td class="p-2.5 text-right">
        ${a.rujukanId ? '<span class="text-slate-400">Auto</span>' : '<button class="text-rose-600 hover:underline font-semibold">Padam</button>'}
      </td>
    `;
    const delBtn = tr.querySelector('button');
    if (delBtn) {
      delBtn.addEventListener('click', async () => {
        if (!confirm('Padam rekod aliran tunai ini?')) return;
        const res = await fetch(GAS_API_URL, {
          method: 'POST',
          body: JSON.stringify({ action: 'adminDeleteAliran', pin: state.adminPin, idRekod: a.idRekod, adminName })
        });
        const json = await res.json();
        alert(json.message);
        if (json.ok) fetchDashboardData();
      });
    }
    tbodyA.appendChild(tr);
  });

  const qStaff = document.getElementById('adminSearchStaff').value.toLowerCase();
  const tbodyS = document.getElementById('adminStaffTableBody');
  tbodyS.innerHTML = '';
  state.data.staff
    .filter(s => !qStaff || s.nama.toLowerCase().includes(qStaff) || s.jawatan.toLowerCase().includes(qStaff))
    .forEach(s => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="p-2.5 font-medium">${s.nama}</td>
        <td class="p-2.5">${s.jawatan}</td>
        <td class="p-2.5 font-semibold">RM${s.kadar}</td>
        <td class="p-2.5">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${s.status === 'Aktif' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}">
            ${s.status}
          </span>
        </td>
        <td class="p-2.5 text-center">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${s.adaPin ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-500'}">${s.adaPin ? t('pin_set') : t('pin_unset')}</span>
        </td>
        <td class="p-2.5 text-right whitespace-nowrap">
          <button class="text-[#0a2a52] hover:underline font-semibold">Edit</button>
          ${s.adaPin ? `<button class="btn-reset-pin text-rose-600 hover:underline font-semibold ml-2">${t('reset_pin')}</button>` : ''}
        </td>
      `;
      tr.querySelector('button').addEventListener('click', () => openStaffEditModal(s));
      const resetBtn = tr.querySelector('.btn-reset-pin');
      if (resetBtn) resetBtn.addEventListener('click', async () => {
        if (!confirm(t('reset_pin_confirm'))) return;
        const res = await apiPost({ action: 'adminResetMemberPin', pin: state.adminPin, idStaf: s.id });
        alert(res.message);
        if (res.ok) { s.adaPin = false; renderAdminPanel(); }
      });
      tbodyS.appendChild(tr);
    });

  document.getElementById('setBakiPermulaan').value = state.data.settings.bakiPermulaan;
  renderArrears();
  renderAdminPengumuman();
  renderAdminAjk();
  renderAdminCadangan();
}

document.getElementById('adminSearchPayment').addEventListener('input', renderAdminPanel);
document.getElementById('adminFilterPaymentStatus').addEventListener('change', renderAdminPanel);
document.getElementById('adminSearchStaff').addEventListener('input', renderAdminPanel);

document.getElementById('formAddAliran').addEventListener('submit', async (e) => {
  e.preventDefault();
  const profile = getProfileStaff();
  const res = await fetch(GAS_API_URL, {
    method: 'POST',
    body: JSON.stringify({
      action: 'adminAddAliran',
      pin: state.adminPin,
      tarikh: document.getElementById('aliranTarikh').value,
      jenis: document.getElementById('aliranJenis').value,
      kategori: document.getElementById('aliranKategori').value,
      perkara: document.getElementById('aliranPerkara').value,
      jumlah: document.getElementById('aliranJumlah').value,
      adminName: profile ? profile.nama : 'Bendahari'
    })
  });
  const json = await res.json();
  alert(json.message);
  if (json.ok) {
    document.getElementById('formAddAliran').reset();
    fetchDashboardData();
  }
});

function openStaffEditModal(staffObj = null) {
  document.getElementById('staffEditModalTitle').textContent = staffObj ? 'Kemaskini Maklumat Ahli' : 'Tambah Ahli Baharu';
  document.getElementById('editStaffId').value = staffObj ? staffObj.id : '';
  document.getElementById('editStaffNama').value = staffObj ? staffObj.nama : '';
  document.getElementById('editStaffJawatan').value = staffObj ? staffObj.jawatan : '';
  document.getElementById('editStaffStatus').value = staffObj ? staffObj.status : 'Aktif';
  document.getElementById('editStaffExempt').value = staffObj ? staffObj.dikecualikan.join(',') : '';
  document.getElementById('editStaffTelefon').value = staffObj ? (staffObj.telefon || '') : '';
  document.getElementById('editStaffLahir').value = staffObj ? (staffObj.tarikhLahir || '') : '';
  document.getElementById('staffEditModal').classList.remove('hidden');
}

document.getElementById('btnNewStaffModal').addEventListener('click', () => openStaffEditModal(null));
document.getElementById('btnCloseStaffEditModal').addEventListener('click', () => {
  document.getElementById('staffEditModal').classList.add('hidden');
});

document.getElementById('btnSaveStaffEdit').addEventListener('click', async () => {
  const profile = getProfileStaff();
  const res = await fetch(GAS_API_URL, {
    method: 'POST',
    body: JSON.stringify({
      action: 'adminSaveStaff',
      pin: state.adminPin,
      idStaf: document.getElementById('editStaffId').value,
      nama: document.getElementById('editStaffNama').value.trim(),
      jawatan: document.getElementById('editStaffJawatan').value.trim(),
      status: document.getElementById('editStaffStatus').value,
      dikecualikan: document.getElementById('editStaffExempt').value.trim(),
      telefon: document.getElementById('editStaffTelefon').value.trim(),
      tarikhLahir: document.getElementById('editStaffLahir').value,
      adminName: profile ? profile.nama : 'Bendahari'
    })
  });
  const json = await res.json();
  alert(json.message);
  if (json.ok) {
    document.getElementById('staffEditModal').classList.add('hidden');
    fetchDashboardData();
  }
});

document.getElementById('formAdminSettings').addEventListener('submit', async (e) => {
  e.preventDefault();
  const fileInput = document.getElementById('setQrFile');
  let qrBase64 = '';
  let qrMimeType = '';

  if (fileInput.files && fileInput.files[0]) {
    const file = fileInput.files[0];
    qrMimeType = file.type;
    qrBase64 = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.readAsDataURL(file);
    });
  }

  const profile = getProfileStaff();
  const res = await fetch(GAS_API_URL, {
    method: 'POST',
    body: JSON.stringify({
      action: 'adminSaveSettings',
      pin: state.adminPin,
      bakiPermulaan: document.getElementById('setBakiPermulaan').value,
      newPin: document.getElementById('setNewPin').value,
      qrBase64,
      qrMimeType,
      adminName: profile ? profile.nama : 'Bendahari'
    })
  });
  const json = await res.json();
  alert(json.message);
  if (json.ok) {
    const newPinVal = document.getElementById('setNewPin').value.trim();
    if (newPinVal) state.adminPin = newPinVal;
    document.getElementById('setNewPin').value = '';
    fileInput.value = '';
    fetchDashboardData();
  }
});

document.getElementById('btnExportCsv').addEventListener('click', () => {
  if (!state.data) return;
  const rows = [['Tarikh', 'Jenis', 'Kategori', 'Perkara', 'Jumlah (RM)']];
  (state.data.adminAliran || []).forEach(a => {
    rows.push([a.tarikh, a.jenis, a.kategori, `"${a.perkara.replace(/"/g, '""')}"`, a.jumlah]);
  });
  const csvContent = 'data:text/csv;charset=utf-8,' + rows.map(r => r.join(',')).join('\n');
  const link = document.createElement('a');
  link.setAttribute('href', encodeURI(csvContent));
  link.setAttribute('download', `Laporan_Kewangan_Kelab_${state.year}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

document.getElementById('yearSelectDesktop').addEventListener('change', (e) => {
  state.year = Number(e.target.value);
  state.selectedMonths.clear();
  fetchDashboardData();
});


/* ================= Ciri Baharu v3 ================= */
function escHtml(x) {
  return String(x == null ? '' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function normalizePhone(p) {
  let d = String(p || '').replace(/\D/g, '');
  if (d.startsWith('0')) d = '6' + d;
  return d;
}
function adminName_() { const pr = getProfileStaff(); return pr ? pr.nama : 'Bendahari'; }
async function postAction_(payload) {
  const res = await fetch(GAS_API_URL, { method: 'POST', body: JSON.stringify(payload) });
  return res.json();
}

/* #7 Pengumuman (paparan awam) */
function renderPengumuman() {
  const sec = document.getElementById('sectionPengumuman');
  const list = document.getElementById('pengumumanList');
  const items = (state.data && state.data.pengumuman) || [];
  if (!items.length) { sec.classList.add('hidden'); return; }
  sec.classList.remove('hidden');
  list.innerHTML = items.map(a => `
    <article class="border-b border-slate-100 pb-2.5 last:border-0 last:pb-0">
      <div class="flex items-baseline justify-between gap-2">
        <h4 class="text-sm font-bold text-slate-800">${escHtml(a.tajuk)}</h4>
        <span class="text-[11px] text-slate-400 whitespace-nowrap">${escHtml(a.tarikh)}</span>
      </div>
      <p class="text-xs text-slate-600 mt-0.5 whitespace-pre-line">${escHtml(a.kandungan)}</p>
    </article>`).join('');
}

/* #20 Hari lahir bulan ini */
function renderBirthday() {
  const sec = document.getElementById('sectionHariLahir');
  const list = document.getElementById('birthdayList');
  const now = new Date();
  const thisMonth = now.getMonth() + 1;
  const celebrants = (state.data ? state.data.staff : [])
    .filter(x => x.tarikhLahir && Number(String(x.tarikhLahir).substring(5, 7)) === thisMonth && x.status === 'Aktif')
    .sort((a, b) => Number(String(a.tarikhLahir).substring(8, 10)) - Number(String(b.tarikhLahir).substring(8, 10)));
  if (!celebrants.length) { sec.classList.add('hidden'); return; }
  sec.classList.remove('hidden');
  list.innerHTML = celebrants.map(x => {
    const day = Number(String(x.tarikhLahir).substring(8, 10));
    return `<div class="flex items-center gap-2.5">
      <span class="w-9 h-9 rounded-full bg-[#e8f1fa] text-[#004b9b] font-extrabold flex items-center justify-center text-sm flex-shrink-0">${day}</span>
      <div><p class="font-semibold text-slate-700">${escHtml(x.nama)}</p>
      <p class="text-[11px] text-slate-400">${day} ${monthNames()[thisMonth - 1]} — ${escHtml(jawatanTanpaGred(x.jawatan))}</p></div>
    </div>`;
  }).join('');
}

/* #17 AJK (paparan awam) */
function renderAjkPublic() {
  const list = document.getElementById('ajkList');
  const items = [...((state.data && state.data.ajk) || [])].sort((a, b) => (Number(a.turutan) || 99) - (Number(b.turutan) || 99));
  if (!items.length) { list.innerHTML = `<p class="text-slate-400">${t('ajk_empty')}</p>`; return; }
  list.innerHTML = items.map(a => `
    <div class="flex items-center justify-between gap-2">
      <div>
        <p class="text-[10px] font-bold uppercase tracking-wider text-[#004b9b]">${escHtml(a.peranan)}</p>
        <p class="font-semibold text-slate-700">${escHtml(a.nama)}</p>
      </div>
      ${a.telefon ? `<a href="https://wa.me/${normalizePhone(a.telefon)}" target="_blank" rel="noopener" class="text-[11px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1.5 rounded-lg flex-shrink-0">WhatsApp</a>` : ''}
    </div>`).join('');
}

/* #19 Peti cadangan tanpa nama — tiada maklumat profil dihantar */
document.getElementById('btnSubmitCadangan').addEventListener('click', async () => {
  const mesej = document.getElementById('cadanganMesej').value.trim();
  if (!mesej) return alert(t('sugg_ph'));
  const btn = document.getElementById('btnSubmitCadangan');
  btn.disabled = true;
  try {
    const json = await postAction_({ action: 'submitCadangan', kategori: document.getElementById('cadanganKategori').value, mesej });
    alert(json.message);
    if (json.ok) document.getElementById('cadanganMesej').value = '';
  } catch (e) { alert(t('server_error')); }
  btn.disabled = false;
});

/* #2 Toggle prestasi jawatan / gred */
function setPerfMode_(mode) {
  state.perfMode = mode;
  const bj = document.getElementById('btnPerfJawatan'), bg = document.getElementById('btnPerfGred');
  const on = 'text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-[#004b9b] text-white';
  const off = 'text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-300';
  bj.className = mode === 'jawatan' ? on : off;
  bg.className = mode === 'gred' ? on : off;
  if (state.data) {
    const activeStaff = state.data.staff.filter(x => x.status === 'Aktif');
    renderJawatanPerformance(activeStaff, state.data.payments, getReferenceMonthLimit(state.year));
  }
}
document.getElementById('btnPerfJawatan').addEventListener('click', () => setPerfMode_('jawatan'));
document.getElementById('btnPerfGred').addEventListener('click', () => setPerfMode_('gred'));

/* #1 Tunggakan + peringatan WhatsApp (admin) */
function renderArrears() {
  const container = document.getElementById('arrearsList');
  if (!container || !state.data) return;
  const refMonth = getReferenceMonthLimit(state.year);
  document.getElementById('arrearsMonthLabel').textContent = `${monthNames()[refMonth - 1]} ${state.year}`;
  const rows = [];
  state.data.staff.filter(x => x.status === 'Aktif' && !x.dikecualikan.includes(refMonth)).forEach(x => {
    const rec = state.data.payments.find(p => p.idStaf === x.id && p.bulan === refMonth);
    if (rec && rec.status === 'Disahkan') return;
    rows.push({ staff: x, pending: !!(rec && rec.status === 'Menunggu Semakan') });
  });
  if (!rows.length) { container.innerHTML = `<p class="text-emerald-700 font-semibold">${t('arrears_none')}</p>`; return; }
  container.innerHTML = '';
  rows.forEach(({ staff: x, pending }) => {
    const phone = normalizePhone(x.telefon);
    const msg = `Assalamualaikum ${x.nama}, peringatan mesra daripada Kelab Budaya Korporat KP Bandar Mentakab: bayaran yuran bagi bulan ${MONTHS_MY[refMonth - 1]} ${state.year} sebanyak RM${x.kadar} masih belum direkodkan. Mohon jasa baik membuat bayaran dan menghantar resit. Terima kasih.`;
    const row = document.createElement('div');
    row.className = 'flex flex-wrap items-center justify-between gap-2 bg-slate-50 border-2 border-slate-300 rounded-lg px-3 py-2';
    row.innerHTML = `
      <div>
        <p class="font-semibold text-slate-700">${escHtml(x.nama)}</p>
        <p class="text-[11px] text-slate-400">${escHtml(x.jawatan)} — RM${x.kadar}</p>
      </div>
      <div class="flex items-center gap-2">
        ${pending ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 text-amber-800">${t('status_pending')}</span>` :
          (phone ? `<a href="https://wa.me/${phone}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg">${t('remind_btn')}</a>`
                 : `<span class="text-slate-400 font-medium">${t('no_phone')}</span>`) +
          `<button type="button" class="btn-mark-paid bg-[#004b9b] hover:bg-[#0a2a52] text-white font-bold px-3 py-1.5 rounded-lg">${t('mark_paid_btn')}</button>`}
      </div>`;
    const mpBtn = row.querySelector('.btn-mark-paid');
    if (mpBtn) mpBtn.addEventListener('click', async () => {
      const msgConfirm = t('mark_paid_confirm').replace('{nama}', x.nama).replace('{bulan}', monthNames()[refMonth - 1]).replace('{tahun}', state.year).replace('{kadar}', x.kadar);
      if (!confirm(msgConfirm)) return;
      mpBtn.disabled = true;
      const json = await postAction_({ action: 'adminMarkPaid', pin: state.adminPin, idStaf: x.id, bulan: refMonth, tahun: state.year, adminName: adminName_() });
      alert(json.message);
      if (json.ok) { await fetchDashboardData(); renderAdminPanel(); }
      else mpBtn.disabled = false;
    });
    container.appendChild(row);
  });
}

/* #3 Laporan suku tahun (admin) */
function buildReportHtml_() {
  const q = Number(document.getElementById('laporanSuku').value);
  const { summary, payments } = state.data;
  const start = (q - 1) * 3;
  const idx = [start, start + 1, start + 2];
  const sum = arr => idx.reduce((a, i) => a + (arr[i] || 0), 0);
  const masukQ = sum(summary.monthlyMasuk), keluarQ = sum(summary.monthlyKeluar);
  let bakiAwalQ = summary.bakiPermulaan;
  for (let i = 0; i < start; i++) bakiAwalQ += (summary.monthlyMasuk[i] || 0) - (summary.monthlyKeluar[i] || 0);
  const yuranQ = payments.filter(p => p.status === 'Disahkan' && idx.includes(p.bulan - 1)).reduce((a, p) => a + p.jumlah, 0);
  const lainMasukQ = masukQ - yuranQ;
  const bakiAkhirQ = bakiAwalQ + masukQ - keluarQ;
  const katQ = {};
  (state.data.adminAliran || []).filter(a => a.jenis === 'Keluar' && idx.includes(new Date(a.tarikh).getMonth()))
    .forEach(a => { katQ[a.kategori] = (katQ[a.kategori] || 0) + Number(a.jumlah); });
  const rm = n => 'RM ' + Number(n).toFixed(2);
  const katRows = Object.entries(katQ).map(([k, v]) => `<tr><td style="padding:4px 8px 4px 24px;">${escHtml(k)}</td><td style="padding:4px 8px;text-align:right;">${rm(v)}</td></tr>`).join('');
  return `
    <div style="font-family:Georgia,'Times New Roman',serif;color:#0a2a52;">
      <p style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#004b9b;margin:0;">Kementerian Kesihatan Malaysia</p>
      <h2 style="margin:2px 0;">Klinik Pergigian Bandar Mentakab — Kelab Budaya Korporat</h2>
      <h3 style="margin:2px 0 12px;">Laporan Kewangan Suku Tahun ${q} / Quarterly Financial Report Q${q} — ${state.year}</h3>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:12px;">
      <tr style="background:#e8f1fa;"><td style="padding:6px 8px;font-weight:bold;">Baki Awal Suku / Opening Balance</td><td style="padding:6px 8px;text-align:right;font-weight:bold;">${rm(bakiAwalQ)}</td></tr>
      <tr><td style="padding:6px 8px;">Yuran Bulanan Disahkan / Confirmed Monthly Fees</td><td style="padding:6px 8px;text-align:right;">${rm(yuranQ)}</td></tr>
      <tr><td style="padding:6px 8px;">Lain-lain Masuk / Other Income</td><td style="padding:6px 8px;text-align:right;">${rm(lainMasukQ)}</td></tr>
      <tr><td style="padding:6px 8px;">Jumlah Perbelanjaan Keluar / Total Expenses</td><td style="padding:6px 8px;text-align:right;">${rm(keluarQ)}</td></tr>
      ${katRows}
      <tr style="background:#004b9b;color:#fff;"><td style="padding:6px 8px;font-weight:bold;">Baki Akhir Suku / Closing Balance</td><td style="padding:6px 8px;text-align:right;font-weight:bold;">${rm(bakiAkhirQ)}</td></tr>
    </table>
    <p style="font-size:11px;color:#64748b;margin-top:10px;">Dijana pada / Generated on ${new Date().toLocaleDateString('ms-MY')} oleh / by ${escHtml(adminName_())} (Bendahari / Treasurer)</p>`;
}
document.getElementById('btnGenerateReport').addEventListener('click', () => {
  if (!state.data) return;
  state.reportHtml = buildReportHtml_();
  document.getElementById('laporanPreview').innerHTML = state.reportHtml;
});
document.getElementById('btnPrintReport').addEventListener('click', () => {
  if (!state.reportHtml) document.getElementById('btnGenerateReport').click();
  const w = window.open('', '_blank');
  w.document.write(`<html><head><title>Laporan Suku Tahun</title></head><body>${state.reportHtml}</body></html>`);
  w.document.close();
  w.focus();
  w.print();
});

/* #7 Admin: pengumuman */
function renderAdminPengumuman() {
  const list = document.getElementById('adminPengumumanList');
  if (!list || !state.data) return;
  const items = state.data.pengumuman || [];
  list.innerHTML = items.length ? '' : '<p class="text-slate-400">—</p>';
  items.forEach(a => {
    const row = document.createElement('div');
    row.className = 'flex items-start justify-between gap-2 bg-slate-50 border-2 border-slate-300 rounded-lg px-3 py-2';
    row.innerHTML = `<div><p class="font-bold text-slate-700">${escHtml(a.tajuk)} <span class="font-normal text-slate-400">(${escHtml(a.tarikh)})</span></p><p class="text-slate-500 whitespace-pre-line">${escHtml(a.kandungan)}</p></div>`;
    const del = document.createElement('button');
    del.className = 'text-rose-600 hover:underline font-semibold flex-shrink-0';
    del.textContent = t('delete_btn');
    del.addEventListener('click', async () => {
      if (!confirm('Padam pengumuman ini?')) return;
      const json = await postAction_({ action: 'adminDeletePengumuman', pin: state.adminPin, id: a.id, adminName: adminName_() });
      alert(json.message);
      if (json.ok) fetchDashboardData();
    });
    row.appendChild(del);
    list.appendChild(row);
  });
}
document.getElementById('formAddPengumuman').addEventListener('submit', async (e) => {
  e.preventDefault();
  const json = await postAction_({ action: 'adminAddPengumuman', pin: state.adminPin, tajuk: document.getElementById('pengTajuk').value.trim(), kandungan: document.getElementById('pengKandungan').value.trim(), adminName: adminName_() });
  alert(json.message);
  if (json.ok) { e.target.reset(); fetchDashboardData(); }
});

/* #17 Admin: AJK */
function renderAdminAjk() {
  const sel = document.getElementById('ajkSelectStaff');
  if (!sel || !state.data) return;
  sel.innerHTML = state.data.staff.map(x => `<option value="${escHtml(x.nama)}" data-telefon="${escHtml(x.telefon || '')}">${escHtml(x.nama)} — ${escHtml(x.jawatan)}</option>`).join('');
  const list = document.getElementById('adminAjkList');
  const items = state.data.ajk || [];
  list.innerHTML = items.length ? '' : '<p class="text-slate-400">—</p>';
  items.forEach(a => {
    const row = document.createElement('div');
    row.className = 'flex items-center justify-between gap-2 bg-slate-50 border-2 border-slate-300 rounded-lg px-3 py-2';
    row.innerHTML = `<p><span class="font-bold text-[#004b9b]">${escHtml(a.peranan)}</span> — <span class="font-semibold text-slate-700">${escHtml(a.nama)}</span> <span class="text-slate-400">${escHtml(a.telefon || '')}</span></p>`;
    const actions = document.createElement('div');
    actions.className = 'flex gap-2 flex-shrink-0';
    const edit = document.createElement('button');
    edit.className = 'text-[#004b9b] hover:underline font-semibold'; edit.textContent = t('edit_btn');
    edit.addEventListener('click', () => {
      document.getElementById('ajkEditId').value = a.id;
      document.getElementById('ajkPeranan').value = a.peranan;
      document.getElementById('ajkSelectStaff').value = a.nama;
      document.getElementById('ajkTelefon').value = a.telefon || '';
      document.getElementById('ajkTurutan').value = a.turutan;
    });
    const del = document.createElement('button');
    del.className = 'text-rose-600 hover:underline font-semibold'; del.textContent = t('delete_btn');
    del.addEventListener('click', async () => {
      if (!confirm('Padam rekod AJK ini?')) return;
      const json = await postAction_({ action: 'adminDeleteAjk', pin: state.adminPin, idAjk: a.id, adminName: adminName_() });
      alert(json.message);
      if (json.ok) fetchDashboardData();
    });
    actions.appendChild(edit); actions.appendChild(del);
    row.appendChild(actions);
    list.appendChild(row);
  });
}
document.getElementById('ajkSelectStaff').addEventListener('change', (e) => {
  const tel = e.target.selectedOptions[0] ? (e.target.selectedOptions[0].dataset.telefon || '') : '';
  if (tel) document.getElementById('ajkTelefon').value = tel;
});
document.getElementById('formSaveAjk').addEventListener('submit', async (e) => {
  e.preventDefault();
  const json = await postAction_({ action: 'adminSaveAjk', pin: state.adminPin, idAjk: document.getElementById('ajkEditId').value, peranan: document.getElementById('ajkPeranan').value, nama: document.getElementById('ajkSelectStaff').value, telefon: document.getElementById('ajkTelefon').value.trim(), turutan: document.getElementById('ajkTurutan').value, adminName: adminName_() });
  alert(json.message);
  if (json.ok) { document.getElementById('ajkEditId').value = ''; e.target.reset(); document.getElementById('ajkTurutan').value = 99; fetchDashboardData(); }
});

/* #19 Admin: cadangan ahli */
function renderAdminCadangan() {
  const list = document.getElementById('adminCadanganList');
  if (!list || !state.data) return;
  const items = state.data.cadangan || [];
  list.innerHTML = items.length ? '' : '<p class="text-slate-400">—</p>';
  items.forEach(c => {
    const row = document.createElement('div');
    row.className = 'flex items-start justify-between gap-2 bg-slate-50 border-2 border-slate-300 rounded-lg px-3 py-2';
    row.innerHTML = `<div><p class="font-bold text-slate-700">${escHtml(c.kategori)} <span class="font-normal text-slate-400">(${escHtml(c.tarikh)})</span></p><p class="text-slate-600 whitespace-pre-line">${escHtml(c.mesej)}</p></div>`;
    const del = document.createElement('button');
    del.className = 'text-rose-600 hover:underline font-semibold flex-shrink-0';
    del.textContent = t('delete_btn');
    del.addEventListener('click', async () => {
      if (!confirm('Padam cadangan ini?')) return;
      const json = await postAction_({ action: 'adminDeleteCadangan', pin: state.adminPin, id: c.id, adminName: adminName_() });
      alert(json.message);
      if (json.ok) fetchDashboardData();
    });
    row.appendChild(del);
    list.appendChild(row);
  });
}

document.getElementById('btnLangMs').addEventListener('click', () => { state.lang = 'ms'; localStorage.setItem('kbk_lang', 'ms'); applyLanguage(); });
document.getElementById('btnLangEn').addEventListener('click', () => { state.lang = 'en'; localStorage.setItem('kbk_lang', 'en'); applyLanguage(); });
document.getElementById('btnDarkToggle').addEventListener('click', () => {
  state.dark = !state.dark;
  localStorage.setItem('kbk_dark', state.dark ? '1' : '0');
  applyDarkMode();
  if (state.data) renderCharts(state.data.summary);
});

applyDarkMode();
applyLanguage();
switchTab('ringkasan');
fetchDashboardData();
