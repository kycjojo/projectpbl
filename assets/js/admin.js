/* ==========================================================================
   Selasar — Admin Dashboard, Thread Management, Report Queue & Category CRUD
   ========================================================================== */
(function (global) {
  'use strict';

  /* ========================== ADMIN DASHBOARD ========================== */
  function initAdminDashboard() {
    const mount = document.getElementById('adminDashboardMount');
    if (!mount) return;
    if (!SelasarAuth.ensureAdminAccess(mount)) return;

    const threads = SelasarStore.getThreads();
    const comments = SelasarStore.getComments();
    const users = SelasarStore.getUsers();
    const reports = SelasarStore.getReports();
    const categories = SelasarStore.getCategories(false);
    const pendingReports = reports.filter((r) => r.status === 'pending');
    const solvedThreads = threads.filter((t) => Boolean(t.bestAnswerId));

    const maxCatCount = Math.max(
      1,
      ...categories.map((c) => threads.filter((t) => t.kategoriId === c.id).length)
    );

    const catBarsHtml = categories
      .map((c) => {
        const count = threads.filter((t) => t.kategoriId === c.id).length;
        const pct = Math.round((count / maxCatCount) * 100);
        return (
          '<div class="chart-bar-row">' +
          '  <div class="chart-bar-meta">' +
          '    <span class="course-code-pill' +
          (c.isCampusInfo ? ' is-campus' : '') +
          '">' +
          SelasarUI.escapeHtml(c.kode) +
          '</span>' +
          '    <span class="fw-semibold small">' +
          SelasarUI.escapeHtml(c.nama) +
          '</span>' +
          '    <span class="ms-auto tabular-num fw-bold small">' +
          count +
          ' thread</span>' +
          '  </div>' +
          '  <div class="chart-track">' +
          '    <div class="chart-fill' +
          (c.isCampusInfo ? ' is-pink' : '') +
          '" style="width:' +
          pct +
          '%"></div>' +
          '  </div>' +
          '</div>'
        );
      })
      .join('');

    /* Derive 7-day activity directly from actual store timestamps (threads + comments) */
    const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const allDates = threads
      .map((t) => new Date(t.waktu).getTime())
      .concat(comments.map((c) => new Date(c.waktu).getTime()))
      .filter((ms) => !Number.isNaN(ms));
    const anchorMs = allDates.length ? Math.max.apply(null, allDates) : Date.now();
    const anchorDate = new Date(anchorMs);
    anchorDate.setHours(0, 0, 0, 0);

    const weeklySeries = [];
    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date(anchorDate.getTime() - offset * 86400000);
      const key = d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate();
      const tCount = threads.filter((t) => {
        const dt = new Date(t.waktu);
        return dt.getFullYear() + '-' + dt.getMonth() + '-' + dt.getDate() === key;
      }).length;
      const cCount = comments.filter((c) => {
        const dt = new Date(c.waktu);
        return dt.getFullYear() + '-' + dt.getMonth() + '-' + dt.getDate() === key;
      }).length;
      weeklySeries.push({
        label: dayNames[d.getDay()],
        dateShort: d.getDate() + '/' + (d.getMonth() + 1),
        threads: tCount,
        comments: cCount
      });
    }
    const maxAct = Math.max(1, ...weeklySeries.map((d) => Math.max(d.threads, d.comments)));
    const weeklyBarsHtml = weeklySeries
      .map((d) => {
        const hT = d.threads ? Math.max(12, Math.round((d.threads / maxAct) * 100)) : 4;
        const hC = d.comments ? Math.max(12, Math.round((d.comments / maxAct) * 100)) : 4;
        return (
          '<div class="weekly-col">' +
          '  <span class="weekly-count-tag tabular-num">' +
          (d.comments + d.threads) +
          '</span>' +
          '  <div class="weekly-bars">' +
          (d.comments
            ? '<span class="w-bar w-bar-navy" style="height:' +
              hC +
              '%" title="' +
              d.dateShort +
              ': ' +
              d.comments +
              ' komentar"></span>'
            : '<span class="w-bar w-bar-empty" title="' + d.dateShort + ': 0 komentar"></span>') +
          (d.threads
            ? '<span class="w-bar w-bar-pink" style="height:' +
              hT +
              '%" title="' +
              d.dateShort +
              ': ' +
              d.threads +
              ' thread"></span>'
            : '<span class="w-bar w-bar-empty" title="' + d.dateShort + ': 0 thread"></span>') +
          '  </div>' +
          '  <span class="weekly-lbl">' +
          d.label +
          '</span>' +
          '</div>'
        );
      })
      .join('');

    const urgentBannerHtml = pendingReports.length
      ? '<div class="admin-action-banner is-urgent mb-4" role="region" aria-label="Tindakan prioritas">' +
        '  <div class="d-flex align-items-center gap-3">' +
        '    <span class="action-banner-ico">' +
        SelasarUI.icon('flag', 20) +
        '</span>' +
        '    <div>' +
        '      <div class="fw-bold">' +
        pendingReports.length +
        ' laporan menunggu tinjauan</div>' +
        '      <div class="small text-muted">Periksa antrean moderasi agar forum kampus tetap tertib.</div>' +
        '    </div>' +
        '  </div>' +
        '  <a href="laporan.html" class="btn-accent">Tinjau Sekarang</a>' +
        '</div>'
      : '<div class="admin-action-banner is-clear mb-4" role="region" aria-label="Status moderasi">' +
        '  <div class="d-flex align-items-center gap-3">' +
        '    <span class="action-banner-ico">' +
        SelasarUI.icon('checkCircle', 20) +
        '</span>' +
        '    <div>' +
        '      <div class="fw-bold">Semua laporan sudah ditangani</div>' +
        '      <div class="small text-muted">Tidak ada antrean moderasi yang menunggu saat ini.</div>' +
        '    </div>' +
        '  </div>' +
        '  <a href="thread.html" class="btn-ghost btn-xs">Kelola Thread</a>' +
        '</div>';

    mount.innerHTML =
      urgentBannerHtml +
      '<div class="concourse-kpi-strip concourse-kpi-3" role="region" aria-label="Angka ringkas forum">' +
      '  <div class="kpi-cell">' +
      '    <div class="kpi-top"><span class="kpi-label">Thread</span>' +
      SelasarUI.icon('message', 18) +
      '</div>' +
      '    <div class="kpi-value tabular-num">' +
      threads.length +
      '</div>' +
      '    <div class="kpi-sub">' +
      solvedThreads.length +
      ' sudah memiliki Best Answer</div>' +
      '  </div>' +
      '  <div class="kpi-cell">' +
      '    <div class="kpi-top"><span class="kpi-label">Komentar</span>' +
      SelasarUI.icon('reply', 18) +
      '</div>' +
      '    <div class="kpi-value tabular-num">' +
      comments.length +
      '</div>' +
      '    <div class="kpi-sub">Diskusi aktif antar mahasiswa</div>' +
      '  </div>' +
      '  <div class="kpi-cell">' +
      '    <div class="kpi-top"><span class="kpi-label">Anggota</span>' +
      SelasarUI.icon('users', 18) +
      '</div>' +
      '    <div class="kpi-value tabular-num">' +
      users.length +
      '</div>' +
      '    <div class="kpi-sub">Lintas departemen &amp; angkatan PENS</div>' +
      '  </div>' +
      '</div>' +
      '<div class="ledger-panel mt-4">' +
      '  <div class="ledger-toolbar">' +
      '    <h2 class="h6 fw-bold mb-0">Laporan Terbaru</h2>' +
      '    <a href="laporan.html" class="btn-ghost btn-xs">Lihat Semua</a>' +
      '  </div>' +
      (pendingReports.length
        ? '<div class="table-responsive"><table class="table selasar-table mb-0"><thead><tr><th>Target</th><th>Pelapor</th><th>Alasan</th><th>Waktu</th><th class="text-end">Aksi</th></tr></thead><tbody>' +
          pendingReports
            .slice(0, 3)
            .map((r) => {
              const reporter = SelasarStore.getUserById(r.pelaporId);
              return (
                '<tr>' +
                '  <td><span class="badge-navy-soft">' +
                (r.targetType === 'thread' ? 'Thread' : 'Komentar') +
                '</span></td>' +
                '  <td>' +
                SelasarUI.escapeHtml(reporter ? reporter.nama : 'Mahasiswa') +
                '</td>' +
                '  <td><div class="report-reason-cell" title="' +
                SelasarUI.escapeHtml(r.alasan) +
                '">' +
                SelasarUI.escapeHtml(r.alasan) +
                '</div></td>' +
                '  <td class="tabular-num small text-muted">' +
                SelasarUI.formatTimeAgo(r.waktu) +
                '</td>' +
                '  <td class="text-end"><a href="laporan.html" class="btn-brand btn-xs">Tindak</a></td>' +
                '</tr>'
              );
            })
            .join('') +
          '</tbody></table></div>'
        : '<div class="p-4 text-center text-muted small">Semua laporan sudah ditindaklanjuti.</div>') +
      '</div>' +
      '<div class="row g-4 mt-1">' +
      '  <div class="col-lg-6">' +
      '    <div class="ledger-panel p-4 h-100">' +
      '      <div class="d-flex align-items-center justify-content-between mb-3">' +
      '        <h2 class="h6 fw-bold mb-0">Distribusi Thread per Kategori</h2>' +
      '        <a href="kategori.html" class="small fw-semibold text-decoration-none">Kelola</a>' +
      '      </div>' +
      '      <div class="d-grid gap-3">' +
      catBarsHtml +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="col-lg-6">' +
      '    <div class="ledger-panel p-4 h-100">' +
      '      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">' +
      '        <h2 class="h6 fw-bold mb-0">Aktivitas 7 Hari Terakhir</h2>' +
      '        <div class="d-flex align-items-center gap-3 small">' +
      '          <span class="legend-item"><span class="legend-dot is-navy"></span>Komentar</span>' +
      '          <span class="legend-item"><span class="legend-dot is-pink"></span>Thread</span>' +
      '        </div>' +
      '      </div>' +
      '      <div class="small text-muted mb-2">Dihitung dari stempel waktu data lokal (angka di atas = total harian).</div>' +
      '      <div class="weekly-chart-box">' +
      weeklyBarsHtml +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>';
  }

  /* ========================== ADMIN THREADS ========================== */
  function initAdminThreads() {
    const mount = document.getElementById('adminThreadsMount');
    if (!mount) return;
    if (!SelasarAuth.ensureAdminAccess(mount)) return;

    let filterQ = '';
    let filterCat = 'all';

    function render() {
      const categories = SelasarStore.getCategories(false);
      let list = SelasarStore.getThreads();
      if (filterCat !== 'all') list = list.filter((t) => t.kategoriId === filterCat);
      if (filterQ) {
        const q = filterQ.toLowerCase();
        list = list.filter((t) => (t.judul + ' ' + (t.kodeMatkul || '')).toLowerCase().includes(q));
      }

      mount.innerHTML =
        '<div class="ledger-panel">' +
        '  <div class="ledger-toolbar flex-wrap gap-2">' +
        '    <input type="search" id="adminThreadSearch" class="form-control form-control-sm" style="max-width:280px" placeholder="Filter judul atau kode matkul..." value="' +
        SelasarUI.escapeHtml(filterQ) +
        '">' +
        '    <select id="adminThreadCatFilter" class="form-select form-select-sm" style="max-width:230px">' +
        '      <option value="all">Semua Kategori</option>' +
        categories
          .map(
            (c) =>
              '<option value="' +
              SelasarUI.escapeHtml(c.id) +
              '"' +
              (filterCat === c.id ? ' selected' : '') +
              '>' +
              SelasarUI.escapeHtml(c.nama) +
              '</option>'
          )
          .join('') +
        '    </select>' +
        '    <span class="small text-muted ms-auto tabular-num">' +
        list.length +
        ' thread</span>' +
        '  </div>' +
        '  <div class="table-responsive">' +
        '    <table class="table selasar-table mb-0">' +
        '      <thead>' +
        '        <tr>' +
        '          <th>Judul Diskusi</th>' +
        '          <th>Kategori</th>' +
        '          <th>Status</th>' +
        '          <th>Statistik</th>' +
        '          <th class="text-end">Tindakan</th>' +
        '        </tr>' +
        '      </thead>' +
        '      <tbody>' +
        list
          .map((t) => {
            const author = SelasarStore.getUserById(t.penulisId);
            const commentsCount = SelasarStore.getCommentsByThread(t.id).length;
            return (
              '<tr>' +
              '  <td style="min-width:260px">' +
              '    <a href="../thread.html?id=' +
              SelasarUI.escapeHtml(t.id) +
              '" class="fw-bold text-decoration-none author-link d-block">' +
              SelasarUI.escapeHtml(t.judul) +
              '</a>' +
              '    <span class="small text-muted">' +
              SelasarUI.escapeHtml(author ? author.nama : 'Mahasiswa') +
              ' · ' +
              SelasarUI.formatTimeAgo(t.waktu) +
              '</span>' +
              '  </td>' +
              '  <td style="min-width:190px">' +
              '    <select class="form-select form-select-sm" data-move-cat="' +
              SelasarUI.escapeHtml(t.id) +
              '" aria-label="Pindah kategori">' +
              categories
                .map(
                  (c) =>
                    '<option value="' +
                    SelasarUI.escapeHtml(c.id) +
                    '"' +
                    (t.kategoriId === c.id ? ' selected' : '') +
                    '>' +
                    SelasarUI.escapeHtml(c.nama) +
                    '</option>'
                )
                .join('') +
              '    </select>' +
              '  </td>' +
              '  <td>' +
              '    <div class="d-flex flex-wrap gap-1">' +
              (t.pinned ? '<span class="badge-pink-soft">Dipin</span>' : '') +
              (t.locked ? '<span class="badge-locked">Terkunci</span>' : '') +
              (t.bestAnswerId ? '<span class="badge-solved">Terjawab</span>' : '') +
              (!t.pinned && !t.locked && !t.bestAnswerId ? '<span class="badge-navy-soft">Aktif</span>' : '') +
              '    </div>' +
              '  </td>' +
              '  <td class="tabular-num small text-muted">' +
              (t.upvote || 0) +
              ' vote · ' +
              commentsCount +
              ' balasan</td>' +
              '  <td class="text-end text-nowrap">' +
              '    <button type="button" class="action-chip' +
              (t.pinned ? ' is-voted' : '') +
              '" data-pin-thread="' +
              SelasarUI.escapeHtml(t.id) +
              '" title="Pin / Unpin">' +
              SelasarUI.icon('pin', 13) +
              (t.pinned ? ' Lepas Pin' : ' Pin') +
              '</button>' +
              '    <button type="button" class="action-chip" data-lock-thread="' +
              SelasarUI.escapeHtml(t.id) +
              '" title="Kunci / Buka">' +
              SelasarUI.icon(t.locked ? 'unlock' : 'lock', 13) +
              (t.locked ? ' Buka' : ' Kunci') +
              '</button>' +
              '    <button type="button" class="action-chip text-danger" data-del-thread="' +
              SelasarUI.escapeHtml(t.id) +
              '" title="Hapus">' +
              SelasarUI.icon('trash', 13) +
              '</button>' +
              '  </td>' +
              '</tr>'
            );
          })
          .join('') +
        '      </tbody>' +
        '    </table>' +
        '  </div>' +
        '</div>';

      mount.querySelector('#adminThreadSearch').addEventListener('input', (e) => {
        filterQ = e.target.value;
        render();
      });
      mount.querySelector('#adminThreadCatFilter').addEventListener('change', (e) => {
        filterCat = e.target.value;
        render();
      });

      mount.querySelectorAll('[data-move-cat]').forEach((sel) => {
        sel.addEventListener('change', () => {
          const tid = sel.getAttribute('data-move-cat');
          SelasarStore.updateThread(tid, { kategoriId: sel.value });
          SelasarUI.toast('Kategori thread dipindahkan.', 'success');
          render();
        });
      });

      mount.querySelectorAll('[data-pin-thread]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tid = btn.getAttribute('data-pin-thread');
          const t = SelasarStore.getThreadById(tid);
          SelasarStore.updateThread(tid, { pinned: !t.pinned });
          SelasarUI.toast(!t.pinned ? 'Thread disematkan di papan atas.' : 'Pin thread dilepas.', 'info');
          render();
        });
      });

      mount.querySelectorAll('[data-lock-thread]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tid = btn.getAttribute('data-lock-thread');
          const t = SelasarStore.getThreadById(tid);
          SelasarStore.updateThread(tid, { locked: !t.locked });
          SelasarUI.toast(!t.locked ? 'Thread dikunci.' : 'Kunci thread dibuka.', 'info');
          render();
        });
      });

      mount.querySelectorAll('[data-del-thread]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tid = btn.getAttribute('data-del-thread');
          if (!window.confirm('Hapus thread ini beserta seluruh komentarnya?')) return;
          SelasarStore.deleteThread(tid);
          SelasarUI.toast('Thread dihapus oleh moderator.', 'info');
          render();
        });
      });
    }

    render();
  }

  /* ========================== ADMIN LAPORAN ========================== */
  function initAdminReports() {
    const mount = document.getElementById('adminReportsMount');
    if (!mount) return;
    if (!SelasarAuth.ensureAdminAccess(mount)) return;

    let statusTab = 'pending';

    function render() {
      const all = SelasarStore.getReports();
      const pendingCount = all.filter((r) => r.status === 'pending').length;
      const doneCount = all.filter((r) => r.status === 'selesai').length;
      const list = all.filter((r) => (statusTab === 'all' ? true : r.status === statusTab));

      mount.innerHTML =
        '<div class="ledger-panel">' +
        '  <div class="ledger-toolbar">' +
        '    <div class="sort-tabs">' +
        '      <button type="button" class="sort-tab' +
        (statusTab === 'pending' ? ' is-active' : '') +
        '" data-rep-tab="pending">Menunggu (' +
        pendingCount +
        ')</button>' +
        '      <button type="button" class="sort-tab' +
        (statusTab === 'selesai' ? ' is-active' : '') +
        '" data-rep-tab="selesai">Selesai (' +
        doneCount +
        ')</button>' +
        '      <button type="button" class="sort-tab' +
        (statusTab === 'all' ? ' is-active' : '') +
        '" data-rep-tab="all">Semua (' +
        all.length +
        ')</button>' +
        '    </div>' +
        '  </div>' +
        (list.length
          ? '<div class="divide-list">' +
            list
              .map((r) => {
                const reporter = SelasarStore.getUserById(r.pelaporId);
                const targetContent =
                  r.targetType === 'thread'
                    ? SelasarStore.getThreadById(r.targetId)
                    : SelasarStore.getCommentById(r.targetId);
                const targetPreview = targetContent
                  ? r.targetType === 'thread'
                    ? targetContent.judul
                    : SelasarUI.truncate(targetContent.isi, 160)
                  : '(Konten sudah dihapus)';

                return (
                  '<div class="report-queue-item">' +
                  '  <div class="d-flex flex-wrap align-items-center gap-2 mb-2">' +
                  '    <span class="' +
                  (r.status === 'pending' ? 'badge-pink-soft' : 'badge-solved') +
                  '">' +
                  (r.status === 'pending' ? 'Menunggu Tinjauan' : 'Selesai') +
                  '</span>' +
                  '    <span class="badge-navy-soft">' +
                  (r.targetType === 'thread' ? 'Laporan Thread' : 'Laporan Komentar') +
                  '</span>' +
                  '    <span class="small text-muted">Pelapor: <strong>' +
                  SelasarUI.escapeHtml(reporter ? reporter.nama : 'Mahasiswa') +
                  '</strong> · ' +
                  SelasarUI.formatTimeAgo(r.waktu) +
                  '</span>' +
                  '  </div>' +
                  '  <div class="mb-2"><strong>Alasan:</strong> ' +
                  SelasarUI.escapeHtml(r.alasan) +
                  '</div>' +
                  '  <div class="report-excerpt-box">' +
                  '    <span class="small text-muted d-block mb-1">Konten terlapor:</span>' +
                  '    <div class="small fw-semibold">' +
                  SelasarUI.escapeHtml(targetPreview) +
                  '</div>' +
                  '  </div>' +
                  (r.tindakan
                    ? '<div class="small text-muted mt-2">Catatan tindakan: <strong>' +
                      SelasarUI.escapeHtml(r.tindakan) +
                      '</strong></div>'
                    : '') +
                  '  <div class="d-flex flex-wrap gap-2 mt-3">' +
                  (r.threadId
                    ? '<a href="../thread.html?id=' +
                      SelasarUI.escapeHtml(r.threadId) +
                      '" class="btn-ghost btn-xs" target="_blank" rel="noopener">Lihat Konteks</a>'
                    : '') +
                  (r.status === 'pending'
                    ? (targetContent
                        ? '<button type="button" class="btn-danger-soft btn-xs" data-rep-delete="' +
                          SelasarUI.escapeHtml(r.id) +
                          '">' +
                          SelasarUI.icon('trash', 13) +
                          ' Hapus Konten & Selesaikan</button>'
                        : '') +
                      '<button type="button" class="btn-brand btn-xs" data-rep-dismiss="' +
                      SelasarUI.escapeHtml(r.id) +
                      '">' +
                      SelasarUI.icon('check', 13) +
                      ' Tandai Selesai (Abaikan)</button>'
                    : '') +
                  '  </div>' +
                  '</div>'
                );
              })
              .join('') +
            '</div>'
          : '<div class="p-5 text-center text-muted small">Tidak ada laporan pada tab ini.</div>') +
        '</div>';

      mount.querySelectorAll('[data-rep-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          statusTab = btn.getAttribute('data-rep-tab');
          render();
        });
      });

      mount.querySelectorAll('[data-rep-delete]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const rid = btn.getAttribute('data-rep-delete');
          const r = SelasarStore.getReports().find((x) => x.id === rid);
          if (!r) return;
          if (!window.confirm('Hapus konten yang dilaporkan dan tandai laporan selesai?')) return;
          if (r.targetType === 'thread') {
            SelasarStore.deleteThread(r.targetId);
          } else {
            SelasarStore.deleteComment(r.targetId);
          }
          SelasarStore.updateReport(rid, { status: 'selesai', tindakan: 'Konten dihapus oleh admin' });
          SelasarUI.toast('Konten dihapus dan laporan diselesaikan.', 'success');
          SelasarUI.renderAdminShell('laporan');
          render();
        });
      });

      mount.querySelectorAll('[data-rep-dismiss]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const rid = btn.getAttribute('data-rep-dismiss');
          SelasarStore.updateReport(rid, { status: 'selesai', tindakan: 'Ditinjau — tidak melanggar aturan' });
          SelasarUI.toast('Laporan ditandai selesai.', 'info');
          SelasarUI.renderAdminShell('laporan');
          render();
        });
      });
    }

    render();
  }

  /* ========================== ADMIN KATEGORI ========================== */
  function initAdminCategories() {
    const mount = document.getElementById('adminCategoriesMount');
    if (!mount) return;
    if (!SelasarAuth.ensureAdminAccess(mount)) return;

    let editingId = null;

    function render() {
      const categories = SelasarStore.getCategories(false);
      const threads = SelasarStore.getThreads();
      const editing = editingId ? SelasarStore.getCategoryById(editingId) : null;

      mount.innerHTML =
        '<div class="row g-4">' +
        '  <div class="col-lg-4">' +
        '    <div class="ledger-panel p-4">' +
        '      <h2 class="h6 fw-bold mb-3">' +
        (editing ? 'Ubah Kategori' : 'Tambah Kategori Baru') +
        '</h2>' +
        '      <form id="adminCatForm" class="d-grid gap-3">' +
        '        <div>' +
        '          <label class="form-label fw-semibold" for="catKode">Kode Singkat</label>' +
        '          <input type="text" id="catKode" class="form-control" maxlength="10" required placeholder="Misal: PJJ" value="' +
        SelasarUI.escapeHtml(editing ? editing.kode : '') +
        '">' +
        '        </div>' +
        '        <div>' +
        '          <label class="form-label fw-semibold" for="catNama">Nama Departemen / Kategori</label>' +
        '          <input type="text" id="catNama" class="form-control" required placeholder="Misal: PJJ &amp; Kampus Daerah PENS" value="' +
        SelasarUI.escapeHtml(editing ? editing.nama : '') +
        '">' +
        '        </div>' +
        '        <div>' +
        '          <label class="form-label fw-semibold" for="catDesk">Deskripsi</label>' +
        '          <textarea id="catDesk" class="form-control" rows="3" required placeholder="Cakupan program studi, lab, atau topik PENS...">' +
        SelasarUI.escapeHtml(editing ? editing.deskripsi : '') +
        '</textarea>' +
        '        </div>' +
        '        <div class="form-check">' +
        '          <input class="form-check-input" type="checkbox" id="catIsCampus"' +
        (editing && editing.isCampusInfo ? ' checked' : '') +
        '>' +
        '          <label class="form-check-label small" for="catIsCampus">Tandai sebagai kategori Event &amp; Info PENS</label>' +
        '        </div>' +
        '        <div class="d-flex gap-2">' +
        '          <button type="submit" class="btn-accent flex-grow-1 justify-content-center">' +
        (editing ? 'Simpan Perubahan' : 'Tambah Kategori') +
        '</button>' +
        (editing ? '<button type="button" class="btn-ghost" id="btnCancelCatEdit">Batal</button>' : '') +
        '        </div>' +
        '      </form>' +
        '    </div>' +
        '  </div>' +
        '  <div class="col-lg-8">' +
        '    <div class="ledger-panel">' +
        '      <div class="ledger-toolbar">' +
        '        <h2 class="h6 fw-bold mb-0">Daftar Kategori Terdaftar</h2>' +
        '        <span class="small text-muted tabular-num">' +
        categories.length +
        ' kategori</span>' +
        '      </div>' +
        '      <div class="table-responsive">' +
        '        <table class="table selasar-table mb-0">' +
        '          <thead><tr><th>Kode & Nama</th><th>Thread</th><th>Status</th><th class="text-end">Aksi</th></tr></thead>' +
        '          <tbody>' +
        categories
          .map((c) => {
            const count = threads.filter((t) => t.kategoriId === c.id).length;
            return (
              '<tr>' +
              '  <td>' +
              '    <div class="d-flex align-items-center gap-2 mb-1">' +
              '      <span class="course-code-pill' +
              (c.isCampusInfo ? ' is-campus' : '') +
              '">' +
              SelasarUI.escapeHtml(c.kode) +
              '</span>' +
              '      <span class="fw-bold">' +
              SelasarUI.escapeHtml(c.nama) +
              '</span>' +
              '    </div>' +
              '    <div class="small text-muted">' +
              SelasarUI.escapeHtml(c.deskripsi) +
              '</div>' +
              '  </td>' +
              '  <td class="tabular-num fw-semibold">' +
              count +
              '</td>' +
              '  <td><span class="' +
              (c.aktif !== false ? 'badge-solved' : 'badge-locked') +
              '">' +
              (c.aktif !== false ? 'Aktif' : 'Diarsipkan') +
              '</span></td>' +
              '  <td class="text-end text-nowrap">' +
              '    <button type="button" class="action-chip" data-edit-cat="' +
              SelasarUI.escapeHtml(c.id) +
              '">' +
              SelasarUI.icon('edit', 13) +
              ' Ubah</button>' +
              '    <button type="button" class="action-chip" data-toggle-cat="' +
              SelasarUI.escapeHtml(c.id) +
              '">' +
              (c.aktif !== false ? 'Arsipkan' : 'Aktifkan') +
              '</button>' +
              (count === 0
                ? '<button type="button" class="action-chip text-danger" data-del-cat="' +
                  SelasarUI.escapeHtml(c.id) +
                  '">' +
                  SelasarUI.icon('trash', 13) +
                  '</button>'
                : '') +
              '  </td>' +
              '</tr>'
            );
          })
          .join('') +
        '          </tbody>' +
        '        </table>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</div>';

      mount.querySelector('#adminCatForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const payload = {
          kode: mount.querySelector('#catKode').value,
          nama: mount.querySelector('#catNama').value,
          deskripsi: mount.querySelector('#catDesk').value,
          isCampusInfo: mount.querySelector('#catIsCampus').checked
        };
        if (editing) {
          SelasarStore.updateCategory(editing.id, payload);
          SelasarUI.toast('Kategori diperbarui.', 'success');
          editingId = null;
        } else {
          SelasarStore.createCategory(payload);
          SelasarUI.toast('Kategori baru ditambahkan.', 'success');
        }
        render();
      });

      const cancelBtn = mount.querySelector('#btnCancelCatEdit');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
          editingId = null;
          render();
        });
      }

      mount.querySelectorAll('[data-edit-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          editingId = btn.getAttribute('data-edit-cat');
          render();
        });
      });

      mount.querySelectorAll('[data-toggle-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cid = btn.getAttribute('data-toggle-cat');
          const c = SelasarStore.getCategoryById(cid);
          SelasarStore.updateCategory(cid, { aktif: c.aktif === false });
          SelasarUI.toast(c.aktif === false ? 'Kategori diaktifkan kembali.' : 'Kategori diarsipkan.', 'info');
          render();
        });
      });

      mount.querySelectorAll('[data-del-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cid = btn.getAttribute('data-del-cat');
          if (!window.confirm('Hapus kategori kosong ini?')) return;
          SelasarStore.deleteCategory(cid);
          SelasarUI.toast('Kategori dihapus.', 'info');
          render();
        });
      });
    }

    render();
  }

  global.SelasarAdmin = {
    initAdminDashboard,
    initAdminThreads,
    initAdminReports,
    initAdminCategories
  };
})(window);
