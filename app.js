const GAS_API_URL = 'TAMPAL_URL_WEB_APP_GOOGLE_APPS_SCRIPT_DI_SINI';

const MONTHS_MY = [
  'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
  'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'
];

const GAS_CONFIGURED = !GAS_API_URL.includes('TAMPAL_URL');

function esc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function hideSplash() {
  const el = document.getElementById('splash');
  if (!el) return;
  el.classList.add('hide');
  setTimeout(() => el.remove(), 400);
}

const state = {
  year: null,
  chartSig: '',
  settingsDirty: false,
  data: null,
  profileStaffId: localStorage.getItem('kbk_profile_id') || '',
  payForOther: false,
  targetStaffId: '',
  selectedMonths: new Set(),
  adminPin: '',
  lastWhatsappText: '',
  charts: { aliran: null, kategori: null }
};

window.addEventListener('online', () => document.getElementById('networkBanner').classList.add('hidden'));
window.addEventListener('offline', () => document.getElementById('networkBanner').classList.remove('hidden'));

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

const MONTHS_SHORT = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];

const DEFAULT_WA_TEMPLATE = [
  'Assalamualaikum Dr. Amirah,',
  'Saya telah membuat bayaran yuran Kelab Budaya Korporat {tahun}:',
  '• Nama Ahli: {nama}',
  '• Jawatan: {jawatan}',
  '• Bulan: {bulan}',
  '• Jumlah: RM {jumlah}',
  '• Catatan: {catatan}',
  '• Rujukan: {rujukan}',
  'Berikut saya lampirkan resit bayaran.'
].join('\n');

/** Gantikan {ruang} dalam templat; baris yang ruangnya kosong dibuang. */
function buildWhatsappText(template, vals) {
  return String(template || DEFAULT_WA_TEMPLATE).split('\n').map(line => {
    let drop = false;
    const out = line.replace(/\{(\w+)\}/g, (m, k) => {
      if (!(k in vals)) return m;
      const v = vals[k];
      if (v === '' || v == null) drop = true;
      return v;
    });
    return drop ? null : out;
  }).filter(l => l !== null).join('\n');
}

function setHidden(id, hide) {
  document.getElementById(id).classList.toggle('hidden', !!hide);
}

function populateYearSelects(cfg) {
  const from = cfg.tahunMula, to = cfg.tahunAkhir;
  const sig = from + '-' + to;
  ['yearSelectDesktop', 'yearSelectMobile'].forEach(id => {
    const sel = document.getElementById(id);
    if (sel.dataset.sig !== sig) {
      let html = '';
      for (let y = from; y <= to; y++) html += `<option value="${y}">${y}</option>`;
      sel.innerHTML = html;
      sel.dataset.sig = sig;
    }
    sel.value = String(state.year);
  });
}

function arrearsRowsHtml(list, q) {
  const needle = (q || '').toLowerCase();
  const rows = list.filter(r => !needle || r.nama.toLowerCase().includes(needle));
  if (!rows.length) {
    return `<p class="py-4 text-xs text-slate-500">${list.length ? 'Tiada nama sepadan.' : 'Tiada tertunggak buat masa ini.'}</p>`;
  }
  return rows.map(r => `
    <div class="flex items-start justify-between gap-3 py-2.5">
      <div class="min-w-0">
        <p class="text-xs font-semibold text-slate-800 break-words">${esc(r.nama)}</p>
        <p class="text-[11px] text-slate-500">${esc(r.jawatan)}</p>
        <p class="text-[11px] text-rose-700 mt-0.5">${r.bulan.map(m => MONTHS_SHORT[m - 1]).join(', ')}</p>
      </div>
      <span class="text-xs font-bold text-rose-700 whitespace-nowrap">RM ${r.jumlah.toFixed(2)}</span>
    </div>`).join('');
}

function renderTertunggakPublic() {
  const d = state.data;
  const visible = d.settings.paparTertunggak && Array.isArray(d.tertunggak);
  setHidden('sectionTertunggak', !visible);
  if (!visible) return;
  document.getElementById('tertunggakSummary').textContent = d.tertunggak.length
    ? `${d.tertunggak.length} ahli · jumlah RM ${d.jumlahTertunggak.toFixed(2)} (setakat ${d.dueMonths ? MONTHS_MY[d.dueMonths - 1] : 'tiada bulan'} ${d.year})`
    : 'Semua ahli telah menjelaskan yuran setakat ini.';
  document.getElementById('tertunggakList').innerHTML =
    arrearsRowsHtml(d.tertunggak, document.getElementById('tertunggakSearch').value);
}

