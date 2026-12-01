/* ==========================================================================
   Selasar — UI Helpers, Icons, Shared Shell, Toasts, Modals & Theme
   ========================================================================== */
(function (global) {
  'use strict';

  const ICONS = {
    search: '<circle cx="11" cy="11" r="7.5"/><path d="m20 20-3.8-3.8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    arrowUp: '<path d="m12 5 6 6H6l6-6Z"/><path d="M12 11v8"/>',
    chevronUp: '<path d="m18 15-6-6-6 6"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1 1 1 0 0 1 1 1z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.7-1.5"/>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    reply: '<polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    sparkle: '<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/>',
    more: '<circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>'
  };

  function icon(name, size) {
    const px = size || 16;
    const inner = ICONS[name] || ICONS.book;
    return (
      '<svg class="ui-icon" width="' +
      px +
      '" height="' +
      px +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      inner +
      '</svg>'
    );
  }

  function brandLogoSvg(size) {
    const px = size || 34;
    return (
      '<svg width="' +
      px +
      '" height="' +
      px +
      '" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
      '<rect x="6" y="6" width="52" height="52" rx="14" fill="#16161A"/>' +
      '<rect x="3" y="3" width="52" height="52" rx="14" fill="#FFE14D" stroke="#16161A" stroke-width="3.2"/>' +
      '<path d="M14 20.5C14 16.5 17.5 14 23 14H37C42 14 45 16.8 45 21V31.5C45 35.8 41.5 38 36.5 38H26.5L17.5 45.5L18.8 38C15.6 37.2 14 34.8 14 31.2V20.5Z" fill="#FFFFFF" stroke="#16161A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M21 23C25 22.3 31 22.4 37.5 23.2" stroke="#1E52D8" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M21 29.8C25.5 29.2 29.5 30.2 33 29.5" stroke="#D62868" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M47 10L48.7 13.8L52.8 14.3L49.7 17L50.5 21L47 18.9L43.5 21L44.3 17L41.2 14.3L45.3 13.8L47 10Z" fill="#FF5C93" stroke="#16161A" stroke-width="1.8" stroke-linejoin="round"/>' +
      '</svg>'
    );
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Safe rich text: escapes ALL raw HTML first, then formats paragraphs, **bold**, and `code` */
  function formatRichText(raw) {
    const escaped = escapeHtml(raw || '');
    const blocks = escaped.split(/\n{2,}/);
    return blocks
      .map((block) => {
        let html = block
          .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
          .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
          .replace(/\n/g, '<br>');
        return '<p>' + html + '</p>';
      })
      .join('');
  }

  function truncate(str, maxLen) {
    const text = String(str || '').replace(/\*\*|`/g, '').replace(/\s+/g, ' ').trim();
    if (text.length <= maxLen) return text;
    return text.slice(0, maxLen).trimEnd() + '…';
  }

  function getInitials(name) {
    const parts = String(name || 'M').trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function renderAvatar(user, sizeClass) {
    const cls = sizeClass ? 'avatar-badge ' + sizeClass : 'avatar-badge';
    if (!user) {
      return '<span class="' + cls + '" aria-hidden="true">?</span>';
    }
    if (user.avatar) {
      return (
        '<img class="' +
        cls +
        ' avatar-img" src="' +
        escapeHtml(user.avatar) +
        '" alt="Foto profil ' +
        escapeHtml(user.nama) +
        '">'
      );
    }
    const roleClass = user.role === 'admin' ? ' avatar-admin' : '';
    return (
      '<span class="' +
      cls +
      roleClass +
      '" aria-hidden="true">' +
      escapeHtml(getInitials(user.nama)) +
      '</span>'
    );
  }

  function formatTimeAgo(isoString) {
    if (!isoString) return '';
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return '';
    const diffMs = Date.now() - date.getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'Baru saja';
    if (mins < 60) return mins + ' mnt lalu';
    const hours = Math.floor(mins / 60);
    if (hours < 24) return hours + ' jam lalu';
    const days = Math.floor(hours / 24);
    if (days < 7) return days + ' hari lalu';
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  function formatFullDate(isoString) {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  /* Theme: Default Sketchbook Warna ('color') <-> Mode Abu-Putih ('mono') */
  function applyTheme(theme) {
    const isMono = theme === 'mono';
    if (isMono) {
      document.documentElement.setAttribute('data-theme', 'mono');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    document.documentElement.setAttribute('data-bs-theme', 'light');
    SelasarStore.setTheme(isMono ? 'mono' : 'color');
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-label', isMono ? 'Kembali ke Mode Warna' : 'Aktifkan Mode Abu-Putih');
      btn.setAttribute('title', isMono ? 'Mode Warna' : 'Mode Abu-Putih');
      btn.setAttribute('aria-pressed', isMono ? 'true' : 'false');
      btn.innerHTML = icon(isMono ? 'sparkle' : 'contrast', 17);
    });
  }

  function initTheme() {
    applyTheme(SelasarStore.getTheme());
  }

  function toggleTheme() {
    const next = SelasarStore.getTheme() === 'mono' ? 'color' : 'mono';
    applyTheme(next);
    toast(next === 'mono' ? 'Mode Abu-Putih diaktifkan' : 'Mode Warna Sketchbook diaktifkan', 'info');
  }

  /* Toast */
  function ensureToastContainer() {
    let container = document.getElementById('selasarToastStack');
    if (!container) {
      container = document.createElement('div');
      container.id = 'selasarToastStack';
      container.className = 'toast-stack';
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-atomic', 'true');
      document.body.appendChild(container);
    }
    return container;
  }

  function toast(message, variant) {
    const type = variant || 'success';
    const stack = ensureToastContainer();
    const el = document.createElement('div');
    el.className = 'selasar-toast selasar-toast-' + type;
    el.setAttribute('role', 'status');
    const iconName = type === 'danger' ? 'flag' : type === 'warning' ? 'lock' : 'checkCircle';
    el.innerHTML =
      '<span class="toast-ico">' +
      icon(iconName, 16) +
      '</span><span class="toast-msg">' +
      escapeHtml(message) +
      '</span>';
    stack.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-visible'));
    setTimeout(() => {
      el.classList.remove('is-visible');
      setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  /* Reusable Report Modal */
  function openReportModal(targetType, targetId, threadId) {
    const user = SelasarAuth.getCurrentUser();
    if (!user) {
      toast('Silakan masuk terlebih dahulu untuk melaporkan konten.', 'warning');
      window.location.href = SelasarStore.getBasePath() + 'login.html';
      return;
    }

    let modalEl = document.getElementById('selasarReportModal');
    if (!modalEl) {
      modalEl = document.createElement('div');
      modalEl.id = 'selasarReportModal';
      modalEl.className = 'modal fade';
      modalEl.tabIndex = -1;
      modalEl.setAttribute('aria-hidden', 'true');
      modalEl.innerHTML =
        '<div class="modal-dialog modal-dialog-centered">' +
        '  <div class="modal-content selasar-modal">' +
        '    <div class="modal-header">' +
        '      <h2 class="modal-title fs-5 fw-bold">Laporkan Konten</h2>' +
        '      <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button>' +
        '    </div>' +
        '    <form id="selasarReportForm">' +
        '      <div class="modal-body">' +
        '        <p class="text-muted small mb-3">Laporan akan masuk ke antrean moderasi Admin Selasar.</p>' +
        '        <div class="mb-3">' +
        '          <label for="reportReasonPreset" class="form-label fw-semibold">Kategori Pelanggaran</label>' +
        '          <select id="reportReasonPreset" class="form-select" required>' +
        '            <option value="Spam atau promosi komersial">Spam atau promosi komersial</option>' +
        '            <option value="Bahasa tidak sopan atau menyerang personal">Bahasa tidak sopan atau menyerang personal</option>' +
        '            <option value="Joki tugas atau bocoran ujian aktif">Joki tugas atau bocoran ujian aktif</option>' +
        '            <option value="Topik duplikat atau salah kategori">Topik duplikat atau salah kategori</option>' +
        '            <option value="Lainnya">Lainnya</option>' +
        '          </select>' +
        '        </div>' +
        '        <div class="mb-2">' +
        '          <label for="reportReasonNote" class="form-label fw-semibold">Detail Tambahan (opsional)</label>' +
        '          <textarea id="reportReasonNote" class="form-control" rows="3" placeholder="Jelaskan secara singkat konteks laporan Anda..."></textarea>' +
        '        </div>' +
        '      </div>' +
        '      <div class="modal-footer">' +
        '        <button type="button" class="btn-ghost" data-bs-dismiss="modal">Batal</button>' +
        '        <button type="submit" class="btn-accent">Kirim Laporan</button>' +
        '      </div>' +
        '    </form>' +
        '  </div>' +
        '</div>';
      document.body.appendChild(modalEl);
    }

    const form = modalEl.querySelector('#selasarReportForm');
    const preset = modalEl.querySelector('#reportReasonPreset');
    const note = modalEl.querySelector('#reportReasonNote');
    note.value = '';

    const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
    form.onsubmit = function (e) {
      e.preventDefault();
      const reason = note.value.trim() ? preset.value + ' — ' + note.value.trim() : preset.value;
      SelasarStore.createReport({
        targetType: targetType,
        targetId: targetId,
        threadId: threadId || targetId,
        pelaporId: user.id,
        alasan: reason
      });
      bsModal.hide();
      toast('Laporan terkirim ke antrean moderasi admin.', 'success');
    };
    bsModal.show();
  }

  /* Shared Navbar (User Pages) */
  function renderNavbar(activeKey) {
    const mount = document.getElementById('appNavbar');
    if (!mount) return;
    const base = SelasarStore.getBasePath();
    const user = SelasarAuth.getCurrentUser();
    const queryParam = new URLSearchParams(window.location.search).get('q') || '';
    const pendingReports = SelasarStore.getReports().filter((r) => r.status === 'pending').length;

    const userMenuHtml = user
      ? '<div class="dropdown">' +
        '  <button class="nav-user-trigger dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">' +
        renderAvatar(user, 'avatar-sm') +
        '    <span class="nav-user-name d-none d-xl-inline">' +
        escapeHtml(user.nama.split(' ')[0]) +
        '</span>' +
        '  </button>' +
        '  <ul class="dropdown-menu dropdown-menu-end selasar-dropdown">' +
        '    <li class="dropdown-user-summary">' +
        '      <div class="fw-bold">' +
        escapeHtml(user.nama) +
        '</div>' +
        '      <div class="small text-muted">' +
        escapeHtml(user.jurusan) +
        ' · ' +
        escapeHtml(user.angkatan) +
        '</div>' +
        '    </li>' +
        '    <li><hr class="dropdown-divider"></li>' +
        '    <li><a class="dropdown-item" href="' +
        base +
        'profil.html">' +
        icon('user', 15) +
        ' Profil & Tersimpan</a></li>' +
        (user.role === 'admin'
          ? '<li><a class="dropdown-item" href="' +
            base +
            'admin/dashboard.html">' +
            icon('shield', 15) +
            ' Panel Admin' +
            (pendingReports ? ' <span class="badge-pink-mini ms-auto">' + pendingReports + '</span>' : '') +
            '</a></li>'
          : '') +
        '    <li><hr class="dropdown-divider"></li>' +
        '    <li class="px-2 py-1 small text-muted fw-bold">Ganti Akun Demo</li>' +
        '    <li><button type="button" class="dropdown-item" data-nav-demo="u-1">Nadia (D4 TI · DTIK)</button></li>' +
        '    <li><button type="button" class="dropdown-item" data-nav-demo="u-2">Raka (D4 Elka · DTE)</button></li>' +
        '    <li><button type="button" class="dropdown-item" data-nav-demo="u-admin">Bagas (Admin PENS)</button></li>' +
        '    <li><hr class="dropdown-divider"></li>' +
        '    <li><button type="button" class="dropdown-item text-danger" id="btnNavLogout">' +
        icon('logout', 15) +
        ' Keluar</button></li>' +
        '  </ul>' +
        '</div>'
      : '<div class="d-flex align-items-center gap-2">' +
        '  <a href="' +
        base +
        'login.html" class="btn-nav-outline">Masuk</a>' +
        '  <a href="' +
        base +
        'register.html" class="btn-nav-light d-none d-sm-inline-flex">Daftar</a>' +
        '</div>';

    const navLinksItems =
      '<li><a class="nav-inline-link' +
      (activeKey === 'home' ? ' is-active' : '') +
      '" href="' +
      base +
      'index.html">Beranda</a></li>' +
      '<li><a class="nav-inline-link' +
      (activeKey === 'search' ? ' is-active' : '') +
      '" href="' +
      base +
      'cari.html">Jelajah</a></li>' +
      '<li><a class="nav-inline-link' +
      (activeKey === 'profile' ? ' is-active' : '') +
      '" href="' +
      base +
      'profil.html">Profil</a></li>' +
      '<li><a class="nav-inline-link' +
      (activeKey === 'admin' ? ' is-active' : '') +
      '" href="' +
      base +
      'admin/dashboard.html">Admin' +
      (pendingReports ? ' <span class="nav-pill-count">' + pendingReports + '</span>' : '') +
      '</a></li>';

    mount.innerHTML =
      '<header class="selasar-header">' +
      '  <nav class="navbar navbar-expand-lg selasar-navbar" aria-label="Navigasi utama">' +
      '    <div class="container-xl nav-shell-inner">' +
      '      <a class="brand-lockup" href="' +
      base +
      'index.html">' +
      '        <span class="brand-mark" aria-hidden="true">' +
      brandLogoSvg(34) +
      '        </span>' +
      '        <span class="brand-text">' +
      '          <span class="brand-name">Selasar PENS</span>' +
      '          <span class="brand-tag d-none d-xl-inline">Forum Mahasiswa PENS</span>' +
      '        </span>' +
      '      </a>' +
      '      <ul class="nav-inline-links d-none d-lg-flex">' +
      navLinksItems +
      '      </ul>' +
      '      <form class="nav-search-form d-none d-md-flex ms-lg-auto" action="' +
      base +
      'cari.html" method="get" role="search">' +
      '        <span class="nav-search-icon">' +
      icon('search', 16) +
      '</span>' +
      '        <input type="search" name="q" class="nav-search-input" value="' +
      escapeHtml(queryParam) +
      '" placeholder="Cari matkul, topik, tag..." aria-label="Cari diskusi">' +
      '      </form>' +
      '      <div class="nav-actions ms-auto ms-md-0">' +
      '        <svg class="nav-cta-arrow d-none d-xl-block" width="34" height="22" viewBox="0 0 38 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 16 C 8 4, 18 4, 20 12 C 21 16, 15 17, 15 12 C 15 7, 25 8, 34 11"/><path d="M29 6.5 L 35 11.2 L 29.5 15.5"/></svg>' +
      '        <a href="' +
      base +
      'buat-thread.html" class="btn-accent btn-sm-nav' +
      (activeKey === 'home' ? ' d-none d-md-inline-flex' : '') +
      '">' +
      icon('plus', 16) +
      '          <span class="d-none d-sm-inline">Buat Thread</span>' +
      '          <svg class="cta-doodle-star d-none d-sm-inline" width="14" height="14" viewBox="0 0 24 24" fill="#FFE14D" stroke="#16161A" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 14.6 8.6 21 9.4 16.2 13.8 17.5 20.2 12 17 6.5 20.2 7.8 13.8 3 9.4 9.4 8.6 12 2.5Z"/></svg>' +
      '        </a>' +
      '        <button type="button" class="btn-nav-icon" data-theme-toggle title="' +
      (SelasarStore.getTheme() === 'mono' ? 'Mode Warna' : 'Mode Abu-Putih') +
      '" aria-label="' +
      (SelasarStore.getTheme() === 'mono' ? 'Kembali ke Mode Warna' : 'Aktifkan Mode Abu-Putih') +
      '" aria-pressed="' +
      (SelasarStore.getTheme() === 'mono' ? 'true' : 'false') +
      '">' +
      icon(SelasarStore.getTheme() === 'mono' ? 'sparkle' : 'contrast', 17) +
      '        </button>' +
      '        <button class="btn-nav-icon d-lg-none" type="button" data-bs-toggle="collapse" data-bs-target="#mobileNavDrawer" aria-controls="mobileNavDrawer" aria-expanded="false" aria-label="Buka menu">' +
      icon('menu', 18) +
      '        </button>' +
      '        <div class="d-none d-lg-flex align-items-center gap-2">' +
      userMenuHtml +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '    <div class="container-xl d-lg-none">' +
      '      <div class="collapse navbar-collapse mobile-drawer" id="mobileNavDrawer">' +
      '        <form class="nav-search-form d-md-none my-3" action="' +
      base +
      'cari.html" method="get" role="search">' +
      '          <span class="nav-search-icon">' +
      icon('search', 16) +
      '</span>' +
      '          <input type="search" name="q" class="nav-search-input" value="' +
      escapeHtml(queryParam) +
      '" placeholder="Cari diskusi atau kode matkul..." aria-label="Cari diskusi">' +
      '        </form>' +
      '        <ul class="nav-inline-links flex-wrap pb-2">' +
      navLinksItems +
      '        </ul>' +
      '        <div class="pt-2 pb-3 border-top border-white border-opacity-10">' +
      userMenuHtml +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '  </nav>' +
      '</header>';

    mount.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', toggleTheme);
    });
    mount.querySelectorAll('[data-nav-demo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const uid = btn.getAttribute('data-nav-demo');
        SelasarAuth.quickLogin(uid);
        const u = SelasarStore.getUserById(uid);
        toast('Beralih akun ke ' + u.nama + '.', 'success');
        window.location.reload();
      });
    });
    const logoutBtn = mount.querySelector('#btnNavLogout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        SelasarAuth.logout();
        toast('Anda telah keluar dari akun demo.', 'info');
        window.location.href = base + 'index.html';
      });
    }
  }

  /* Shared Footer */
  function renderFooter() {
    const mount = document.getElementById('appFooter');
    if (!mount) return;
    const base = SelasarStore.getBasePath();
    mount.innerHTML =
      '<footer class="selasar-footer">' +
      '  <div class="container-xl footer-inner">' +
      '    <div class="footer-brand">' +
      '      <span class="fw-bold">Selasar PENS</span> · Forum Diskusi Mahasiswa Politeknik Elektronika Negeri Surabaya' +
      '      <span class="footer-note">Prototipe web statis (data tersimpan di localStorage browser Anda).</span>' +
      '    </div>' +
      '    <div class="footer-links">' +
      '      <a href="' +
      base +
      'index.html">Beranda</a>' +
      '      <a href="' +
      base +
      'cari.html">Pencarian</a>' +
      '      <a href="' +
      base +
      'profil.html">Data & Profil</a>' +
      '      <a href="' +
      base +
      'admin/dashboard.html">Admin</a>' +
      '    </div>' +
      '  </div>' +
      '</footer>';
  }

  /* Admin Shell Renderer */
  function renderAdminShell(activeAdminPage) {
    const mount = document.getElementById('adminSidebarMount');
    if (!mount) return;
    const user = SelasarAuth.getCurrentUser();
    const pendingCount = SelasarStore.getReports().filter((r) => r.status === 'pending').length;

    const links = [
      { key: 'dashboard', href: 'dashboard.html', label: 'Ringkasan', ico: 'chart' },
      { key: 'thread', href: 'thread.html', label: 'Thread', ico: 'message' },
      {
        key: 'laporan',
        href: 'laporan.html',
        label: 'Laporan',
        ico: 'flag',
        badge: pendingCount
      },
      { key: 'kategori', href: 'kategori.html', label: 'Kategori', ico: 'layers' }
    ];

    mount.innerHTML =
      '<aside class="admin-sidebar" aria-label="Menu Admin">' +
      '  <div class="admin-sidebar-top">' +
      '    <a class="brand-lockup" href="../index.html">' +
      '      <span class="brand-mark" aria-hidden="true">' +
      brandLogoSvg(32) +
      '      </span>' +
      '      <span class="brand-text">' +
      '        <span class="brand-name">Selasar PENS</span>' +
      '        <span class="brand-tag">Admin Moderasi</span>' +
      '      </span>' +
      '    </a>' +
      '    <button type="button" class="btn-nav-icon" data-theme-toggle title="' +
      (SelasarStore.getTheme() === 'mono' ? 'Mode Warna' : 'Mode Abu-Putih') +
      '" aria-label="' +
      (SelasarStore.getTheme() === 'mono' ? 'Kembali ke Mode Warna' : 'Aktifkan Mode Abu-Putih') +
      '">' +
      icon(SelasarStore.getTheme() === 'mono' ? 'sparkle' : 'contrast', 16) +
      '    </button>' +
      '  </div>' +
      '  <nav class="admin-nav">' +
      links
        .map(
          (item) =>
            '<a class="admin-nav-link' +
            (activeAdminPage === item.key ? ' is-active' : '') +
            '" href="' +
            item.href +
            '">' +
            icon(item.ico, 17) +
            '<span>' +
            item.label +
            '</span>' +
            (item.badge ? '<span class="badge-pink-mini ms-auto">' + item.badge + '</span>' : '') +
            '</a>'
        )
        .join('') +
      '  </nav>' +
      '  <div class="admin-sidebar-footer">' +
      (user
        ? '<div class="admin-user-chip">' +
          renderAvatar(user, 'avatar-sm') +
          '  <div class="min-w-0">' +
          '    <div class="admin-user-name text-truncate">' +
          escapeHtml(user.nama) +
          '</div>' +
          '    <div class="admin-role-sub">' +
          escapeHtml(user.role === 'admin' ? 'Administrator' : 'Mahasiswa') +
          '</div>' +
          '  </div>' +
          '</div>'
        : '') +
      '    <a href="../index.html" class="admin-back-link">' +
      icon('arrowLeft', 15) +
      ' Kembali ke Forum</a>' +
      '    <div class="admin-role-sub">Prototipe web statis (data lokal browser)</div>' +
      '  </div>' +
      '</aside>';

    mount.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', toggleTheme);
    });
  }

  global.SelasarUI = {
    icon,
    escapeHtml,
    formatRichText,
    truncate,
    getInitials,
    renderAvatar,
    formatTimeAgo,
    formatFullDate,
    initTheme,
    toggleTheme,
    toast,
    openReportModal,
    renderNavbar,
    renderFooter,
    renderAdminShell
  };
})(window);
