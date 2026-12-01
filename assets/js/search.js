/* ==========================================================================
   Selasar — Search, Filtering, Tag Lookup & Sorting (cari.html)
   ========================================================================== */
(function (global) {
  'use strict';

  function initSearchPage() {
    const form = document.getElementById('searchFilterForm');
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const inputQ = document.getElementById('searchKeyword');
    const selectCat = document.getElementById('searchCategory');
    const inputTag = document.getElementById('searchTag');
    const selectStatus = document.getElementById('searchStatus');
    const selectSort = document.getElementById('searchSort');
    const resultsEl = document.getElementById('searchResultsList');
    const summaryEl = document.getElementById('searchSummaryCount');
    const quickTagsEl = document.getElementById('searchQuickTags');

    /* Populate categories */
    const categories = SelasarStore.getCategories(true);
    selectCat.innerHTML =
      '<option value="all">Semua Departemen &amp; Kategori PENS</option>' +
      categories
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

    /* Hydrate from URL params */
    inputQ.value = params.get('q') || '';
    selectCat.value = params.get('cat') || 'all';
    inputTag.value = params.get('tag') || '';
    selectStatus.value = params.get('status') || 'all';
    selectSort.value = params.get('sort') || 'terbaru';

    function renderQuickTags() {
      if (!quickTagsEl) return;
      const freq = {};
      SelasarStore.getThreads().forEach((t) => {
        (t.tag || []).forEach((tg) => {
          freq[tg] = (freq[tg] || 0) + 1;
        });
      });
      const tags = Object.keys(freq)
        .sort((a, b) => freq[b] - freq[a])
        .slice(0, 12);
      quickTagsEl.innerHTML = tags
        .map(
          (tg) =>
            '<button type="button" class="tag-chip' +
            (inputTag.value.trim().toLowerCase() === tg ? ' is-active' : '') +
            '" data-pick-tag="' +
            SelasarUI.escapeHtml(tg) +
            '">#' +
            SelasarUI.escapeHtml(tg) +
            '</button>'
        )
        .join('');
      quickTagsEl.querySelectorAll('[data-pick-tag]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = btn.getAttribute('data-pick-tag');
          inputTag.value = inputTag.value.trim().toLowerCase() === picked ? '' : picked;
          runSearch();
        });
      });
    }

    function runSearch() {
      const q = inputQ.value.trim().toLowerCase();
      const cat = selectCat.value;
      const tag = inputTag.value.trim().toLowerCase().replace(/^#/, '');
      const status = selectStatus.value;
      const sort = selectSort.value;
      const currentUser = SelasarAuth.getCurrentUser();

      let list = SelasarStore.getThreads().filter((t) => {
        if (cat !== 'all' && t.kategoriId !== cat) return false;
        if (status === 'terjawab' && !t.bestAnswerId) return false;
        if (status === 'belum-terjawab' && (t.bestAnswerId || t.locked)) return false;
        if (tag && !(t.tag || []).some((x) => x.toLowerCase().includes(tag))) return false;
        if (q) {
          const hay = (t.judul + ' ' + t.isi + ' ' + (t.kodeMatkul || '') + ' ' + (t.tag || []).join(' ')).toLowerCase();
          return hay.includes(q);
        }
        return true;
      });

      if (sort === 'populer') {
        list.sort((a, b) => (b.upvote || 0) - (a.upvote || 0));
      } else if (sort === 'belum-terjawab') {
        list.sort((a, b) => Number(Boolean(a.bestAnswerId)) - Number(Boolean(b.bestAnswerId)) || new Date(b.waktu) - new Date(a.waktu));
      } else {
        list.sort((a, b) => new Date(b.waktu) - new Date(a.waktu));
      }

      summaryEl.textContent = list.length + ' diskusi ditemukan';
      renderQuickTags();

      if (!list.length) {
        resultsEl.innerHTML =
          '<div class="empty-inline-state m-4">' +
          '  <div class="empty-icon-wrap">' +
          SelasarUI.icon('search', 20) +
          '  </div>' +
          '  <div>' +
          '    <div class="fw-bold">Tidak ada diskusi yang cocok</div>' +
          '    <p class="text-muted small mb-2">Coba kurangi filter atau tanyakan langsung ke komunitas mahasiswa.</p>' +
          '    <div class="d-flex flex-wrap gap-2">' +
          '      <button type="button" class="btn-ghost btn-xs" id="btnResetSearchFilters">Reset Filter</button>' +
          '      <a href="buat-thread.html" class="btn-accent btn-xs">Buat Thread Baru</a>' +
          '    </div>' +
          '  </div>' +
          '</div>';
        const resetBtn = resultsEl.querySelector('#btnResetSearchFilters');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            inputQ.value = '';
            selectCat.value = 'all';
            inputTag.value = '';
            selectStatus.value = 'all';
            selectSort.value = 'terbaru';
            runSearch();
          });
        }
        return;
      }

      resultsEl.innerHTML = list.map((t) => SelasarThread.renderThreadRow(t, currentUser)).join('');
      SelasarThread.bindRowActions(resultsEl, runSearch);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      runSearch();
    });
    [selectCat, selectStatus, selectSort].forEach((el) => el.addEventListener('change', runSearch));
    inputQ.addEventListener('input', runSearch);
    inputTag.addEventListener('input', runSearch);

    const btnClear = document.getElementById('btnClearSearch');
    if (btnClear) {
      btnClear.addEventListener('click', () => {
        inputQ.value = '';
        selectCat.value = 'all';
        inputTag.value = '';
        selectStatus.value = 'all';
        selectSort.value = 'terbaru';
        runSearch();
      });
    }

    runSearch();
  }

  global.SelasarSearch = {
    initSearchPage
  };
})(window);