async function fetchDashboardData() {
  if (!state.session || !state.session.token) return;
  if (!GAS_CONFIGURED) {
    const st = document.getElementById('splashStatus');
    if (st) st.textContent = 'URL Google Apps Script belum ditetapkan dalam app.js';
    setTimeout(hideSplash, 2500);
    return;
  }
  try {
    const ids = [state.profileStaffId, state.payForOther ? state.targetStaffId : ''].filter(Boolean);
    const res = await fetch(GAS_API_URL, { method: 'POST', body: JSON.stringify({ action: 'getDashboard', year: state.year || '', ids: Array.from(new Set(ids)).join(','), pin: state.adminPin || '', token: state.session.token }) });
    const json = await res.json();
    if (json.code === 'AUTH') {
      setSession(null);
      hideSplash();
      if (document.getElementById('authGate').classList.contains('hidden')) showAuthGate();
      return;
    }
    if (!json.ok) throw new Error(json.message || 'Gagal memuatkan data');

    state.data = json;
    state.year = json.year;
    try { renderAll(); } catch (e) { console.error(e); }
    hideSplash();

    if (!state.profileStaffId && !state.profilePrompted && json.staff && json.staff.length > 0) {
      state.profilePrompted = true;
      openProfileModal();
    }
    try { checkNewConfirmations(); } catch (e) { console.error(e); }
  } catch (err) {
    console.error(err);
    document.getElementById('networkBanner').classList.remove('hidden');
    hideSplash();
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
  const { summary, settings: cfg, staff } = state.data;
  const profile = getProfileStaff();

  document.getElementById('badgeYear').textContent = state.year;
  document.getElementById('headingPaymentYear').textContent = `Status Yuran & Rekod Bayaran (${state.year})`;
  populateYearSelects(cfg);
  if (profile) {
    const firstName = profile.nama.split(' ')[0] === 'Dr'
      ? profile.nama.split(' ').slice(0, 2).join(' ')
      : profile.nama.split(' ')[0];
    document.getElementById('welcomeGreeting').textContent = `Selamat Datang, ${firstName}`;
    document.getElementById('welcomeRole').textContent = `${profile.jawatan} • ${profile.status}`;
  } else {
    document.getElementById('welcomeGreeting').textContent = 'Selamat Datang, Tetamu';
    document.getElementById('welcomeRole').textContent = 'Sila tetapkan profil anda';
  }

  const notice = document.getElementById('noticeBox');
  if (cfg.notis && cfg.notis.trim()) {
    notice.textContent = cfg.notis.trim();
    notice.classList.remove('hidden');
  } else {
    notice.classList.add('hidden');
  }

  const showBaki = summary.bakiSemasa != null;
  const showAliran = summary.totalMasuk != null;
  const showPecahan = summary.expenseByCategory != null;

  setHidden('cardBaki', !showBaki);
  setHidden('cardMasuk', !showAliran);
  setHidden('cardKeluar', !showAliran);
  if (showBaki) {
    document.getElementById('kpiBaki').textContent = `RM ${summary.bakiSemasa.toFixed(2)}`;
    document.getElementById('kpiBakiAwal').textContent = `Baki permulaan: RM ${summary.bakiPermulaan.toFixed(2)}`;
  }
  if (showAliran) {
    document.getElementById('kpiMasuk').textContent = `RM ${summary.totalMasuk.toFixed(2)}`;
    document.getElementById('kpiKeluar').textContent = `RM ${summary.totalKeluar.toFixed(2)}`;
  }

  const pm = state.data.pematuhan || { lunas: 0, jumlah: 0 };
  setHidden('cardPematuhan', !state.data.pematuhan);
  setHidden('sectionDashboard', !state.data.pematuhan);
  setHidden('sectionPrestasi', !state.data.pematuhan);
  const pct = pm.jumlah ? Math.round((pm.lunas / pm.jumlah) * 100) : 0;
  document.getElementById('kpiPematuhan').textContent = `${pct}%`;
  document.getElementById('kpiPematuhanSub').textContent =
    `${pm.lunas} / ${pm.jumlah} staf aktif lunas (${MONTHS_MY[state.data.refMonth - 1]})`;

  const badge = document.getElementById('unjuranBakiBadge');
  badge.classList.toggle('hidden', summary.unjuran == null);
  if (summary.unjuran != null) badge.textContent = `Unjuran Akhir Tahun: RM ${summary.unjuran.toFixed(2)}`;

  setHidden('chartsSection', !showAliran && !showPecahan);
  setHidden('cardChartAliran', !showAliran);
  setHidden('cardChartKategori', !showPecahan);
  document.getElementById('cardChartAliran').classList.toggle('lg:col-span-2', showAliran && !showPecahan);
  document.getElementById('cardChartKategori').classList.toggle('lg:col-span-2', showPecahan && !showAliran);

  renderCharts(summary, showAliran, showPecahan);
  renderTertunggakPublic();
  renderMonthsAndPayment();
  renderJawatanPerformance(state.data.jawatan);
  renderAmaran();
  renderHistory();
  renderMobileNav();
  renderProfilSaya();
  renderPengeluaran();

  const qrContainer = document.getElementById('qrImageContainer');
  const btnDownloadQr = document.getElementById('btnDownloadQr');
  if (cfg.qrImageUrl) {
    qrContainer.innerHTML = `<img src="${esc(cfg.qrImageUrl)}" alt="DuitNow QR Kelab" class="w-full h-full object-contain" />`;
    btnDownloadQr.href = cfg.qrImageUrl;
    btnDownloadQr.classList.remove('hidden');
  }

  if (state.adminPin) {
    renderAdminPanel();
  }
}

function renderCharts(summary, showAliran, showPecahan) {
  const sig = JSON.stringify([summary.monthlyMasuk, summary.monthlyKeluar, summary.expenseByCategory, showAliran, showPecahan]);
  if (sig === state.chartSig && (state.charts.aliran || state.charts.kategori || (!showAliran && !showPecahan))) return;
  state.chartSig = sig;

  if (state.charts.aliran) { state.charts.aliran.destroy(); state.charts.aliran = null; }
  if (state.charts.kategori) { state.charts.kategori.destroy(); state.charts.kategori = null; }

  if (showAliran) {
    const ctxAliran = document.getElementById('chartAliranBulanan').getContext('2d');
    state.charts.aliran = new Chart(ctxAliran, {
      type: 'bar',
      data: {
        labels: MONTHS_SHORT,
        datasets: [
          { label: 'Masuk (RM)', data: summary.monthlyMasuk, backgroundColor: '#0d9488', borderRadius: 4 },
          { label: 'Keluar (RM)', data: summary.monthlyKeluar, backgroundColor: '#f43f5e', borderRadius: 4 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  if (showPecahan) {
    const ctxKat = document.getElementById('chartKategoriKeluar').getContext('2d');
    const labels = Object.keys(summary.expenseByCategory);
    const values = Object.values(summary.expenseByCategory);
    state.charts.kategori = new Chart(ctxKat, {
      type: 'doughnut',
      data: {
        labels: labels.length ? labels : ['Tiada Perbelanjaan'],
        datasets: [{
          data: values.length ? values : [1],
          backgroundColor: values.length
            ? ['#0f2942', '#0d9488', '#f59e0b', '#6366f1', '#ec4899', '#64748b']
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
}

function renderMonthsAndPayment() {
  const target = getActiveTargetStaff();
  const grid = document.getElementById('monthsGrid');
  const pendingBox = document.getElementById('pendingUserBox');
  const pendingList = document.getElementById('pendingUserList');
  grid.innerHTML = '';
  pendingList.innerHTML = '';

  if (!target) {
    grid.innerHTML = '<p class="col-span-full text-xs text-slate-500">Sila tetapkan profil anda terlebih dahulu.</p>';
    return;
  }

  document.getElementById('subInfoPembayar').textContent = state.payForOther
    ? `Membayar untuk: ${target.nama} (${target.jawatan})`
    : `Akaun peribadi: ${target.nama} (${target.jawatan})`;

  const userPayments = state.data.payments.filter(p => p.idStaf === target.id);
  const dueMonths = state.data.dueMonths;
  const pendingRecords = [];

  for (let m = 1; m <= 12; m++) {
    const rec = userPayments.find(p => p.bulan === m);
    const isExempt = target.dikecualikan.includes(m);
    let statusType = 'unpaid';
    let badgeText = 'Belum Bayar';
    let cardClass = 'border-slate-200 bg-white hover:border-teal-500 cursor-pointer';

    if (rec && rec.status === 'Disahkan') {
      statusType = 'paid';
      badgeText = 'Disahkan';
      cardClass = 'border-emerald-300 bg-emerald-50 text-emerald-900 cursor-not-allowed';
    } else if (rec && rec.status === 'Menunggu Semakan') {
      statusType = 'pending';
      badgeText = 'Menunggu Semakan';
      cardClass = 'border-amber-300 bg-amber-50 text-amber-900 cursor-not-allowed';
      pendingRecords.push(rec);
    } else if (isExempt || target.status === 'Tidak Aktif') {
      statusType = 'exempt';
      badgeText = target.status === 'Tidak Aktif' ? 'Tidak Aktif' : 'Dikecualikan';
      cardClass = 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed';
    } else if (m <= dueMonths) {
      statusType = 'overdue';
      badgeText = 'Tertunggak';
      cardClass = 'border-rose-300 bg-rose-50/70 text-rose-900 hover:border-rose-500 cursor-pointer';
    }

    const isSelected = state.selectedMonths.has(m);
    if (isSelected) {
      cardClass = 'border-2 border-teal-600 bg-teal-50 text-teal-950 ring-2 ring-teal-200 cursor-pointer';
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `p-2.5 rounded-xl border text-left transition ${cardClass}`;
    btn.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold">${MONTHS_MY[m - 1]}</span>
        
      </div>
      <p class="text-[10px] mt-1 font-medium">${isSelected ? 'Dipilih untuk bayar' : badgeText}</p>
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
        <span>${MONTHS_MY[r.bulan - 1]}</span>
        <button type="button" class="text-rose-600 hover:underline font-semibold">Batal</button>
      `;
      row.querySelector('button').addEventListener('click', () => cancelPendingPayment(r.idTx, r.idStaf));
      pendingList.appendChild(row);
    });
  } else {
    pendingBox.classList.add('hidden');
  }

  const sortedMonths = Array.from(state.selectedMonths).sort((a, b) => a - b);
  const totalRm = sortedMonths.length * target.kadar;
  document.getElementById('selectedMonthsText').textContent = sortedMonths.length
    ? sortedMonths.map(m => MONTHS_MY[m - 1]).join(', ')
    : 'Tiada';
  document.getElementById('selectedTotalAmount').textContent = `RM ${totalRm.toFixed(2)}`;
  document.getElementById('btnSubmitPayment').disabled = sortedMonths.length === 0;
}

function renderJawatanPerformance(list) {
  const container = document.getElementById('jawatanPerformanceList');
  container.innerHTML = '';
  (list || []).forEach(info => {
    const pct = info.due ? Math.round((info.paid / info.due) * 100) : 100;
    const item = document.createElement('div');
    item.className = 'space-y-1';
    item.innerHTML = `
      <div class="flex justify-between text-xs">
        <span class="font-medium text-slate-700 truncate pr-2">${esc(info.jawatan)} (${info.count})</span>
        <span class="font-bold text-[#0f2942]">${pct}%</span>
      </div>
      <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
        <div class="bg-teal-600 h-2 rounded-full transition-all" style="width: ${pct}%"></div>
      </div>
    `;
    container.appendChild(item);
  });
}

document.getElementById('btnSubmitPayment').addEventListener('click', async () => {
  const waWin = window.open('', '_blank');
  const target = getActiveTargetStaff();
  const profile = getProfileStaff();
  const months = Array.from(state.selectedMonths).sort((a, b) => a - b);
  if (!target || months.length === 0) return;

  const btn = document.getElementById('btnSubmitPayment');
  btn.disabled = true;
  btn.textContent = 'Menyimpan...';

  try {
    const fileResit = document.getElementById('resitUpload').files[0];
    const resitB64 = fileResit ? await compressImage(fileResit) : '';
    const payerName = profile ? profile.nama : target.nama;
    const catatan = state.payForOther && profile && profile.id !== target.id
      ? `Dibayar oleh: ${profile.nama}`
      : '';

    const res = await fetch(GAS_API_URL, {
      method: 'POST',
      body: JSON.stringify({
        action: 'submitPayment', resitBase64: resitB64, resitMime: resitB64 ? 'image/jpeg' : '',
        idStaf: target.id,
        months,
        year: state.year,
        dibayarOleh: payerName,
        catatan
      })
    });
    const json = await res.json();
    if (!json.ok) {
      if (waWin) waWin.close();
      alert(json.message);
      return;
    }

    const totalRm = months.length * target.kadar;
    const bulanText = months.map(m => MONTHS_MY[m - 1]).join(', ');
    const refIds = json.transactions.map(t => t.idTx).join(', ');
    const cfgWa = (state.data && state.data.settings) || {};
    const waLines = buildWhatsappText(cfgWa.waTemplate, {
      bendahari: cfgWa.namaBendahari || '',
      nama: target.nama,
      jawatan: target.jawatan,
      bulan: bulanText,
      jumlah: totalRm.toFixed(2),
      tahun: String(state.year),
      rujukan: refIds,
      catatan
    });
    state.lastWhatsappText = waLines;
    const waPhone = (state.data && state.data.settings.noWhatsapp) || '60195334020';
    const waUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(waLines)}`;

    document.getElementById('linkWhatsappDirect').href = waUrl;
    document.getElementById('qrAndWhatsappBox').classList.remove('hidden');

    state.selectedMonths.clear();
    document.getElementById('resitUpload').value = '';
    if (waWin) waWin.location.href = waUrl;
    await fetchDashboardData();
  } catch (err) {
    if (waWin) waWin.close();
    alert('Gagal berhubung dengan pelayan. Sila cuba lagi.');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Rekod & Hantar WhatsApp';
  }
});

async function cancelPendingPayment(idTx, idStaf) {
  if (!confirm('Batalkan rekod bayaran yang masih menunggu semakan ini?')) return;
  const profile = getProfileStaff();
  const res = await fetch(GAS_API_URL, {
    method: 'POST',
    body: JSON.stringify({
      action: 'cancelPendingByUser',
      idTx,
      idStaf,
      actorName: profile ? profile.nama : 'Staf'
    })
  });
  const json = await res.json();
  alert(json.message);
  if (json.ok) fetchDashboardData();
}

document.getElementById('tertunggakSearch').addEventListener('input', renderTertunggakPublic);

document.getElementById('btnShowQr').addEventListener('click', () => {
  document.getElementById('qrAndWhatsappBox').classList.toggle('hidden');
});

document.getElementById('btnCopyWhatsappText').addEventListener('click', () => {
  const text = state.lastWhatsappText || 'Bayaran Yuran Kelab Budaya Korporat KP Bandar Mentakab';
  if (!navigator.clipboard) return alert('Penyalinan tidak disokong pada pelayar ini. Sila salin teks secara manual.');
  navigator.clipboard.writeText(text)
    .then(() => alert('Teks mesej WhatsApp telah disalin.'))
    .catch(() => alert('Gagal menyalin teks. Sila cuba lagi.'));
});

let refreshTimer = null;
function refreshSoon() {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(fetchDashboardData, 300);
}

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
  refreshSoon();
});

function populateStaffDropdowns() {
  if (!state.data) return;
  const jawatans = [...new Set(state.data.staff.map(s => s.jawatan))].sort();
  const filterOther = document.getElementById('filterJawatanOther');
  const filterProfile = document.getElementById('profileFilterJawatan');

  [filterOther, filterProfile].forEach(sel => {
    const current = sel.value;
    sel.innerHTML = '<option value="">Semua Jawatan</option>' +
      jawatans.map(j => `<option value="${esc(j)}">${esc(j)}</option>`).join('');
    sel.value = current;
  });

  renderFilteredOtherStaff();
  renderFilteredProfileStaff();
}

function renderFilteredOtherStaff() {
  if (!state.data) return;
  const jVal = document.getElementById('filterJawatanOther').value;
  const qVal = document.getElementById('searchNamaOther').value.toLowerCase();
  const list = state.data.staff.filter(s =>
    (!jVal || s.jawatan === jVal) &&
    (!qVal || s.nama.toLowerCase().includes(qVal))
  );
  const sel = document.getElementById('selectTargetStaff');
  sel.innerHTML = list.map(s => `<option value="${esc(s.id)}">${esc(s.nama)} — ${esc(s.jawatan)}</option>`).join('');
  if (list.length > 0) {
    state.targetStaffId = sel.value;
  }
}

document.getElementById('filterJawatanOther').addEventListener('change', () => {
  renderFilteredOtherStaff();
  state.selectedMonths.clear();
  renderMonthsAndPayment();
  refreshSoon();
});
document.getElementById('searchNamaOther').addEventListener('input', () => {
  renderFilteredOtherStaff();
  state.selectedMonths.clear();
  renderMonthsAndPayment();
  refreshSoon();
});
document.getElementById('selectTargetStaff').addEventListener('change', (e) => {
  state.targetStaffId = e.target.value;
  state.selectedMonths.clear();
  renderMonthsAndPayment();
  refreshSoon();
});

function openProfileModal() {
  populateStaffDropdowns();
  document.getElementById('profileModal').classList.remove('hidden');
}
function renderFilteredProfileStaff() {
  if (!state.data) return;
  const jVal = document.getElementById('profileFilterJawatan').value;
  const qVal = document.getElementById('profileSearchNama').value.toLowerCase();
  const list = state.data.staff.filter(s =>
    (!jVal || s.jawatan === jVal) &&
    (!qVal || s.nama.toLowerCase().includes(qVal))
  );
  const sel = document.getElementById('profileSelectStaff');
  sel.innerHTML = list.map(s => `<option value="${esc(s.id)}">${esc(s.nama)} (${esc(s.jawatan)})</option>`).join('');
  if (state.profileStaffId) sel.value = state.profileStaffId;
}

// Log keluar: lihat bahagian Log Masuk di bawah
document.getElementById('btnCloseProfileModal').addEventListener('click', () => {
  document.getElementById('profileModal').classList.add('hidden');
});
document.getElementById('profileFilterJawatan').addEventListener('change', renderFilteredProfileStaff);
document.getElementById('profileSearchNama').addEventListener('input', renderFilteredProfileStaff);
document.getElementById('btnSaveProfile').addEventListener('click', () => {
  const selectedId = document.getElementById('profileSelectStaff').value;
  if (!selectedId) return alert('Sila pilih nama anda.');
  state.profileStaffId = selectedId;
  localStorage.setItem('kbk_profile_id', selectedId);
  state.selectedMonths.clear();
  document.getElementById('profileModal').classList.add('hidden');
  renderAll();
  fetchDashboardData();
});

['btnAdminToggleDesktop', 'btnAdminToggleMobile'].forEach(id => {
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
  const errEl = document.getElementById('pinErrorText');
  if (!GAS_CONFIGURED) {
    errEl.textContent = 'URL Google Apps Script belum ditetapkan.';
    errEl.classList.remove('hidden');
    return;
  }
  let json;
  try {
    const res = await fetch(GAS_API_URL, { method: 'POST', body: JSON.stringify({ action: 'verifyPin', pin }) });
    json = await res.json();
  } catch (err) {
    errEl.textContent = 'Tidak dapat berhubung dengan pelayan. Cuba lagi.';
    errEl.classList.remove('hidden');
    return;
  }
  if (json.ok) {
    state.adminPin = pin;
    document.getElementById('pinModal').classList.add('hidden');
    document.getElementById('adminPanel').classList.remove('hidden');
    await fetchDashboardData();
    setMobileView('kewangan');
    document.getElementById('adminPanel').scrollIntoView({ behavior: 'smooth' });
  } else {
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
      b.classList.remove('bg-[#0f2942]', 'text-white');
      b.classList.add('bg-slate-100', 'text-slate-700');
    });
    btn.classList.add('bg-[#0f2942]', 'text-white');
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
    .filter(p => !searchP || (p.namaPenerima || '').toLowerCase().includes(searchP) || MONTHS_MY[p.bulan - 1].toLowerCase().includes(searchP))
    .forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="p-2.5 font-medium">${esc(p.namaPenerima)}</td>
        <td class="p-2.5">${MONTHS_MY[p.bulan - 1]} ${p.tahun}</td>
        <td class="p-2.5 font-bold">RM${p.jumlah}</td>
        <td class="p-2.5 text-slate-500">${esc(p.dibayarOleh || '-')}</td>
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
          if (json.ok) {
            if (decision === 'Disahkan') { playConfirm(); buzz([120, 60, 120]); }
            fetchDashboardData();
          }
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
      <td class="p-2.5 font-semibold ${a.jenis === 'Masuk' ? 'text-teal-700' : 'text-rose-600'}">${a.jenis}</td>
      <td class="p-2.5">${esc(a.kategori)}</td>
      <td class="p-2.5">${esc(a.perkara)}</td>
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
        <td class="p-2.5 font-medium">${esc(s.nama)}</td>
        <td class="p-2.5">${esc(s.jawatan)}</td>
        <td class="p-2.5 font-semibold">RM${s.kadar}</td>
        <td class="p-2.5">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${s.status === 'Aktif' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}">
            ${s.status}
          </span>
        </td>
        <td class="p-2.5 text-right">
          <button class="text-[#0f2942] hover:underline font-semibold">Edit</button>
        </td>
      `;
      tr.querySelector('button').addEventListener('click', () => openStaffEditModal(s));
      tbodyS.appendChild(tr);
    });

  document.getElementById('adminStaffCount').textContent = state.data.staff.length;
  renderAdminArrears();
  if (!state.settingsDirty) populateSettingsForm();
}

function renderAdminArrears() {
  const list = state.data.tertunggak || [];
  document.getElementById('adminArrearsCount').textContent = list.length;
  document.getElementById('adminArrearsSummary').textContent = list.length
    ? `${list.length} ahli tertunggak · jumlah RM ${(state.data.jumlahTertunggak || 0).toFixed(2)} (setakat ${state.data.dueMonths ? MONTHS_MY[state.data.dueMonths - 1] : 'tiada bulan'} ${state.data.year})`
    : 'Tiada tertunggak buat masa ini.';
  const tb = document.getElementById('adminArrearsTableBody');
  tb.innerHTML = list.map((r, i) => `
    <tr>
      <td class="p-2.5 font-medium">${esc(r.nama)}</td>
      <td class="p-2.5">${esc(r.jawatan)}</td>
      <td class="p-2.5 text-rose-700">${r.bulan.map(m => MONTHS_SHORT[m - 1]).join(', ')}</td>
      <td class="p-2.5 text-right font-bold">RM ${r.jumlah.toFixed(2)}</td>
      <td class="p-2.5 text-right whitespace-nowrap space-x-1.5">
        <button type="button" data-wa="${i}" class="bg-emerald-600 text-white px-2 py-1 rounded font-semibold">WhatsApp</button>
        <button type="button" data-salin="${i}" class="bg-slate-200 text-slate-700 px-2 py-1 rounded font-semibold">Salin</button>
      </td>
    </tr>`).join('');
}

function populateSettingsForm() {
  const c = state.data.settings;
  document.getElementById('setBakiPermulaan').value = c.bakiPermulaan == null ? '' : c.bakiPermulaan;
  document.getElementById('setPaparTertunggak').checked = !!c.paparTertunggak;
  document.getElementById('setPaparRingkasan').checked = !!c.paparRingkasan;
  document.getElementById('setPaparBaki').checked = !!c.paparBaki;
  document.getElementById('setPaparAliran').checked = !!c.paparAliran;
  document.getElementById('setPaparPecahan').checked = !!c.paparPecahan;
  document.getElementById('setHariTertunggak').value = c.hariTertunggak;
  document.getElementById('setTahunMula').value = c.tahunMula;
  document.getElementById('setTahunAktif').value = c.tahunAktif;
  document.getElementById('setTahunAkhir').value = c.tahunAkhir;
  document.getElementById('setNotis').value = c.notis || '';
  document.getElementById('setWaTemplate').value = c.waTemplate || DEFAULT_WA_TEMPLATE;
  document.getElementById('setWaReminder').value = c.waReminderTemplate || DEFAULT_WA_REMINDER;
}

document.getElementById('formAdminSettings').addEventListener('input', () => { state.settingsDirty = true; });
document.getElementById('formAdminSettings').addEventListener('change', () => { state.settingsDirty = true; });
document.getElementById('btnResetWaTemplate').addEventListener('click', () => {
  document.getElementById('setWaTemplate').value = DEFAULT_WA_TEMPLATE;
  state.settingsDirty = true;
});

document.getElementById('btnExportArrearsCsv').addEventListener('click', () => {
  const list = (state.data && state.data.tertunggak) || [];
  const q = v => `"${String(v).replace(/"/g, '""')}"`;
  const rows = [['Nama', 'Jawatan', 'Bulan Tertunggak', 'Jumlah (RM)']];
  list.forEach(r => rows.push([q(r.nama), q(r.jawatan), q(r.bulan.map(m => MONTHS_SHORT[m - 1]).join(' ')), r.jumlah]));
  const blob = new Blob(['\uFEFF' + rows.map(r => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `Tertunggak_Kelab_${state.year}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});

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
      paparTertunggak: document.getElementById('setPaparTertunggak').checked,
      paparRingkasan: document.getElementById('setPaparRingkasan').checked,
      paparBaki: document.getElementById('setPaparBaki').checked,
      paparAliran: document.getElementById('setPaparAliran').checked,
      paparPecahan: document.getElementById('setPaparPecahan').checked,
      hariTertunggak: document.getElementById('setHariTertunggak').value,
      tahunMula: document.getElementById('setTahunMula').value,
      tahunAktif: document.getElementById('setTahunAktif').value,
      tahunAkhir: document.getElementById('setTahunAkhir').value,
      notis: document.getElementById('setNotis').value.trim(),
      waTemplate: document.getElementById('setWaTemplate').value.trim() === DEFAULT_WA_TEMPLATE ? '' : document.getElementById('setWaTemplate').value.trim(),
      qrBase64,
      qrMimeType,
      waReminderTemplate: document.getElementById('setWaReminder').value.trim(),
      adminName: profile ? profile.nama : 'Bendahari'
    })
  });
  const json = await res.json();
  alert(json.message);
  if (json.ok) {
    state.settingsDirty = false;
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
  const csv = rows.map(r => r.join(',')).join('\n');
  const link = document.createElement('a');
  link.setAttribute('href', URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' })));
  link.setAttribute('download', `Laporan_Kewangan_Kelab_${state.year}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

['yearSelectDesktop', 'yearSelectMobile'].forEach(id => {
  document.getElementById(id).addEventListener('change', (e) => {
    state.year = Number(e.target.value);
    document.getElementById('yearSelectDesktop').value = e.target.value;
    document.getElementById('yearSelectMobile').value = e.target.value;
    state.selectedMonths.clear();
    fetchDashboardData();
  });
});

/* ===== Tetapan bunyi, getaran & notifikasi pengesahan ===== */
const SETTINGS_KEY = 'kbk_settings';
const SEEN_KEY_PREFIX = 'kbk_seen_confirmed_';
const MY_TX_KEY = 'kbk_my_tx';
const DEFAULT_SETTINGS = { tap: true, vibrate: true, confirm: true, volume: 0.8, theme: 'auto' };

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (e) { return fallback; }
}
function writeStore(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* abaikan */ }
}

const settings = Object.assign({}, DEFAULT_SETTINGS, readStore(SETTINGS_KEY, {}));
settings.volume = Math.min(1, Math.max(0, Number(settings.volume)));
if (isNaN(settings.volume)) settings.volume = DEFAULT_SETTINGS.volume;

let audioCtx = null;
let pendingConfirmSound = false;
const confirmAudio = new Audio('pembayaran-disahkan.mp3');
confirmAudio.preload = 'auto';

function getAudioCtx() {
  if (!audioCtx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (C) audioCtx = new C();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function buzz(pattern) {
  if (!settings.vibrate || !navigator.vibrate) return;
  try { navigator.vibrate(pattern); } catch (e) { /* abaikan */ }
}

function playTap() {
  if (!settings.tap || settings.volume <= 0) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(1400, t);
  osc.frequency.exponentialRampToValueAtTime(700, t + 0.035);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.18 * settings.volume, t + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.05);
}

function playConfirm() {
  if (!settings.confirm || settings.volume <= 0) return Promise.resolve(false);
  confirmAudio.volume = settings.volume;
  try { confirmAudio.currentTime = 0; } catch (e) { /* abaikan */ }
  const p = confirmAudio.play();
  if (!p || !p.then) return Promise.resolve(true);
  return p.then(() => true).catch(() => false);
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 6000);
}

// Buka kunci audio pada sentuhan pertama (syarat pelayar)
document.addEventListener('pointerdown', function unlock() {
  getAudioCtx();
  confirmAudio.muted = true;
  const p = confirmAudio.play();
  const done = () => { confirmAudio.pause(); confirmAudio.currentTime = 0; confirmAudio.muted = false; };
  if (p && p.then) p.then(done).catch(() => { confirmAudio.muted = false; }); else done();
  document.removeEventListener('pointerdown', unlock, true);
}, true);

// Bunyi tertunda (jika app dibuka semula dan pelayar menyekat bunyi automatik)
document.addEventListener('pointerdown', () => {
  if (pendingConfirmSound) {
    pendingConfirmSound = false;
    playConfirm();
  }
}, true);

// Bunyi + getaran sentuhan untuk butang, pautan, pilihan dan kotak semak
document.addEventListener('click', (e) => {
  if (e.target.closest && e.target.closest('button, a, select, input[type="checkbox"]')) {
    playTap();
    buzz(10);
  }
}, true);

function rememberMyTx(ids) {
  const cur = readStore(MY_TX_KEY, []);
  writeStore(MY_TX_KEY, Array.from(new Set(cur.concat(ids))).slice(-300));
}

function checkNewConfirmations() {
  if (!state.data || !state.profileStaffId) return;
  const mine = new Set(readStore(MY_TX_KEY, []));
  const confirmed = state.data.payments.filter(p =>
    p.status === 'Disahkan' && (p.idStaf === state.profileStaffId || mine.has(p.idTx))
  );
  const key = SEEN_KEY_PREFIX + state.profileStaffId;
  const seen = readStore(key, null);
  const ids = confirmed.map(p => p.idTx);
  if (seen === null) { writeStore(key, ids); return; } // kali pertama: rekod asas tanpa bunyi

  const seenSet = new Set(seen);
  const fresh = confirmed.filter(p => !seenSet.has(p.idTx));
  if (!fresh.length) return;
  writeStore(key, Array.from(new Set(seen.concat(ids))));

  const names = Array.from(new Set(fresh.map(p => {
    const st = state.data.staff.find(x => x.id === p.idStaf);
    return st && st.id !== state.profileStaffId ? st.nama.split(' ')[0] : '';
  })));
  const months = fresh.map(p => MONTHS_MY[p.bulan - 1]).join(', ');
  const forOthers = names.filter(Boolean).join(', ');
  showToast(`Bayaran disahkan: ${months}${forOthers ? ' (' + forOthers + ')' : ''}`);
  buzz([120, 60, 120, 60, 220]);
  playConfirm().then(ok => { if (!ok && settings.confirm) pendingConfirmSound = true; });
}

function syncSettingsUi() {
  document.getElementById('setTapSound').checked = settings.tap;
  document.getElementById('setVibrate').checked = settings.vibrate;
  document.getElementById('setConfirmSound').checked = settings.confirm;
  document.getElementById('setVolume').value = Math.round(settings.volume * 100);
  document.getElementById('setVolumeText').textContent = Math.round(settings.volume * 100) + '%';
  document.getElementById('setTheme').value = settings.theme;
}
function persistSettings() { writeStore(SETTINGS_KEY, settings); }

document.getElementById('btnOpenSettings').addEventListener('click', () => {
  syncSettingsUi();
  document.getElementById('settingsModal').classList.remove('hidden');
});
document.getElementById('btnCloseSettings').addEventListener('click', () => {
  document.getElementById('settingsModal').classList.add('hidden');
});
document.getElementById('setTapSound').addEventListener('change', (e) => { settings.tap = e.target.checked; persistSettings(); });
document.getElementById('setVibrate').addEventListener('change', (e) => { settings.vibrate = e.target.checked; persistSettings(); buzz(40); });
document.getElementById('setConfirmSound').addEventListener('change', (e) => { settings.confirm = e.target.checked; persistSettings(); });
document.getElementById('setVolume').addEventListener('input', (e) => {
  settings.volume = Number(e.target.value) / 100;
  document.getElementById('setVolumeText').textContent = e.target.value + '%';
  persistSettings();
});
document.getElementById('btnTestConfirm').addEventListener('click', () => {
  buzz([120, 60, 120, 60, 220]);
  playConfirm();
});

// Semak pengesahan baharu secara berkala dan bila app dibawa semula ke depan
const POLL_INTERVAL_MS = 60000;
setInterval(() => { if (!document.hidden) fetchDashboardData(); }, POLL_INTERVAL_MS);
document.addEventListener('visibilitychange', () => { if (!document.hidden) fetchDashboardData(); });

/* ===== Paparan telefon, amaran peribadi, sejarah, tema, pasang app ===== */
function setMobileView(v) {
  document.body.dataset.mview = v;
  document.querySelectorAll('[data-mview-btn]').forEach(function (b) {
    const on = b.dataset.mviewBtn === v;
    b.classList.toggle('text-teal-300', on);
    b.classList.toggle('font-bold', on);
    b.classList.toggle('text-slate-400', !on);
  });
  window.scrollTo(0, 0);
}
document.querySelectorAll('[data-mview-btn]').forEach(function (b) {
  b.addEventListener('click', function () { setMobileView(b.dataset.mviewBtn); });
});

let firstViewSet = false;
function renderMobileNav() {
  const isBend = !!(state.session && state.session.idStaf === BENDAHARI_ID);
  const rk = isBend || !!state.data.settings.paparRingkasan;
  const showT = !!state.data.settings.paparTertunggak;
  document.querySelector('[data-mview-btn="ringkasan"]').classList.toggle('hidden', !rk);
  document.querySelector('[data-mview-btn="tertunggak"]').classList.toggle('hidden', !showT);
  document.querySelector('[data-mview-btn="kewangan"]').classList.toggle('hidden', !isBend);
  if (!firstViewSet) { firstViewSet = true; setMobileView(rk ? 'ringkasan' : 'bayar'); }
  const cur = document.body.dataset.mview;
  if ((cur === 'tertunggak' && !showT) || (cur === 'ringkasan' && !rk) || (cur === 'kewangan' && !isBend)) setMobileView('bayar');
  renderInstallBanner();
}

function renderAmaran() {
  const p = getProfileStaff();
  const info = p && !state.payForOther && state.data.tertunggakPeribadi ? state.data.tertunggakPeribadi[p.id] : null;
  setHidden('amaranPeribadi', !info);
  if (!info) return;
  document.getElementById('amaranBulan').textContent = info.bulan.length;
  document.getElementById('amaranJumlah').textContent = info.jumlah.toFixed(2);
  document.getElementById('amaranSenarai').textContent = info.bulan.map(m => MONTHS_MY[m - 1]).join(', ');
}
document.getElementById('btnBayarSemuaTertunggak').addEventListener('click', () => {
  const p = getProfileStaff();
  const info = p && state.data.tertunggakPeribadi && state.data.tertunggakPeribadi[p.id];
  if (!info) return;
  state.selectedMonths = new Set(info.bulan);
  setMobileView('bayar');
  renderMonthsAndPayment();
  document.getElementById('sectionBayaran').scrollIntoView({ behavior: 'smooth' });
});

function renderHistory() {
  const t = getActiveTargetStaff();
  const rows = t ? state.data.payments.filter(p => p.idStaf === t.id).sort((a, b) => b.bulan - a.bulan) : [];
  document.getElementById('historyList').innerHTML = rows.length ? rows.map(p => `
    <div class="flex items-center justify-between gap-3 py-2.5">
      <div class="min-w-0">
        <p class="font-semibold text-slate-800">${MONTHS_MY[p.bulan - 1]}</p>
        <p class="text-[11px] text-slate-500">${p.status === 'Disahkan' && p.tarikhSah ? 'Disahkan ' + new Date(p.tarikhSah).toLocaleDateString('ms-MY') : (p.tarikhMasa ? 'Dihantar ' + new Date(p.tarikhMasa).toLocaleDateString('ms-MY') : '-')}</p>
      </div>
      <div class="text-right whitespace-nowrap">
        <p class="font-bold text-slate-800">RM ${Number(p.jumlah).toFixed(2)}</p>
        <p class="text-[11px] font-semibold ${p.status === 'Disahkan' ? 'text-emerald-700' : 'text-amber-700'}">${p.status}</p>
        ${p.status === 'Disahkan' ? `<button type="button" data-resit-png="${esc(p.idTx)}" class="text-[11px] font-semibold text-[#0f2942] underline">Simpan resit</button>` : ''}
        ${p.resitId ? `<button type="button" data-resit-file="${esc(p.resitId)}" class="text-[11px] font-semibold text-teal-700 underline ml-2">Gambar</button>` : ''}
      </div>
    </div>`).join('') : '<p class="py-3 text-slate-500">Tiada rekod bayaran untuk tahun ini.</p>';
}

const darkMq = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const dark = settings.theme === 'dark' || (settings.theme !== 'light' && darkMq.matches);
  document.documentElement.classList.toggle('dark', dark);
  Chart.defaults.color = dark ? '#94a3b8' : '#475569';
  Chart.defaults.borderColor = dark ? '#1e3350' : '#e2e8f0';
  document.querySelector('meta[name="theme-color"]').content = dark ? '#0b1420' : '#0f2942';
  if (state.data) { state.chartSig = ''; renderAll(); }
}
darkMq.addEventListener('change', applyTheme);
document.getElementById('setTheme').addEventListener('change', (e) => {
  settings.theme = e.target.value;
  persistSettings();
  applyTheme();
});

let deferredInstall = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstall = e; setHidden('btnInstallApp', false); });
window.addEventListener('appinstalled', () => setHidden('btnInstallApp', true));
document.getElementById('btnInstallApp').addEventListener('click', async () => {
  if (!deferredInstall) return;
  deferredInstall.prompt();
  await deferredInstall.userChoice;
  deferredInstall = null;
  setHidden('btnInstallApp', true);
});

setMobileView('bayar');
applyTheme();

/* ===== Log masuk ahli, profil, pengeluaran ===== */
const SESSION_KEY = 'kbk_session';
const BENDAHARI_ID = 'STF017';
let authStaff = [];
let authChoice = '';
let authRegistered = false;

function setSession(s) {
  state.session = s;
  if (s) writeStore(SESSION_KEY, s);
  else { try { localStorage.removeItem(SESSION_KEY); } catch (e) { /* abaikan */ } }
}
function authErr(msg) {
  document.getElementById('authErr').textContent = msg;
  setHidden('authErr', !msg);
}
function setAuthStep(n) {
  setHidden('authStep1', n !== 1);
  setHidden('authStep2', n !== 2);
}
function gredInfo(jawatan) {
  const m = /\b(UG|U|W|N|H)\s*(\d+)\b/i.exec(jawatan || '');
  if (!m) return null;
  return { kod: m[1].toUpperCase() + m[2], no: Number(m[2]) };
}
// Kumpulan ikut nombor gred: sama nombor = sama kumpulan (huruf dikekalkan), 9 ke atas digabung
function kumpulanGred(jawatan) {
  const g = gredInfo(jawatan);
  if (!g) return 'lain';
  return g.no >= 9 ? '9+' : String(g.no);
}
function labelKumpulan(key, list) {
  if (key === 'lain') return 'Tiada gred';
  const kods = [...new Set(list.filter(s => kumpulanGred(s.jawatan) === key).map(s => gredInfo(s.jawatan)))].sort((a, b) => a.no - b.no || a.kod.localeCompare(b.kod)).map(g => g.kod);
  return (key === '9+' ? 'Gred 9 ke atas' : `Gred ${key}`) + ` (${kods.join(', ')})`;
}
function susunKumpulan(a, b) {
  const x = a === 'lain' ? 99 : (a === '9+' ? 9 : Number(a));
  const y = b === 'lain' ? 99 : (b === '9+' ? 9 : Number(b));
  return x - y;
}
let authPilihan = '';

function authFilterList() {
  const g = document.getElementById('authGred').value;
  const q = document.getElementById('authCari').value.trim().toLowerCase();
  const list = authStaff.filter(s => (!g || kumpulanGred(s.jawatan) === g) && (!q || s.nama.toLowerCase().includes(q)));
  document.getElementById('authSenarai').innerHTML = list.length ? list.map(s => {
    const on = s.id === authPilihan;
    return `<button type="button" data-id="${esc(s.id)}" class="w-full text-left px-3 py-2.5 ${on ? 'bg-teal-700 text-white' : 'text-slate-200 hover:bg-[#15233a]'}">
      <span class="block text-sm font-semibold">${esc(s.nama)}</span>
      <span class="block text-[11px] ${on ? 'text-teal-100' : 'text-slate-400'}">${esc(s.jawatan)}</span></button>`;
  }).join('') : '<p class="px-3 py-4 text-xs text-slate-400">Tiada nama sepadan.</p>';
  document.getElementById('authNext').disabled = !list.some(s => s.id === authPilihan);
}
async function showAuthGate() {
  hideSplash();
  setHidden('authGate', false);
  setAuthStep(1);
  authErr('');
  if (!GAS_CONFIGURED) return authErr('URL Google Apps Script belum ditetapkan dalam app.js.');
  try {
    const res = await fetch(GAS_API_URL, { method: 'POST', body: JSON.stringify({ action: 'listAhli' }) });
    authStaff = (await res.json()).staff || [];
    const kumpulan = [...new Set(authStaff.map(x => kumpulanGred(x.jawatan)))].sort(susunKumpulan);
    document.getElementById('authGred').innerHTML = '<option value="">Semua Gred</option>' + kumpulan.map(k => `<option value="${k}">${esc(labelKumpulan(k, authStaff))}</option>`).join('');
    authFilterList();
  } catch (e) { authErr('Tidak dapat berhubung dengan pelayan. Cuba lagi.'); }
}
document.getElementById('authGred').addEventListener('change', authFilterList);
document.getElementById('authSenarai').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-id]');
  if (b) { authPilihan = b.dataset.id; authFilterList(); }
});
document.getElementById('authCari').addEventListener('input', authFilterList);
document.getElementById('authNext').addEventListener('click', async () => {
  authChoice = authPilihan;
  if (!authChoice) return;
  const nama = (authStaff.find(s => s.id === authChoice) || {}).nama || '';
  try {
    const res = await fetch(GAS_API_URL, { method: 'POST', body: JSON.stringify({ action: 'accountStatus', idStaf: authChoice }) });
    authRegistered = !!(await res.json()).registered;
  } catch (e) { return authErr('Tidak dapat berhubung dengan pelayan. Cuba lagi.'); }
  document.getElementById('authNama').textContent = nama;
  document.getElementById('authTitle').textContent = authRegistered ? 'Log Masuk Ahli' : 'Daftar PIN Pertama Kali';
  document.getElementById('authSub').textContent = authRegistered ? 'Masukkan PIN anda.' : 'Cipta PIN 4 hingga 6 digit untuk akaun anda.';
  setHidden('authPin2', authRegistered);
  document.getElementById('authSubmit').textContent = authRegistered ? 'Log Masuk' : 'Daftar & Masuk';
  document.getElementById('authPin').value = '';
  document.getElementById('authPin2').value = '';
  authErr('');
  setAuthStep(2);
});
document.getElementById('authBack').addEventListener('click', () => { authErr(''); setAuthStep(1); });
document.getElementById('authSubmit').addEventListener('click', async () => {
  const pin = document.getElementById('authPin').value.trim();
  const pin2 = document.getElementById('authPin2').value.trim();
  if (!/^\d{4,6}$/.test(pin)) return authErr('PIN mesti 4 hingga 6 digit.');
  if (!authRegistered && pin !== pin2) return authErr('PIN tidak sepadan.');
  const btn = document.getElementById('authSubmit');
  btn.disabled = true;
  try {
    const res = await fetch(GAS_API_URL, { method: 'POST', body: JSON.stringify({ action: authRegistered ? 'loginPin' : 'daftarPin', idStaf: authChoice, pin }) });
    const json = await res.json();
    if (!json.ok) return authErr(json.message);
    setSession({ token: json.token, idStaf: json.idStaf });
    state.profileStaffId = json.idStaf;
    setHidden('authGate', true);
    fetchDashboardData();
  } catch (e) { authErr('Tidak dapat berhubung dengan pelayan. Cuba lagi.'); }
  finally { btn.disabled = false; }
});
document.getElementById('btnOpenProfileModal').addEventListener('click', () => {
  if (!confirm('Log keluar dari akaun ini?')) return;
  const tok = state.session && state.session.token;
  if (tok) fetch(GAS_API_URL, { method: 'POST', body: JSON.stringify({ action: 'logout', token: tok }) }).catch(() => {});
  setSession(null);
  state.profileStaffId = '';
  state.adminPin = '';
  state.data = null;
  document.getElementById('adminPanel').classList.add('hidden');
  showAuthGate();
});

function renderProfilSaya() {
  const p = getProfileStaff();
  setHidden('profilSaya', !p);
  if (!p) return;
  const mine = state.data.payments.filter(x => x.idStaf === p.id);
  const sah = new Set(mine.filter(x => x.status === 'Disahkan').map(x => x.bulan)).size;
  const semak = new Set(mine.filter(x => x.status === 'Menunggu Semakan').map(x => x.bulan)).size;
  const tg = state.data.tertunggakPeribadi && state.data.tertunggakPeribadi[p.id] ? state.data.tertunggakPeribadi[p.id].bulan.length : 0;
  document.getElementById('profilNama').textContent = p.nama;
  document.getElementById('profilMeta').textContent = `${p.jawatan} · RM ${p.kadar} sebulan`;
  document.getElementById('profilSah').textContent = sah;
  document.getElementById('profilSemak').textContent = semak;
  document.getElementById('profilTg').textContent = tg;
}

function renderPengeluaran() {
  const isBend = !!(state.session && state.session.idStaf === BENDAHARI_ID && state.data);
  setHidden('sectionPengeluaran', !isBend);
  if (!isBend) return;
  const rows = (state.data.adminAliran || []).filter(a => a.jenis === aliranJenis);
  document.getElementById('pgList').innerHTML = rows.length ? rows.map(a => `
    <div class="flex items-center justify-between gap-3 py-2.5">
      <div class="min-w-0">
        <p class="font-semibold text-slate-800 truncate">${esc(a.perkara)}</p>
        <p class="text-[11px] text-slate-500">${a.tarikh} · ${esc(a.kategori)}</p>
      </div>
      <div class="flex items-center gap-3 whitespace-nowrap">
        <span class="font-bold text-rose-700">RM ${Number(a.jumlah).toFixed(2)}</span>
        ${a.resitId ? `<button type="button" data-resit="${esc(a.resitId)}" class="text-[11px] font-semibold text-[#0f2942] underline">Lihat resit</button>` : ''}
      </div>
    </div>`).join('') : '<p class="py-3 text-slate-500">Tiada rekod pengeluaran.</p>';
}
document.getElementById('pgList').addEventListener('click', async (e) => {
  const id = e.target.dataset.resit;
  if (!id) return;
  const res = await fetch(GAS_API_URL, { method: 'POST', body: JSON.stringify({ action: 'getResit', token: state.session.token, idResit: id }) });
  const json = await res.json();
  if (!json.ok) return alert(json.message);
  document.getElementById('resitImg').src = `data:${json.mime};base64,${json.base64}`;
  setHidden('resitPreview', false);
});

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1280 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL('image/jpeg', 0.8).split(',')[1]);
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}
document.getElementById('formPengeluaran').addEventListener('submit', async (e) => {
  e.preventDefault();
  const file = document.getElementById('pgResit').files[0];
  if (!file && aliranJenis === 'Keluar') return alert('Sila muat naik gambar resit.');
  const btn = e.target.querySelector('button[type="submit"]');
  btn.disabled = true;
  try {
    const profile = getProfileStaff();
    const body = {
      action: 'adminAddAliran', token: state.session.token,
      tarikh: document.getElementById('pgTarikh').value, jenis: aliranJenis,
      kategori: document.getElementById('pgKategori').value,
      perkara: document.getElementById('pgPerkara').value.trim(),
      jumlah: document.getElementById('pgJumlah').value,
      adminName: profile ? profile.nama : 'Bendahari',
      resitBase64: file ? await compressImage(file) : '', resitMime: 'image/jpeg'
    };
    const res = await fetch(GAS_API_URL, { method: 'POST', body: JSON.stringify(body) });
    const json = await res.json();
    alert(json.message);
    if (json.ok) { e.target.reset(); fetchDashboardData(); }
  } catch (err) { alert('Gagal menghantar pengeluaran. Cuba lagi.'); }
  finally { btn.disabled = false; }
});

function bootAuth() {
  state.session = readStore(SESSION_KEY, null);
  if (state.session && state.session.token) {
    state.profileStaffId = state.session.idStaf;
    fetchDashboardData();
  } else {
    showAuthGate();
  }
}

/* ===== Templat peringatan, resit ahli, tab Masuk ===== */
const DEFAULT_WA_REMINDER = [
  'Assalamualaikum {nama},',
  'Makluman daripada Bendahari Kelab Budaya Korporat {tahun}: yuran anda untuk {bulan} masih belum dijelaskan (RM {jumlah}).',
  'Sila buat bayaran dan hantar resit kepada {bendahari}.',
  'Imej QR bayaran: {pautanQr}',
  'Terima kasih.'
].join('\n');
const KATEGORI_KELUAR = ['Jamuan', 'Pertandingan', 'Kebajikan / Sumbangan', 'Hadiah / Cenderamata', 'Operasi / Lain-lain'];
const KATEGORI_MASUK = ['Sumbangan', 'Yuran Lain', 'Lain-lain'];
let aliranJenis = 'Keluar';

function buatMesejPeringatan(r) {
  const cfg = state.data.settings;
  return buildWhatsappText(cfg.waReminderTemplate || DEFAULT_WA_REMINDER, {
    nama: r.nama, jawatan: r.jawatan, bulan: r.bulan.map(m => MONTHS_MY[m - 1]).join(', '),
    jumlah: r.jumlah.toFixed(2), tahun: String(state.year), bendahari: cfg.namaBendahari || '', pautanQr: cfg.qrImageUrl || ''
  });
}
document.getElementById('adminArrearsTableBody').addEventListener('click', (e) => {
  const list = (state.data && state.data.tertunggak) || [];
  const wa = e.target.dataset.wa, sal = e.target.dataset.salin;
  if (wa === undefined && sal === undefined) return;
  const text = buatMesejPeringatan(list[Number(wa !== undefined ? wa : sal)]);
  if (wa !== undefined) return window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  navigator.clipboard.writeText(text).then(() => alert('Mesej peringatan telah disalin.')).catch(() => alert('Gagal menyalin. Sila cuba lagi.'));
});

async function simpanResitPng(p) {
  const st = state.data.staff.find(x => x.id === p.idStaf) || {};
  const c = document.createElement('canvas');
  c.width = 800; c.height = 1000;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 800, 1000);
  g.fillStyle = '#0f2942'; g.fillRect(0, 0, 800, 150);
  g.fillStyle = '#ffffff'; g.font = 'bold 34px sans-serif'; g.fillText('Kelab Budaya Korporat 2027-2029', 40, 70);
  g.font = '24px sans-serif'; g.fillText('Klinik Pergigian Bandar Mentakab', 40, 115);
  g.fillStyle = '#0f2942'; g.font = 'bold 30px sans-serif'; g.fillText('RESIT BAYARAN YURAN', 40, 220);
  const rows = [
    ['No. Rujukan', p.idTx], ['Nama', st.nama || ''], ['Jawatan', st.jawatan || ''],
    ['Bulan', `${MONTHS_MY[p.bulan - 1]} ${p.tahun}`], ['Jumlah', `RM ${Number(p.jumlah).toFixed(2)}`],
    ['Status', 'Disahkan'], ['Tarikh sah', p.tarikhSah ? new Date(p.tarikhSah).toLocaleDateString('ms-MY') : '-'],
    ['Bendahari', state.data.settings.namaBendahari || '']
  ];
  rows.forEach((r, i) => {
    const y = 290 + i * 70;
    g.fillStyle = '#64748b'; g.font = '22px sans-serif'; g.fillText(r[0], 40, y);
    g.fillStyle = '#0f172a'; g.font = 'bold 24px sans-serif'; g.fillText(String(r[1]), 300, y);
  });
  g.strokeStyle = '#cbd5e1'; g.beginPath(); g.moveTo(40, 900); g.lineTo(760, 900); g.stroke();
  g.fillStyle = '#64748b'; g.font = '20px sans-serif'; g.fillText('Resit ini dijana oleh sistem kelab.', 40, 940);
  const a = document.createElement('a');
  a.href = c.toDataURL('image/png'); a.download = `Resit_${p.idTx}.png`;
  document.body.appendChild(a); a.click(); a.remove();
}
document.getElementById('historyList').addEventListener('click', async (e) => {
  const d = e.target.dataset;
  if (d.resitPng) {
    const p = state.data.payments.find(x => x.idTx === d.resitPng);
    if (p) simpanResitPng(p);
    return;
  }
  if (d.resitFile) {
    const res = await fetch(GAS_API_URL, { method: 'POST', body: JSON.stringify({ action: 'getResitAhli', token: state.session.token, idResit: d.resitFile }) });
    const json = await res.json();
    if (!json.ok) return alert(json.message);
    document.getElementById('histImg').src = `data:${json.mime};base64,${json.base64}`;
    setHidden('histPreview', false);
  }
});

function setAliranTab(j) {
  aliranJenis = j;
  const keluar = j === 'Keluar';
  const sec = document.getElementById('sectionPengeluaran');
  sec.classList.toggle('border-rose-600', keluar);
  sec.classList.toggle('border-blue-600', !keluar);
  const btn = document.getElementById('btnAliranSimpan');
  btn.className = `sm:col-span-2 text-white font-semibold py-2.5 rounded-lg ${keluar ? 'bg-rose-600 hover:bg-rose-700' : 'bg-blue-600 hover:bg-blue-700'}`;
  btn.textContent = keluar ? 'Rekod Pengeluaran' : 'Rekod Duit Masuk';
  document.getElementById('tabKeluar').className = `py-2.5 rounded-lg font-bold ${keluar ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700'}`;
  document.getElementById('tabMasuk').className = `py-2.5 rounded-lg font-bold ${keluar ? 'bg-slate-100 text-slate-700' : 'bg-blue-600 text-white'}`;
  document.getElementById('pgKategori').innerHTML = (keluar ? KATEGORI_KELUAR : KATEGORI_MASUK).map(k => `<option>${esc(k)}</option>`).join('');
  document.getElementById('pgResit').required = keluar;
  renderPengeluaran();
}
document.getElementById('tabKeluar').addEventListener('click', () => setAliranTab('Keluar'));
document.getElementById('tabMasuk').addEventListener('click', () => setAliranTab('Masuk'));
setAliranTab('Keluar');

/* ===== Banner pasang app (Android & iOS) ===== */
const isIosDevice = /iphone|ipad|ipod/i.test(navigator.userAgent);
const isAppPasang = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
function renderInstallBanner() {
  const tutup = localStorage.getItem('kbk_install_tutup') === '1';
  setHidden('installBanner', tutup || isAppPasang || !state.session);
  setHidden('installIos', !isIosDevice);
  setHidden('installAndroid', isIosDevice);
}
document.getElementById('btnTutupInstall').addEventListener('click', () => {
  try { localStorage.setItem('kbk_install_tutup', '1'); } catch (e) { /* abaikan */ }
  renderInstallBanner();
});

bootAuth();
