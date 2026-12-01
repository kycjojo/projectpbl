/* ==========================================================================
   Selasar — Nested Comment Tree (Up to 3 Levels) & Best Answer Controls
   ========================================================================== */
(function (global) {
  'use strict';

  function buildTree(comments) {
    const byParent = new Map();
    comments.forEach((c) => {
      const key = c.parentId || 'root';
      if (!byParent.has(key)) byParent.set(key, []);
      byParent.get(key).push(c);
    });
    byParent.forEach((arr) => {
      arr.sort((a, b) => new Date(a.waktu) - new Date(b.waktu));
    });
    return byParent;
  }

  function renderNode(comment, byParent, depth, ctx) {
    const author = SelasarStore.getUserById(comment.penulisId);
    const currentUser = ctx.currentUser;
    const isBest = ctx.thread.bestAnswerId === comment.id;
    const isUpvoted = currentUser && Array.isArray(comment.upvotedBy) && comment.upvotedBy.includes(currentUser.id);
    const canMarkBest =
      currentUser &&
      (currentUser.id === ctx.thread.penulisId || currentUser.role === 'admin') &&
      depth === 1;
    const canDelete = currentUser && (currentUser.id === comment.penulisId || currentUser.role === 'admin');
    const canReply = !ctx.thread.locked && depth < 3;

    const children = byParent.get(comment.id) || [];
    const childrenHtml = children.length
      ? '<div class="comment-children depth-' +
        (depth + 1) +
        '">' +
        children.map((ch) => renderNode(ch, byParent, depth + 1, ctx)).join('') +
        '</div>'
      : '';

    return (
      '<article class="comment-item' +
      (isBest ? ' is-best-answer' : '') +
      '" id="comment-' +
      SelasarUI.escapeHtml(comment.id) +
      '">' +
      '  <div class="comment-card-surface">' +
      '    <div class="comment-head">' +
      '      <div class="comment-author-meta">' +
      SelasarUI.renderAvatar(author, 'avatar-sm') +
      '        <div>' +
      '          <div class="d-flex flex-wrap align-items-center gap-2">' +
      '            <a href="profil.html?id=' +
      SelasarUI.escapeHtml(comment.penulisId) +
      '" class="comment-author-name">' +
      SelasarUI.escapeHtml(author ? author.nama : 'Mahasiswa') +
      '</a>' +
      (author && author.role === 'admin'
        ? '<span class="badge-navy-solid">Admin</span>'
        : author
          ? '<span class="comment-dept">' +
            SelasarUI.escapeHtml(author.jurusan) +
            ' \'' +
            SelasarUI.escapeHtml(String(author.angkatan || '').slice(-2)) +
            '</span>'
          : '') +
      (isBest
        ? '<span class="badge-solved">' + SelasarUI.icon('checkCircle', 13) + ' Best Answer</span>'
        : '') +
      '          </div>' +
      '          <time class="comment-time" datetime="' +
      SelasarUI.escapeHtml(comment.waktu) +
      '">' +
      SelasarUI.formatTimeAgo(comment.waktu) +
      '</time>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '    <div class="comment-body">' +
      SelasarUI.formatRichText(comment.isi) +
      '    </div>' +
      '    <div class="comment-actions">' +
      '      <button type="button" class="action-chip' +
      (isUpvoted ? ' is-voted' : '') +
      '" data-comment-upvote="' +
      SelasarUI.escapeHtml(comment.id) +
      '" aria-pressed="' +
      (isUpvoted ? 'true' : 'false') +
      '">' +
      SelasarUI.icon('chevronUp', 14) +
      '        <span class="tabular-num">' +
      (comment.upvote || 0) +
      '</span>' +
      '      </button>' +
      (canReply
        ? '<button type="button" class="action-chip" data-comment-reply="' +
          SelasarUI.escapeHtml(comment.id) +
          '">' +
          SelasarUI.icon('reply', 14) +
          ' Balas</button>'
        : '') +
      (canMarkBest
        ? '<button type="button" class="action-chip' +
          (isBest ? ' is-best-btn' : '') +
          '" data-comment-best="' +
          SelasarUI.escapeHtml(comment.id) +
          '">' +
          SelasarUI.icon('checkCircle', 14) +
          (isBest ? ' Batalkan Best Answer' : ' Tandai Best Answer') +
          '</button>'
        : '') +
      '      <button type="button" class="action-chip" data-comment-report="' +
      SelasarUI.escapeHtml(comment.id) +
      '">' +
      SelasarUI.icon('flag', 13) +
      ' Lapor</button>' +
      (canDelete
        ? '<button type="button" class="action-chip text-danger ms-auto" data-comment-delete="' +
          SelasarUI.escapeHtml(comment.id) +
          '">' +
          SelasarUI.icon('trash', 13) +
          ' Hapus</button>'
        : '') +
      '    </div>' +
      '    <div class="inline-reply-slot" id="reply-slot-' +
      SelasarUI.escapeHtml(comment.id) +
      '"></div>' +
      '  </div>' +
      childrenHtml +
      '</article>'
    );
  }

  function renderCommentsSection(thread, containerEl, onUpdate) {
    if (!containerEl) return;
    const all = SelasarStore.getCommentsByThread(thread.id);
    const currentUser = SelasarAuth.getCurrentUser();
    const byParent = buildTree(all);
    const roots = byParent.get('root') || [];

    /* Put Best Answer first among root comments for fast scanning */
    const orderedRoots = roots.slice().sort((a, b) => {
      if (thread.bestAnswerId === a.id) return -1;
      if (thread.bestAnswerId === b.id) return 1;
      return new Date(a.waktu) - new Date(b.waktu);
    });

    const listHtml = orderedRoots.length
      ? orderedRoots.map((c) => renderNode(c, byParent, 1, { thread: thread, currentUser: currentUser })).join('')
      : '<div class="empty-inline-state">' +
        '  <div class="empty-icon-wrap">' +
        SelasarUI.icon('message', 20) +
        '  </div>' +
        '  <div>' +
        '    <div class="fw-bold">Belum ada jawaban untuk diskusi ini</div>' +
        '    <p class="text-muted small mb-0">Jadilah mahasiswa pertama yang membagikan penjelasan atau referensi.</p>' +
        '  </div>' +
        '</div>';

    const formHtml = thread.locked
      ? '<div class="locked-notice">' +
        SelasarUI.icon('lock', 16) +
        '  <span>Thread ini telah dikunci oleh moderator. Komentar baru dinonaktifkan.</span>' +
        '</div>'
      : currentUser
        ? '<form id="mainCommentForm" class="comment-composer">' +
          '  <label for="mainCommentInput" class="form-label fw-bold mb-2">Tulis Jawaban atau Komentar</label>' +
          '  <textarea id="mainCommentInput" class="form-control mb-2" rows="4" required placeholder="Bagikan jawaban yang jelas. Gunakan **teks** untuk tebal atau `kode` untuk sintaks..."></textarea>' +
          '  <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">' +
          '    <span class="small text-muted">Menjawab sebagai <strong>' +
          SelasarUI.escapeHtml(currentUser.nama) +
          '</strong></span>' +
          '    <button type="submit" class="btn-accent">Kirim Komentar</button>' +
          '  </div>' +
          '</form>'
        : '<div class="login-prompt-bar">' +
          '  <div>' +
          '    <div class="fw-bold">Ingin ikut berdiskusi?</div>' +
          '    <div class="small text-muted">Masuk dengan akun mahasiswa demo untuk berkomentar, membalas, atau memberi upvote.</div>' +
          '  </div>' +
          '  <a href="login.html?next=' +
          encodeURIComponent('thread.html?id=' + thread.id) +
          '" class="btn-accent">Masuk untuk Berkomentar</a>' +
          '</div>';

    containerEl.innerHTML =
      '<div class="comments-section-head">' +
      '  <h2 class="h5 fw-bold mb-0">' +
      SelasarUI.icon('message', 18) +
      '    <span>Diskusi & Jawaban</span>' +
      '    <span class="count-pill tabular-num">' +
      all.length +
      '</span>' +
      '  </h2>' +
      '  <span class="small text-muted">Balasan mendukung hingga 3 level</span>' +
      '</div>' +
      '<div class="comments-list">' +
      listHtml +
      '</div>' +
      '<div class="comments-composer-wrap">' +
      formHtml +
      '</div>';

    /* Main comment submit */
    const mainForm = containerEl.querySelector('#mainCommentForm');
    if (mainForm) {
      mainForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = containerEl.querySelector('#mainCommentInput');
        const body = input.value.trim();
        if (body.length < 3) {
          SelasarUI.toast('Komentar minimal 3 karakter.', 'warning');
          return;
        }
        SelasarStore.createComment({
          threadId: thread.id,
          parentId: null,
          penulisId: currentUser.id,
          isi: body
        });
        SelasarUI.toast('Komentar Anda berhasil ditambahkan.', 'success');
        onUpdate();
      });
    }

    /* Upvote comment */
    containerEl.querySelectorAll('[data-comment-upvote]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!currentUser) {
          SelasarUI.toast('Masuk terlebih dahulu untuk memberi upvote.', 'warning');
          return;
        }
        const cid = btn.getAttribute('data-comment-upvote');
        SelasarStore.toggleCommentUpvote(cid, currentUser.id);
        onUpdate();
      });
    });

    /* Mark Best Answer */
    containerEl.querySelectorAll('[data-comment-best]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.getAttribute('data-comment-best');
        const nextBest = thread.bestAnswerId === cid ? null : cid;
        SelasarStore.updateThread(thread.id, { bestAnswerId: nextBest });
        SelasarUI.toast(
          nextBest ? 'Komentar ditandai sebagai Best Answer!' : 'Status Best Answer dibatalkan.',
          'success'
        );
        onUpdate();
      });
    });

    /* Delete comment */
    containerEl.querySelectorAll('[data-comment-delete]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.getAttribute('data-comment-delete');
        if (!window.confirm('Hapus komentar ini beserta balasannya?')) return;
        SelasarStore.deleteComment(cid);
        SelasarUI.toast('Komentar dihapus.', 'info');
        onUpdate();
      });
    });

    /* Report comment */
    containerEl.querySelectorAll('[data-comment-report]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.getAttribute('data-comment-report');
        SelasarUI.openReportModal('comment', cid, thread.id);
      });
    });

    /* Inline reply */
    containerEl.querySelectorAll('[data-comment-reply]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!currentUser) {
          SelasarUI.toast('Masuk terlebih dahulu untuk membalas komentar.', 'warning');
          return;
        }
        const parentId = btn.getAttribute('data-comment-reply');
        const slot = containerEl.querySelector('#reply-slot-' + parentId);
        if (!slot) return;
        if (slot.innerHTML.trim() !== '') {
          slot.innerHTML = '';
          return;
        }
        containerEl.querySelectorAll('.inline-reply-slot').forEach((s) => (s.innerHTML = ''));
        slot.innerHTML =
          '<form class="inline-reply-form">' +
          '  <textarea class="form-control mb-2" rows="2" required placeholder="Tulis balasan singkat..."></textarea>' +
          '  <div class="d-flex justify-content-end gap-2">' +
          '    <button type="button" class="btn-ghost btn-xs" data-cancel-reply>Batal</button>' +
          '    <button type="submit" class="btn-brand btn-xs">Kirim Balasan</button>' +
          '  </div>' +
          '</form>';
        const ta = slot.querySelector('textarea');
        ta.focus();
        slot.querySelector('[data-cancel-reply]').addEventListener('click', () => {
          slot.innerHTML = '';
        });
        slot.querySelector('form').addEventListener('submit', (ev) => {
          ev.preventDefault();
          const val = ta.value.trim();
          if (val.length < 2) return;
          SelasarStore.createComment({
            threadId: thread.id,
            parentId: parentId,
            penulisId: currentUser.id,
            isi: val
          });
          SelasarUI.toast('Balasan terkirim.', 'success');
          onUpdate();
        });
      });
    });
  }

  global.SelasarComment = {
    renderCommentsSection
  };
})(window);
