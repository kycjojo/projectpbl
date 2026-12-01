/* ==========================================================================
   Selasar — Thread Feed, Detail View, Composer + Duplicate Radar, & Profile
   ========================================================================== */
(function (global) {
  'use strict';

  function renderThreadRow(thread, currentUser, options) {
    const opts = options || {};
    const compact = Boolean(opts.compact);
    const author = SelasarStore.getUserById(thread.penulisId);
    const cat = SelasarStore.getCategoryById(thread.kategoriId);
    const commentsCount = SelasarStore.getCommentsByThread(thread.id).length;
    const isUpvoted = currentUser && Array.isArray(thread.upvotedBy) && thread.upvotedBy.includes(currentUser.id);
    const isSolved = Boolean(thread.bestAnswerId);
    const isBookmarked =
      currentUser && Array.isArray(currentUser.bookmarks) && currentUser.bookmarks.includes(thread.id);

    /* Keep at most 1 status sticker in compact mode for calm scanning */
    let statusBadgeHtml = '';
    if (isSolved) {
      statusBadgeHtml = '<span class="badge-solved">' + SelasarUI.icon('checkCircle', 12) + ' Terjawab</span>';
    } else if (thread.locked) {
      statusBadgeHtml = '<span class="badge-locked">' + SelasarUI.icon('lock', 12) + ' Terkunci</span>';
    } else if (thread.pinned) {
      statusBadgeHtml = '<span class="badge-pink-soft">' + SelasarUI.icon('pin', 12) + ' Dipin</span>';
    }

    return (
      '<article class="thread-row' +
      (compact ? ' is-compact' : '') +
      (thread.pinned ? ' is-pinned' : '') +
      (isSolved ? ' is-solved' : '') +
      '">' +
      '  <div class="thread-vote-col">' +
      '    <button type="button" class="vote-btn' +
      (isUpvoted ? ' is-voted' : '') +
      '" data-upvote-thread="' +
      SelasarUI.escapeHtml(thread.id) +
      '" aria-label="Upvote diskusi ' +
      SelasarUI.escapeHtml(thread.judul) +
      '" aria-pressed="' +
      (isUpvoted ? 'true' : 'false') +
      '">' +
      SelasarUI.icon('chevronUp', 16) +
      '      <span class="vote-count tabular-num">' +
      (thread.upvote || 0) +
      '</span>' +
      '    </button>' +
      '  </div>' +
      '  <div class="thread-main-col">' +
      '    <div class="thread-top-meta">' +
      (cat
        ? '<a href="index.html?cat=' +
          SelasarUI.escapeHtml(cat.id) +
          '" class="course-code-pill' +
          (cat.isCampusInfo ? ' is-campus' : '') +
          '">' +
          SelasarUI.escapeHtml(thread.kodeMatkul || cat.kode) +
          '</a>'
        : '') +
      (cat ? '<span class="cat-name-inline">' + SelasarUI.escapeHtml(cat.nama) + '</span>' : '') +
      statusBadgeHtml +
      '    </div>' +
      '    <h3 class="thread-row-title">' +
      '      <a href="thread.html?id=' +
      SelasarUI.escapeHtml(thread.id) +
      '">' +
      SelasarUI.escapeHtml(thread.judul) +
      '</a>' +
      '    </h3>' +
      (!compact
        ? '    <p class="thread-row-excerpt">' +
          SelasarUI.escapeHtml(SelasarUI.truncate(thread.isi, 145)) +
          '</p>'
        : '') +
      '    <div class="thread-bottom-meta">' +
      '      <div class="thread-author-inline">' +
      SelasarUI.renderAvatar(author, 'avatar-xs') +
      '        <a href="profil.html?id=' +
      SelasarUI.escapeHtml(thread.penulisId) +
      '" class="author-link">' +
      SelasarUI.escapeHtml(author ? author.nama : 'Mahasiswa') +
      '</a>' +
      '        <span class="meta-dot">·</span>' +
      '        <time datetime="' +
      SelasarUI.escapeHtml(thread.waktu) +
      '">' +
      SelasarUI.formatTimeAgo(thread.waktu) +
      '</time>' +
      '      </div>' +
      (!compact
        ? '      <div class="thread-tags-inline">' +
          (thread.tag || [])
            .slice(0, 3)
            .map(
              (tg) =>
                '<a href="cari.html?tag=' +
                encodeURIComponent(tg) +
                '" class="tag-chip">#' +
                SelasarUI.escapeHtml(tg) +
                '</a>'
            )
            .join('') +
          '      </div>'
        : '') +
      '      <div class="thread-stats-inline ms-auto">' +
      '        <a href="thread.html?id=' +
      SelasarUI.escapeHtml(thread.id) +
      '#commentsSection" class="stat-pill" title="Jumlah balasan">' +
      SelasarUI.icon('message', 14) +
      '          <span class="tabular-num">' +
      commentsCount +
      ' balasan</span>' +
      '        </a>' +
      (!compact
        ? '        <span class="stat-pill" title="Dilihat">' +
          SelasarUI.icon('eye', 14) +
          '          <span class="tabular-num">' +
          (thread.views || 0) +
          '</span>' +
          '        </span>'
        : '') +
      '        <button type="button" class="stat-icon-btn' +
      (isBookmarked ? ' is-saved' : '') +
      '" data-bookmark-thread="' +
      SelasarUI.escapeHtml(thread.id) +
      '" title="' +
      (isBookmarked ? 'Hapus dari tersimpan' : 'Simpan thread') +
      '" aria-label="Simpan thread">' +
      SelasarUI.icon('bookmark', 14) +
      '        </button>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</article>'
    );
  }

  function bindRowActions(container, rerender) {
    container.querySelectorAll('[data-upvote-thread]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const user = SelasarAuth.getCurrentUser();
        if (!user) {
          SelasarUI.toast('Masuk terlebih dahulu untuk memberi upvote.', 'warning');
          return;
        }
        const tid = btn.getAttribute('data-upvote-thread');
        SelasarStore.toggleThreadUpvote(tid, user.id);
        rerender();
      });
    });

    container.querySelectorAll('[data-bookmark-thread]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const user = SelasarAuth.getCurrentUser();
        if (!user) {
          SelasarUI.toast('Masuk terlebih dahulu untuk menyimpan thread.', 'warning');
          return;
        }
        const tid = btn.getAttribute('data-bookmark-thread');
        const res = SelasarStore.toggleBookmark(tid, user.id);
        SelasarUI.toast(res && res.saved ? 'Thread disimpan ke profil Anda.' : 'Thread dihapus dari daftar tersimpan.', 'info');
        rerender();
      });
    });
  }

  /* ========================== BERANDA (index.html) ========================== */
  function initHomePage() {
    const feedEl = document.getElementById('homeThreadList');
    if (!feedEl) return;

    const params = new URLSearchParams(window.location.search);
    const state = {
      cat: params.get('cat') || 'all',
      sort: params.get('sort') || 'terbaru',
      page: 1,
      perPage: 6
    };

    function renderDirectoryRail() {
      const rail = document.getElementById('facultyDirectoryRail');
      if (!rail) return;
      const categories = SelasarStore.getCategories(true);
      const threads = SelasarStore.getThreads();

      const allItem =
        '<button type="button" class="dir-rail-item' +
        (state.cat === 'all' ? ' is-active' : '') +
        '" data-cat-filter="all">' +
        '  <span class="dir-code">ALL</span>' +
        '  <span class="dir-label">Semua Diskusi</span>' +
        '  <span class="dir-count tabular-num">' +
        threads.length +
        '</span>' +
        '</button>';

      const items = categories
        .map((c) => {
          const cnt = threads.filter((t) => t.kategoriId === c.id).length;
          return (
            '<button type="button" class="dir-rail-item' +
            (state.cat === c.id ? ' is-active' : '') +
            (c.isCampusInfo ? ' is-campus-item' : '') +
            '" data-cat-filter="' +
            SelasarUI.escapeHtml(c.id) +
            '">' +
            '  <span class="dir-code">' +
            SelasarUI.escapeHtml(c.kode) +
            '</span>' +
            '  <span class="dir-label">' +
            SelasarUI.escapeHtml(c.nama) +
            '</span>' +
            '  <span class="dir-count tabular-num">' +
            cnt +
            '</span>' +
            '</button>'
          );
        })
        .join('');

      rail.innerHTML = allItem + items;
      rail.querySelectorAll('[data-cat-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.cat = btn.getAttribute('data-cat-filter');
          state.page = 1;
          renderAll();
        });
      });
    }

    function renderPinnedStrip() {
      const strip = document.getElementById('pinnedCampusStrip');
      if (!strip) return;
      const dismissed = sessionStorage.getItem('selasar_banner_dismissed') === '1';
      const pinned = SelasarStore.getThreads().filter((t) => t.pinned);
      if (!pinned.length || dismissed) {
        strip.classList.add('d-none');
        return;
      }
      const lead = pinned[0];
      const extraCount = pinned.length - 1;
      strip.classList.remove('d-none');
      strip.innerHTML =
        '<div class="campus-banner-inner">' +
        '  <span class="course-code-pill is-campus">' +
        SelasarUI.icon('megaphone', 12) +
        ' Info Kampus</span>' +
        '  <a href="thread.html?id=' +
        SelasarUI.escapeHtml(lead.id) +
        '" class="campus-banner-link">' +
        SelasarUI.escapeHtml(lead.judul) +
        '</a>' +
        (extraCount > 0
          ? '<a href="index.html?cat=cat-info" class="campus-banner-more">+' + extraCount + ' pengumuman</a>'
          : '') +
        '  <button type="button" class="campus-banner-close" id="btnDismissCampusBanner" aria-label="Tutup pengumuman">' +
        SelasarUI.icon('close', 14) +
        '  </button>' +
        '</div>';
      const closeBtn = strip.querySelector('#btnDismissCampusBanner');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          sessionStorage.setItem('selasar_banner_dismissed', '1');
          strip.classList.add('d-none');
        });
      }
    }

    function renderRightRail() {
      const trendingEl = document.getElementById('trendingSidebarList');
      const tagsEl = document.getElementById('popularTagsList');
      const statsEl = document.getElementById('campusQuickStats');
      const switcherEl = document.getElementById('quickRoleSwitcher');
      const threads = SelasarStore.getThreads();
      const comments = SelasarStore.getComments();
      const users = SelasarStore.getUsers();
      const currentUser = SelasarAuth.getCurrentUser();

      if (trendingEl) {
        const academicTop = threads
          .filter((t) => !t.pinned)
          .sort((a, b) => (b.upvote || 0) - (a.upvote || 0));
        const top = (academicTop.length >= 4 ? academicTop : threads.slice().sort((a, b) => (b.upvote || 0) - (a.upvote || 0))).slice(0, 4);
        trendingEl.innerHTML = top
          .map(
            (t) =>
              '<a href="thread.html?id=' +
              SelasarUI.escapeHtml(t.id) +
              '" class="trending-row">' +
              '  <span class="trending-votes tabular-num">' +
              (t.upvote || 0) +
              '</span>' +
              '  <span class="min-w-0">' +
              '    <span class="trending-title">' +
              SelasarUI.escapeHtml(t.judul) +
              '</span>' +
              '    <span class="trending-sub">' +
              SelasarUI.escapeHtml(t.kodeMatkul || 'DISKUSI') +
              ' · ' +
              SelasarStore.getCommentsByThread(t.id).length +
              ' balasan</span>' +
              '  </span>' +
              '</a>'
          )
          .join('');
      }

      if (tagsEl) {
        const counts = {};
        threads.forEach((t) => {
          (t.tag || []).forEach((tg) => {
            counts[tg] = (counts[tg] || 0) + 1;
          });
        });
        const sortedTags = Object.keys(counts)
          .sort((a, b) => counts[b] - counts[a])
          .slice(0, 10);
        tagsEl.innerHTML = sortedTags
          .map(
            (tg) =>
              '<a href="cari.html?tag=' +
              encodeURIComponent(tg) +
              '" class="tag-chip">#' +
              SelasarUI.escapeHtml(tg) +
              '</a>'
          )
          .join('');
      }

      if (statsEl) {
        const solvedCount = threads.filter((t) => t.bestAnswerId).length;
        statsEl.innerHTML =
          '<div class="mini-stat"><span class="mini-stat-val tabular-num">' +
          threads.length +
          '</span><span class="mini-stat-lbl">Thread</span></div>' +
          '<div class="mini-stat"><span class="mini-stat-val tabular-num">' +
          solvedCount +
          '</span><span class="mini-stat-lbl">Terjawab</span></div>' +
          '<div class="mini-stat"><span class="mini-stat-val tabular-num">' +
          comments.length +
          '</span><span class="mini-stat-lbl">Balasan</span></div>' +
          '<div class="mini-stat"><span class="mini-stat-val tabular-num">' +
          users.length +
          '</span><span class="mini-stat-lbl">Anggota</span></div>';
      }

      if (switcherEl) {
        switcherEl.innerHTML =
          '<div class="small text-muted mb-2">' +
          (currentUser
            ? 'Aktif sebagai <strong>' +
              SelasarUI.escapeHtml(currentUser.nama) +
              '</strong> (' +
              (currentUser.role === 'admin' ? 'Admin' : 'Mahasiswa') +
              ')'
            : 'Anda sedang melihat sebagai tamu. Pilih akun demo instan:') +
          '</div>' +
          '<div class="d-flex flex-wrap gap-2">' +
          '  <button type="button" class="btn-ghost btn-xs" data-demo-switch="u-1">Nadia (Mhs)</button>' +
          '  <button type="button" class="btn-ghost btn-xs" data-demo-switch="u-2">Raka (Mhs)</button>' +
          '  <button type="button" class="btn-brand btn-xs" data-demo-switch="u-admin">Admin Demo</button>' +
          '</div>';
        switcherEl.querySelectorAll('[data-demo-switch]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const uid = btn.getAttribute('data-demo-switch');
            SelasarAuth.quickLogin(uid);
            const u = SelasarStore.getUserById(uid);
            SelasarUI.toast('Beralih akun ke ' + u.nama + '.', 'success');
            SelasarUI.renderNavbar('home');
            renderAll();
          });
        });
      }
    }

    function renderFeed() {
      const currentUser = SelasarAuth.getCurrentUser();
      const headingEl = document.getElementById('feedHeading');
      const descEl = document.getElementById('feedSubheading');
      let list = SelasarStore.getThreads();

      if (state.cat !== 'all') {
        list = list.filter((t) => t.kategoriId === state.cat);
        const c = SelasarStore.getCategoryById(state.cat);
        if (headingEl && c) headingEl.textContent = c.nama;
        if (descEl && c) descEl.textContent = c.deskripsi;
      } else {
        if (headingEl) headingEl.textContent = 'Diskusi Akademik';
        if (descEl) descEl.textContent = 'Pilih topik, cari jawaban, atau mulai pertanyaan baru.';
      }

      if (state.sort === 'belum-terjawab') {
        list = list.filter((t) => !t.bestAnswerId && !t.locked);
        list.sort((a, b) => new Date(b.waktu) - new Date(a.waktu));
      } else if (state.sort === 'populer') {
        list.sort((a, b) => (b.upvote || 0) - (a.upvote || 0));
      } else {
        /* When viewing All + Terbaru, pinned campus notices already sit in the Concourse Strip above */
        if (state.cat === 'all') {
          list = list.filter((t) => !t.pinned);
        }
        list.sort((a, b) => new Date(b.waktu) - new Date(a.waktu));
      }

      /* Update sort tab visual state */
      document.querySelectorAll('[data-sort-tab]').forEach((tab) => {
        const active = tab.getAttribute('data-sort-tab') === state.sort;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      const totalPages = Math.max(1, Math.ceil(list.length / state.perPage));
      if (state.page > totalPages) state.page = totalPages;
      const start = (state.page - 1) * state.perPage;
      const pageItems = list.slice(start, start + state.perPage);

      if (!pageItems.length) {
        feedEl.innerHTML =
          '<div class="empty-inline-state m-3">' +
          '  <div class="empty-icon-wrap">' +
          SelasarUI.icon('search', 20) +
          '  </div>' +
          '  <div>' +
          '    <div class="fw-bold">Belum ada thread pada filter ini</div>' +
          '    <p class="text-muted small mb-2">Coba pilih kategori lain atau mulai diskusi baru untuk mata kuliah ini.</p>' +
          '    <a href="buat-thread.html" class="btn-accent btn-xs">Buat Thread Pertama</a>' +
          '  </div>' +
          '</div>';
      } else {
        feedEl.innerHTML = pageItems.map((t) => renderThreadRow(t, currentUser, { compact: true })).join('');
        bindRowActions(feedEl, renderAll);
      }

      /* Pagination */
      const pagEl = document.getElementById('homePagination');
      if (pagEl) {
        if (totalPages <= 1) {
          pagEl.innerHTML = '';
        } else {
          let html = '<ul class="selasar-pagination">';
          for (let p = 1; p <= totalPages; p++) {
            html +=
              '<li><button type="button" class="page-btn' +
              (p === state.page ? ' is-active' : '') +
              '" data-page-num="' +
              p +
              '">' +
              p +
              '</button></li>';
          }
          html += '</ul>';
          pagEl.innerHTML = html;
          pagEl.querySelectorAll('[data-page-num]').forEach((b) => {
            b.addEventListener('click', () => {
              state.page = Number(b.getAttribute('data-page-num'));
              renderFeed();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            });
          });
        }
      }
    }

    function renderAll() {
      renderDirectoryRail();
      renderPinnedStrip();
      renderFeed();
      renderRightRail();
    }

    document.querySelectorAll('[data-sort-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.sort = tab.getAttribute('data-sort-tab');
        state.page = 1;
        renderFeed();
      });
    });

    renderAll();
  }

  /* ========================== DETAIL THREAD (thread.html) ========================== */
  function initThreadDetailPage() {
    const mount = document.getElementById('threadDetailMount');
    if (!mount) return;
    const params = new URLSearchParams(window.location.search);
    const threadId = params.get('id') || (SelasarStore.getThreads()[0] && SelasarStore.getThreads()[0].id);

    if (threadId) {
      SelasarStore.incrementThreadView(threadId);
    }

    function render() {
      const thread = SelasarStore.getThreadById(threadId);
      if (!thread) {
        mount.innerHTML =
          '<div class="ledger-panel p-5 text-center">' +
          '  <h1 class="h4 fw-bold mb-2">Thread tidak ditemukan</h1>' +
          '  <p class="text-muted mb-3">Diskusi mungkin sudah dihapus atau tautan tidak valid.</p>' +
          '  <a href="index.html" class="btn-brand">Kembali ke Beranda</a>' +
          '</div>';
        return;
      }

      document.title = thread.judul + ' · Selasar';
      const author = SelasarStore.getUserById(thread.penulisId);
      const cat = SelasarStore.getCategoryById(thread.kategoriId);
      const currentUser = SelasarAuth.getCurrentUser();
      const isUpvoted = currentUser && Array.isArray(thread.upvotedBy) && thread.upvotedBy.includes(currentUser.id);
      const isBookmarked =
        currentUser && Array.isArray(currentUser.bookmarks) && currentUser.bookmarks.includes(thread.id);
      const canManage = currentUser && (currentUser.id === thread.penulisId || currentUser.role === 'admin');
      const bestComment = thread.bestAnswerId ? SelasarStore.getCommentById(thread.bestAnswerId) : null;

      mount.innerHTML =
        '<div class="detail-top-bar mb-3">' +
        '  <a href="index.html" class="btn-ghost btn-xs">' +
        SelasarUI.icon('arrowLeft', 14) +
        ' Kembali ke Beranda</a>' +
        '  <div class="dropdown ms-auto">' +
        '    <button type="button" class="action-chip" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Menu opsi diskusi">' +
        SelasarUI.icon('more', 15) +
        '      <span>Opsi</span>' +
        '    </button>' +
        '    <ul class="dropdown-menu dropdown-menu-end selasar-dropdown">' +
        (canManage
          ? '<li><a class="dropdown-item" href="buat-thread.html?edit=' +
            SelasarUI.escapeHtml(thread.id) +
            '">' +
            SelasarUI.icon('edit', 14) +
            ' Edit Diskusi</a></li>' +
            '<li><button type="button" class="dropdown-item text-danger" id="btnDetailDelete">' +
            SelasarUI.icon('trash', 14) +
            ' Hapus Diskusi</button></li>' +
            '<li><hr class="dropdown-divider"></li>'
          : '') +
        '      <li><button type="button" class="dropdown-item" id="btnDetailReport">' +
        SelasarUI.icon('flag', 14) +
        ' Laporkan Diskusi</button></li>' +
        '    </ul>' +
        '  </div>' +
        '</div>' +
        '<article class="ledger-panel thread-detail-card">' +
        '  <div class="thread-detail-layout">' +
        '    <div class="thread-detail-vote-rail">' +
        '      <button type="button" class="vote-btn vote-btn-lg' +
        (isUpvoted ? ' is-voted' : '') +
        '" id="btnDetailUpvote" aria-pressed="' +
        (isUpvoted ? 'true' : 'false') +
        '">' +
        SelasarUI.icon('chevronUp', 20) +
        '        <span class="vote-count tabular-num">' +
        (thread.upvote || 0) +
        '</span>' +
        '      </button>' +
        '      <button type="button" class="rail-icon-btn' +
        (isBookmarked ? ' is-saved' : '') +
        '" id="btnDetailBookmark" title="Simpan Thread" aria-label="Simpan Thread">' +
        SelasarUI.icon('bookmark', 17) +
        '      </button>' +
        '    </div>' +
        '    <div class="thread-detail-content">' +
        '      <div class="d-flex flex-wrap align-items-center gap-2 mb-2">' +
        (cat
          ? '<span class="course-code-pill' +
            (cat.isCampusInfo ? ' is-campus' : '') +
            '">' +
            SelasarUI.escapeHtml(thread.kodeMatkul || cat.kode) +
            '</span>'
          : '') +
        (bestComment
          ? '<a href="#comment-' +
            SelasarUI.escapeHtml(bestComment.id) +
            '" class="badge-solved">' +
            SelasarUI.icon('checkCircle', 12) +
            ' Terjawab · Lihat Best Answer</a>'
          : '') +
        (thread.locked
          ? '<span class="badge-locked">' + SelasarUI.icon('lock', 12) + ' Terkunci</span>'
          : '') +
        '      </div>' +
        '      <h1 class="thread-detail-title">' +
        SelasarUI.escapeHtml(thread.judul) +
        '</h1>' +
        '      <div class="thread-detail-byline">' +
        SelasarUI.renderAvatar(author, 'avatar-sm') +
        '        <div>' +
        '          <div class="d-flex flex-wrap align-items-center gap-2">' +
        '            <a href="profil.html?id=' +
        SelasarUI.escapeHtml(thread.penulisId) +
        '" class="fw-bold text-decoration-none author-link">' +
        SelasarUI.escapeHtml(author ? author.nama : 'Mahasiswa') +
        '</a>' +
        (author
          ? '<span class="small text-muted">' +
            SelasarUI.escapeHtml(author.jurusan) +
            ' · Angkatan ' +
            SelasarUI.escapeHtml(author.angkatan) +
            '</span>'
          : '') +
        '          </div>' +
        '          <div class="small text-muted">' +
        SelasarUI.formatFullDate(thread.waktu) +
        ' · <span class="tabular-num">' +
        (thread.views || 0) +
        ' kali dilihat</span></div>' +
        '        </div>' +
        '      </div>' +
        '      <div class="thread-prose">' +
        SelasarUI.formatRichText(thread.isi) +
        '      </div>' +
        (thread.lampiran && thread.lampiran.dataUrl
          ? '<figure class="thread-attachment">' +
            '  <img src="' +
            SelasarUI.escapeHtml(thread.lampiran.dataUrl) +
            '" alt="Pratinjau lampiran ' +
            SelasarUI.escapeHtml(thread.lampiran.name || 'gambar') +
            '">' +
            '  <figcaption class="small text-muted mt-1">Lampiran pratinjau lokal: ' +
            SelasarUI.escapeHtml(thread.lampiran.name || '') +
            '</figcaption>' +
            '</figure>'
          : '') +
        '      <div class="thread-detail-footer">' +
        '        <div class="d-flex flex-wrap gap-2">' +
        (thread.tag || [])
          .map(
            (tg) =>
              '<a href="cari.html?tag=' +
              encodeURIComponent(tg) +
              '" class="tag-chip">#' +
              SelasarUI.escapeHtml(tg) +
              '</a>'
          )
          .join('') +
        '        </div>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</article>' +
        '<section id="commentsSection" class="ledger-panel mt-4"></section>';

      /* Wire thread actions */
      const btnUpvote = mount.querySelector('#btnDetailUpvote');
      if (btnUpvote) {
        btnUpvote.addEventListener('click', () => {
          if (!currentUser) {
            SelasarUI.toast('Masuk terlebih dahulu untuk memberi upvote.', 'warning');
            return;
          }
          SelasarStore.toggleThreadUpvote(thread.id, currentUser.id);
          render();
        });
      }

      const btnBookmark = mount.querySelector('#btnDetailBookmark');
      if (btnBookmark) {
        btnBookmark.addEventListener('click', () => {
          if (!currentUser) {
            SelasarUI.toast('Masuk terlebih dahulu untuk menyimpan thread.', 'warning');
            return;
          }
          const res = SelasarStore.toggleBookmark(thread.id, currentUser.id);
          SelasarUI.toast(res && res.saved ? 'Thread disimpan.' : 'Dihapus dari tersimpan.', 'info');
          render();
        });
      }

      const btnReport = mount.querySelector('#btnDetailReport');
      if (btnReport) {
        btnReport.addEventListener('click', () => {
          SelasarUI.openReportModal('thread', thread.id, thread.id);
        });
      }

      const btnDelete = mount.querySelector('#btnDetailDelete');
      if (btnDelete) {
        btnDelete.addEventListener('click', () => {
          if (!window.confirm('Yakin ingin menghapus thread ini secara permanen?')) return;
          SelasarStore.deleteThread(thread.id);
          SelasarUI.toast('Thread berhasil dihapus.', 'info');
          window.location.href = 'index.html';
        });
      }

      /* Render comments tree */
      const commentsEl = mount.querySelector('#commentsSection');
      SelasarComment.renderCommentsSection(thread, commentsEl, render);

      /* Related threads placed quietly below comments */
      const relatedSec = document.getElementById('relatedThreadsSection');
      const relatedEl = document.getElementById('relatedThreadsList');
      if (relatedEl && relatedSec) {
        const related = SelasarStore.getThreads()
          .filter((t) => t.id !== thread.id && (t.kategoriId === thread.kategoriId || (t.tag || []).some((x) => (thread.tag || []).includes(x))))
          .slice(0, 4);
        if (related.length) {
          relatedSec.classList.remove('d-none');
          relatedEl.innerHTML = related
            .map(
              (t) =>
                '<a href="thread.html?id=' +
                SelasarUI.escapeHtml(t.id) +
                '" class="related-bottom-item">' +
                '  <span class="trending-votes tabular-num">' +
                (t.upvote || 0) +
                '</span>' +
                '  <span class="min-w-0">' +
                '    <span class="trending-title">' +
                SelasarUI.escapeHtml(t.judul) +
                '</span>' +
                '    <span class="trending-sub">' +
                (t.bestAnswerId ? 'Terjawab' : 'Diskusi aktif') +
                ' · ' +
                SelasarStore.getCommentsByThread(t.id).length +
                ' balasan</span>' +
                '  </span>' +
                '</a>'
            )
            .join('');
        } else {
          relatedSec.classList.add('d-none');
        }
      }
    }

    render();
  }

  /* ========================== BUAT / EDIT THREAD (buat-thread.html) ========================== */
  function initCreateThreadPage() {
    const form = document.getElementById('threadComposerForm');
    if (!form) return;

    const currentUser = SelasarAuth.getCurrentUser();
    const guardEl = document.getElementById('composerAuthGuard');
    if (!currentUser && guardEl) {
      guardEl.classList.remove('d-none');
      guardEl.innerHTML =
        '<div class="d-flex flex-wrap align-items-center justify-content-between gap-2">' +
        '  <span>Anda belum masuk. Masuk cepat sebagai Mahasiswa Demo untuk mempublikasikan thread.</span>' +
        '  <div class="d-flex gap-2">' +
        '    <button type="button" class="btn-accent btn-xs" id="btnComposerQuickLogin">Masuk Demo (Nadia)</button>' +
        '    <a href="login.html?next=buat-thread.html" class="btn-ghost btn-xs">Halaman Login</a>' +
        '  </div>' +
        '</div>';
      guardEl.querySelector('#btnComposerQuickLogin').addEventListener('click', () => {
        SelasarAuth.quickLogin('u-1');
        SelasarUI.toast('Masuk sebagai Nadia Kusuma.', 'success');
        window.location.reload();
      });
    }

    /* Populate categories */
    const catSelect = document.getElementById('threadCategory');
    const categories = SelasarStore.getCategories(true);
    catSelect.innerHTML = categories
      .map(
        (c) =>
          '<option value="' +
          SelasarUI.escapeHtml(c.id) +
          '">[' +
          SelasarUI.escapeHtml(c.kode) +
          '] ' +
          SelasarUI.escapeHtml(c.nama) +
          '</option>'
      )
      .join('');

    const titleInput = document.getElementById('threadTitle');
    const codeInput = document.getElementById('threadCourseCode');
    const tagsInput = document.getElementById('threadTags');
    const bodyInput = document.getElementById('threadBody');
    const previewEl = document.getElementById('composerPreview');
    const similarEl = document.getElementById('similarThreadsRadar');
    const fileInput = document.getElementById('threadAttachment');
    const filePreviewEl = document.getElementById('attachmentPreviewBox');
    let attachmentObj = null;

    /* Check edit mode */
    const editId = new URLSearchParams(window.location.search).get('edit');
    const existing = editId ? SelasarStore.getThreadById(editId) : null;
    if (existing) {
      document.getElementById('composerHeading').textContent = 'Edit Diskusi';
      document.getElementById('btnPublishThread').textContent = 'Simpan Perubahan';
      titleInput.value = existing.judul;
      codeInput.value = existing.kodeMatkul || '';
      catSelect.value = existing.kategoriId;
      tagsInput.value = (existing.tag || []).join(', ');
      bodyInput.value = existing.isi;
      if (existing.lampiran) {
        attachmentObj = existing.lampiran;
      }
    }

    function updatePreview() {
      const title = titleInput.value.trim() || 'Pratinjau Judul Diskusi Anda';
      const body = bodyInput.value.trim() || 'Isi diskusi akan tampil di sini secara real-time saat Anda mengetik...';
      const code = codeInput.value.trim().toUpperCase() || 'KODE';
      previewEl.innerHTML =
        '<div class="d-flex align-items-center gap-2 mb-2">' +
        '  <span class="course-code-pill">' +
        SelasarUI.escapeHtml(code) +
        '</span>' +
        '  <span class="small text-muted">Pratinjau langsung</span>' +
        '</div>' +
        '<h3 class="h5 fw-bold mb-3">' +
        SelasarUI.escapeHtml(title) +
        '</h3>' +
        '<div class="thread-prose">' +
        SelasarUI.formatRichText(body) +
        '</div>';
    }

    /* Feature: Saran thread serupa saat mengetik judul (client-side keyword matching) */
    function updateSimilarRadar() {
      const q = titleInput.value.trim().toLowerCase();
      const words = q.split(/\s+/).filter((w) => w.length >= 3);
      if (!words.length) {
        similarEl.innerHTML =
          '<p class="small text-muted mb-0">Ketik judul pertanyaan minimal 1 kata kunci untuk mengecek apakah topik serupa sudah pernah dijawab.</p>';
        return;
      }
      const matches = SelasarStore.getThreads()
        .filter((t) => (!existing || t.id !== existing.id))
        .map((t) => {
          const hay = (t.judul + ' ' + (t.tag || []).join(' ') + ' ' + (t.kodeMatkul || '')).toLowerCase();
          let score = 0;
          words.forEach((w) => {
            if (hay.includes(w)) score += 1;
          });
          return { thread: t, score: score };
        })
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 4);

      if (!matches.length) {
        similarEl.innerHTML =
          '<div class="small text-success fw-semibold">' +
          SelasarUI.icon('checkCircle', 14) +
          ' Topik terlihat baru—belum ada duplikat yang persis sama.</div>';
        return;
      }
      similarEl.innerHTML = matches
        .map(
          (m) =>
            '<a href="thread.html?id=' +
            SelasarUI.escapeHtml(m.thread.id) +
            '" class="radar-match-item" target="_blank" rel="noopener">' +
            '  <span class="fw-semibold d-block">' +
            SelasarUI.escapeHtml(m.thread.judul) +
            '</span>' +
            '  <span class="small text-muted">' +
            (m.thread.bestAnswerId ? 'Terjawab' : 'Belum terjawab') +
            ' · ' +
            SelasarStore.getCommentsByThread(m.thread.id).length +
            ' balasan</span>' +
            '</a>'
        )
        .join('');
    }

    titleInput.addEventListener('input', () => {
      updatePreview();
      updateSimilarRadar();
    });
    codeInput.addEventListener('input', updatePreview);
    bodyInput.addEventListener('input', updatePreview);

    if (fileInput) {
      fileInput.addEventListener('change', () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) {
          attachmentObj = null;
          filePreviewEl.innerHTML = '';
          return;
        }
        if (!file.type.startsWith('image/')) {
          SelasarUI.toast('Pratinjau lampiran hanya mendukung gambar (PNG/JPG/WebP).', 'warning');
          fileInput.value = '';
          return;
        }
        if (file.size > 1200000) {
          SelasarUI.toast('Ukuran gambar maksimal 1,2 MB untuk penyimpanan lokal.', 'warning');
          fileInput.value = '';
          return;
        }
        const reader = new FileReader();
        reader.onload = function (ev) {
          attachmentObj = { name: file.name, dataUrl: ev.target.result };
          filePreviewEl.innerHTML =
            '<div class="attachment-thumb-preview">' +
            '  <img src="' +
            ev.target.result +
            '" alt="Pratinjau lampiran">' +
            '  <div class="small text-muted mt-1">Pratinjau lokal (tidak diunggah ke server): ' +
            SelasarUI.escapeHtml(file.name) +
            '</div>' +
            '</div>';
        };
        reader.readAsDataURL(file);
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = SelasarAuth.getCurrentUser();
      if (!user) {
        SelasarUI.toast('Silakan masuk terlebih dahulu sebelum mempublikasikan thread.', 'warning');
        return;
      }
      const judul = titleInput.value.trim();
      const isi = bodyInput.value.trim();
      if (judul.length < 10) {
        SelasarUI.toast('Judul thread minimal 10 karakter agar jelas.', 'warning');
        return;
      }
      if (isi.length < 20) {
        SelasarUI.toast('Isi thread minimal 20 karakter.', 'warning');
        return;
      }
      const tags = tagsInput.value
        .split(',')
        .map((s) => s.trim().toLowerCase().replace(/^#/, '').replace(/\s+/g, '-'))
        .filter(Boolean)
        .slice(0, 5);

      if (existing) {
        SelasarStore.updateThread(existing.id, {
          judul: judul,
          kodeMatkul: codeInput.value.trim().toUpperCase(),
          kategoriId: catSelect.value,
          tag: tags,
          isi: isi,
          lampiran: attachmentObj
        });
        SelasarUI.toast('Perubahan thread disimpan.', 'success');
        window.location.href = 'thread.html?id=' + encodeURIComponent(existing.id);
      } else {
        const created = SelasarStore.createThread({
          judul: judul,
          kodeMatkul: codeInput.value.trim().toUpperCase(),
          kategoriId: catSelect.value,
          tag: tags,
          isi: isi,
          penulisId: user.id,
          lampiran: attachmentObj
        });
        SelasarUI.toast('Thread baru berhasil dipublikasikan!', 'success');
        window.location.href = 'thread.html?id=' + encodeURIComponent(created.id);
      }
    });

    updatePreview();
    updateSimilarRadar();
  }

  /* ========================== PROFIL (profil.html) ========================== */
  function initProfilePage() {
    const mount = document.getElementById('profilePageMount');
    if (!mount) return;

    const params = new URLSearchParams(window.location.search);
    const currentUser = SelasarAuth.getCurrentUser();
    const targetId = params.get('id') || (currentUser ? currentUser.id : 'u-1');
    let activeTab = 'threads';

    function render() {
      const activeSession = SelasarAuth.getCurrentUser();
      const user = SelasarStore.getUserById(targetId) || activeSession || SelasarStore.getUsers()[0];
      if (!user) return;
      const isOwn = activeSession && activeSession.id === user.id;

      const userThreads = SelasarStore.getThreads().filter((t) => t.penulisId === user.id);
      const userComments = SelasarStore.getComments().filter((c) => c.penulisId === user.id);
      const savedThreads = SelasarStore.getThreads().filter((t) => (user.bookmarks || []).includes(t.id));
      const bestAnswersCount = SelasarStore.getThreads().filter((t) => {
        if (!t.bestAnswerId) return false;
        const c = SelasarStore.getCommentById(t.bestAnswerId);
        return c && c.penulisId === user.id;
      }).length;

      let tabBodyHtml = '';
      if (activeTab === 'threads') {
        tabBodyHtml = userThreads.length
          ? userThreads.map((t) => renderThreadRow(t, activeSession)).join('')
          : '<div class="p-4 text-center text-muted small">Belum ada thread yang dibuat.</div>';
      } else if (activeTab === 'comments') {
        tabBodyHtml = userComments.length
          ? userComments
              .map((c) => {
                const th = SelasarStore.getThreadById(c.threadId);
                return (
                  '<div class="profile-comment-row">' +
                  '  <div class="d-flex justify-content-between align-items-center gap-2 mb-1">' +
                  '    <a href="thread.html?id=' +
                  SelasarUI.escapeHtml(c.threadId) +
                  '#comment-' +
                  SelasarUI.escapeHtml(c.id) +
                  '" class="fw-bold text-decoration-none author-link">' +
                  SelasarUI.escapeHtml(th ? th.judul : 'Diskusi') +
                  '</a>' +
                  '    <span class="small text-muted">' +
                  SelasarUI.formatTimeAgo(c.waktu) +
                  '</span>' +
                  '  </div>' +
                  '  <p class="small mb-0 text-muted">' +
                  SelasarUI.escapeHtml(SelasarUI.truncate(c.isi, 180)) +
                  '</p>' +
                  '</div>'
                );
              })
              .join('')
          : '<div class="p-4 text-center text-muted small">Belum ada komentar.</div>';
      } else {
        tabBodyHtml = savedThreads.length
          ? savedThreads.map((t) => renderThreadRow(t, activeSession)).join('')
          : '<div class="p-4 text-center text-muted small">Belum ada thread yang disimpan (bookmark).</div>';
      }

      mount.innerHTML =
        '<div class="profile-hero-card ledger-panel">' +
        '  <div class="profile-hero-banner"></div>' +
        '  <div class="profile-hero-body">' +
        '    <div class="profile-identity">' +
        SelasarUI.renderAvatar(user, 'avatar-xl') +
        '      <div class="min-w-0">' +
        '        <div class="d-flex flex-wrap align-items-center gap-2">' +
        '          <h1 class="h3 fw-bold mb-0">' +
        SelasarUI.escapeHtml(user.nama) +
        '</h1>' +
        (user.role === 'admin'
          ? '<span class="badge-pink-soft">Admin Moderasi</span>'
          : '<span class="badge-navy-soft">' + SelasarUI.escapeHtml(user.fakultas || 'Mahasiswa') + '</span>') +
        '        </div>' +
        '        <div class="text-muted mt-1">' +
        SelasarUI.escapeHtml(user.jurusan) +
        ' · Angkatan ' +
        SelasarUI.escapeHtml(user.angkatan) +
        '</div>' +
        '        <p class="profile-bio mt-2 mb-0">' +
        SelasarUI.escapeHtml(user.bio || 'Belum ada bio singkat.') +
        '</p>' +
        '      </div>' +
        '    </div>' +
        '    <div class="profile-hero-actions">' +
        (isOwn
          ? '<button type="button" class="btn-brand" id="btnToggleEditProfile">' +
            SelasarUI.icon('edit', 15) +
            ' Edit Profil</button>'
          : '') +
        '    </div>' +
        '  </div>' +
        '  <div class="profile-metrics-strip">' +
        '    <div class="profile-metric"><span class="tabular-num fw-bold">' +
        userThreads.length +
        '</span><span class="small text-muted">Thread</span></div>' +
        '    <div class="profile-metric"><span class="tabular-num fw-bold">' +
        userComments.length +
        '</span><span class="small text-muted">Komentar</span></div>' +
        '    <div class="profile-metric"><span class="tabular-num fw-bold">' +
        bestAnswersCount +
        '</span><span class="small text-muted">Best Answer</span></div>' +
        '    <div class="profile-metric"><span class="tabular-num fw-bold">' +
        savedThreads.length +
        '</span><span class="small text-muted">Tersimpan</span></div>' +
        '  </div>' +
        '</div>' +
        (isOwn
          ? '<section class="ledger-panel p-4 mt-4 d-none" id="editProfilePanel">' +
            '  <h2 class="h5 fw-bold mb-3">Perbarui Profil Mahasiswa</h2>' +
            '  <form id="editProfileForm" class="row g-3">' +
            '    <div class="col-md-5">' +
            '      <label class="form-label fw-semibold" for="editNama">Nama Lengkap</label>' +
            '      <input type="text" class="form-control" id="editNama" required value="' +
            SelasarUI.escapeHtml(user.nama) +
            '">' +
            '    </div>' +
            '    <div class="col-md-3">' +
            '      <label class="form-label fw-semibold" for="editFakultas">Departemen</label>' +
            '      <select class="form-select" id="editFakultas">' +
            ['DTIK', 'DTE', 'DTME', 'DTMK', 'PENS']
              .map(
                (dep) =>
                  '<option value="' + dep + '"' + (user.fakultas === dep ? ' selected' : '') + '>' + dep + '</option>'
              )
              .join('') +
            '      </select>' +
            '    </div>' +
            '    <div class="col-md-2">' +
            '      <label class="form-label fw-semibold" for="editJurusan">Program Studi</label>' +
            '      <input type="text" class="form-control" id="editJurusan" required value="' +
            SelasarUI.escapeHtml(user.jurusan) +
            '">' +
            '    </div>' +
            '    <div class="col-md-2">' +
            '      <label class="form-label fw-semibold" for="editAngkatan">Angkatan</label>' +
            '      <input type="text" class="form-control" id="editAngkatan" required value="' +
            SelasarUI.escapeHtml(user.angkatan) +
            '">' +
            '    </div>' +
            '    <div class="col-12">' +
            '      <label class="form-label fw-semibold" for="editBio">Bio Singkat</label>' +
            '      <textarea class="form-control" id="editBio" rows="2">' +
            SelasarUI.escapeHtml(user.bio || '') +
            '</textarea>' +
            '    </div>' +
            '    <div class="col-md-6">' +
            '      <label class="form-label fw-semibold" for="editAvatarFile">Foto Profil (Pratinjau Lokal)</label>' +
            '      <input type="file" class="form-control" id="editAvatarFile" accept="image/*">' +
            '    </div>' +
            '    <div class="col-12 d-flex justify-content-end gap-2">' +
            '      <button type="button" class="btn-ghost" id="btnCancelEditProfile">Batal</button>' +
            '      <button type="submit" class="btn-accent">Simpan Profil</button>' +
            '    </div>' +
            '  </form>' +
            '</section>'
          : '') +
        '<div class="row g-4 mt-1">' +
        '  <div class="col-lg-8">' +
        '    <div class="ledger-panel">' +
        '      <div class="ledger-toolbar">' +
        '        <div class="sort-tabs" role="tablist">' +
        '          <button type="button" class="sort-tab' +
        (activeTab === 'threads' ? ' is-active' : '') +
        '" data-profile-tab="threads">Thread (' +
        userThreads.length +
        ')</button>' +
        '          <button type="button" class="sort-tab' +
        (activeTab === 'comments' ? ' is-active' : '') +
        '" data-profile-tab="comments">Komentar (' +
        userComments.length +
        ')</button>' +
        '          <button type="button" class="sort-tab' +
        (activeTab === 'saved' ? ' is-active' : '') +
        '" data-profile-tab="saved">Tersimpan (' +
        savedThreads.length +
        ')</button>' +
        '        </div>' +
        '      </div>' +
        '      <div id="profileTabContent">' +
        tabBodyHtml +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '  <div class="col-lg-4 d-grid gap-3 align-content-start">' +
        '    <div class="ledger-panel p-4">' +
        '      <h2 class="h6 fw-bold mb-2">Ganti Peran Demo</h2>' +
        '      <p class="small text-muted mb-3">Coba alur mahasiswa atau moderator admin secara instan.</p>' +
        '      <div class="d-flex flex-wrap gap-2">' +
        '        <button type="button" class="btn-ghost btn-xs" data-profile-demo="u-1">Nadia (DTIK)</button>' +
        '        <button type="button" class="btn-ghost btn-xs" data-profile-demo="u-2">Raka (DTE)</button>' +
        '        <button type="button" class="btn-brand btn-xs" data-profile-demo="u-admin">Admin PENS</button>' +
        '      </div>' +
        '    </div>' +
        '    <div class="ledger-panel p-4">' +
        '      <h2 class="h6 fw-bold mb-2">Manajemen Data Prototipe</h2>' +
        '      <p class="small text-muted mb-3">Karena Selasar adalah web statis, seluruh perubahan disimpan di <code>localStorage</code> browser ini. Anda bisa mengekspor, mengimpor, atau mereset data ke kondisi awal.</p>' +
        '      <div class="d-grid gap-2">' +
        '        <button type="button" class="btn-ghost justify-content-center" id="btnExportJson">' +
        SelasarUI.icon('download', 15) +
        ' Ekspor Data (JSON)</button>' +
        '        <label class="btn-ghost justify-content-center mb-0" style="cursor:pointer;">' +
        SelasarUI.icon('upload', 15) +
        ' Impor Data (JSON)<input type="file" id="inputImportJson" accept="application/json" class="d-none"></label>' +
        '        <button type="button" class="btn-danger-soft justify-content-center" id="btnResetPrototype">' +
        SelasarUI.icon('refresh', 15) +
        ' Reset Data ke Awal</button>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</div>';

      /* Tabs */
      mount.querySelectorAll('[data-profile-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTab = btn.getAttribute('data-profile-tab');
          render();
        });
      });

      const tabBody = mount.querySelector('#profileTabContent');
      if (tabBody) bindRowActions(tabBody, render);

      /* Edit profile */
      const toggleEdit = mount.querySelector('#btnToggleEditProfile');
      const editPanel = mount.querySelector('#editProfilePanel');
      if (toggleEdit && editPanel) {
        toggleEdit.addEventListener('click', () => editPanel.classList.toggle('d-none'));
        mount.querySelector('#btnCancelEditProfile').addEventListener('click', () => editPanel.classList.add('d-none'));

        let pendingAvatar = user.avatar || '';
        const avatarInput = mount.querySelector('#editAvatarFile');
        avatarInput.addEventListener('change', () => {
          const f = avatarInput.files && avatarInput.files[0];
          if (!f || !f.type.startsWith('image/')) return;
          const r = new FileReader();
          r.onload = (ev) => {
            pendingAvatar = ev.target.result;
          };
          r.readAsDataURL(f);
        });

        mount.querySelector('#editProfileForm').addEventListener('submit', (e) => {
          e.preventDefault();
          SelasarStore.updateUser(user.id, {
            nama: mount.querySelector('#editNama').value.trim(),
            fakultas: mount.querySelector('#editFakultas').value,
            jurusan: mount.querySelector('#editJurusan').value.trim(),
            angkatan: mount.querySelector('#editAngkatan').value.trim(),
            bio: mount.querySelector('#editBio').value.trim(),
            avatar: pendingAvatar
          });
          SelasarUI.toast('Profil berhasil diperbarui.', 'success');
          SelasarUI.renderNavbar('profile');
          render();
        });
      }

      mount.querySelectorAll('[data-profile-demo]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const uid = btn.getAttribute('data-profile-demo');
          SelasarAuth.quickLogin(uid);
          const u = SelasarStore.getUserById(uid);
          SelasarUI.toast('Beralih akun ke ' + u.nama + '.', 'success');
          window.location.href = 'profil.html';
        });
      });

      /* Export / Import / Reset */
      mount.querySelector('#btnExportJson').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(SelasarStore.exportAll(), null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'selasar-backup-' + new Date().toISOString().slice(0, 10) + '.json';
        a.click();
        URL.revokeObjectURL(url);
        SelasarUI.toast('Backup JSON diunduh.', 'success');
      });

      mount.querySelector('#inputImportJson').addEventListener('change', (ev) => {
        const f = ev.target.files && ev.target.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            SelasarStore.importAll(parsed);
            SelasarUI.toast('Data JSON berhasil diimpor!', 'success');
            render();
          } catch (err) {
            SelasarUI.toast(err.message || 'Gagal membaca file JSON.', 'danger');
          }
        };
        reader.readAsText(f);
      });

      mount.querySelector('#btnResetPrototype').addEventListener('click', async () => {
        if (!window.confirm('Reset seluruh thread, komentar, dan profil kembali ke data awal prototipe?')) return;
        await SelasarStore.init(true);
        SelasarUI.toast('Data berhasil dikembalikan ke kondisi awal.', 'info');
        window.location.href = 'index.html';
      });
    }

    render();
  }

  global.SelasarThread = {
    renderThreadRow,
    bindRowActions,
    initHomePage,
    initThreadDetailPage,
    initCreateThreadPage,
    initProfilePage
  };
})(window);
