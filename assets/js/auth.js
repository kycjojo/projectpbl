/* ==========================================================================
   Selasar — Simulated Authentication & Demo Account Switcher
   ========================================================================== */
(function (global) {
  'use strict';

  function getCurrentUser() {
    const id = SelasarStore.getSessionUserId();
    if (!id) return null;
    return SelasarStore.getUserById(id);
  }

  function login(email, password) {
    const user = SelasarStore.getUserByEmail(email);
    if (!user) {
      return { ok: false, error: 'Email belum terdaftar di Selasar.' };
    }
    if (String(password || '') !== String(user.password || '')) {
      return { ok: false, error: 'Kata sandi tidak cocok. Coba akun demo di sebelah kanan.' };
    }
    SelasarStore.setSessionUserId(user.id);
    return { ok: true, user: user };
  }

  function quickLogin(userId) {
    const user = SelasarStore.getUserById(userId);
    if (!user) return false;
    SelasarStore.setSessionUserId(user.id);
    return true;
  }

  function register(payload) {
    const email = String(payload.email || '').trim().toLowerCase();
    if (!payload.nama || payload.nama.trim().length < 3) {
      return { ok: false, error: 'Nama lengkap minimal 3 karakter.' };
    }
    if (!email || !email.includes('@')) {
      return { ok: false, error: 'Masukkan alamat email yang valid.' };
    }
    if (SelasarStore.getUserByEmail(email)) {
      return { ok: false, error: 'Email tersebut sudah terdaftar. Silakan masuk.' };
    }
    if (!payload.password || payload.password.length < 6) {
      return { ok: false, error: 'Kata sandi minimal 6 karakter.' };
    }
    const user = SelasarStore.createUser(payload);
    SelasarStore.setSessionUserId(user.id);
    return { ok: true, user: user };
  }

  function logout() {
    SelasarStore.setSessionUserId(null);
  }

  function ensureAdminAccess(containerEl) {
    const user = getCurrentUser();
    if (user && user.role === 'admin') return true;
    if (containerEl) {
      containerEl.innerHTML =
        '<div class="ledger-panel p-4 p-md-5 text-center my-4">' +
        '  <div class="empty-icon-wrap mx-auto mb-3">' +
        SelasarUI.icon('shield', 24) +
        '  </div>' +
        '  <h2 class="h4 fw-bold mb-2">Akses Khusus Admin Moderasi</h2>' +
        '  <p class="text-muted mx-auto mb-4" style="max-width: 46ch;">Halaman ini digunakan oleh pengelola forum untuk memoderasi thread, laporan, dan kategori. Karena ini prototipe statis, Anda dapat langsung masuk sebagai Admin Demo.</p>' +
        '  <div class="d-flex flex-wrap justify-content-center gap-2">' +
        '    <button type="button" class="btn-accent" id="btnQuickAdminEnter">Masuk sebagai Admin Demo</button>' +
        '    <a href="../index.html" class="btn-ghost">Kembali ke Beranda</a>' +
        '  </div>' +
        '</div>';
      const btn = containerEl.querySelector('#btnQuickAdminEnter');
      if (btn) {
        btn.addEventListener('click', () => {
          quickLogin('u-admin');
          SelasarUI.toast('Masuk sebagai Bagas Wirawan (Admin Demo).', 'success');
          window.location.reload();
        });
      }
    }
    return false;
  }

  function initLoginPage() {
    const form = document.getElementById('loginForm');
    if (!form) return;
    const errBox = document.getElementById('loginError');
    const demoWrap = document.getElementById('demoAccountsList');

    if (demoWrap) {
      const users = SelasarStore.getUsers();
      demoWrap.innerHTML = users
        .filter((u) => ['u-1', 'u-2', 'u-admin'].includes(u.id))
        .map(
          (u) =>
            '<button type="button" class="demo-account-btn" data-quick-login="' +
            SelasarUI.escapeHtml(u.id) +
            '">' +
            SelasarUI.renderAvatar(u, 'avatar-sm') +
            '  <span class="text-start flex-grow-1 min-w-0">' +
            '    <span class="d-block fw-bold text-truncate">' +
            SelasarUI.escapeHtml(u.nama) +
            '</span>' +
            '    <span class="d-block small text-muted text-truncate">' +
            SelasarUI.escapeHtml(u.email) +
            '</span>' +
            '  </span>' +
            '  <span class="' +
            (u.role === 'admin' ? 'badge-pink-soft' : 'badge-navy-soft') +
            '">' +
            (u.role === 'admin' ? 'Admin' : 'Mahasiswa') +
            '</span>' +
            '</button>'
        )
        .join('');

      demoWrap.querySelectorAll('[data-quick-login]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-quick-login');
          quickLogin(id);
          const u = SelasarStore.getUserById(id);
          SelasarUI.toast('Masuk sebagai ' + u.nama, 'success');
          const next = new URLSearchParams(window.location.search).get('next');
          if (next) {
            window.location.href = next;
          } else {
            window.location.href = u.role === 'admin' ? 'admin/dashboard.html' : 'index.html';
          }
        });
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errBox.classList.add('d-none');
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;
      const res = login(email, password);
      if (!res.ok) {
        errBox.textContent = res.error;
        errBox.classList.remove('d-none');
        return;
      }
      SelasarUI.toast('Selamat datang kembali, ' + res.user.nama + '!', 'success');
      const next = new URLSearchParams(window.location.search).get('next');
      if (next) {
        window.location.href = next;
      } else {
        window.location.href = res.user.role === 'admin' ? 'admin/dashboard.html' : 'index.html';
      }
    });
  }

  function initRegisterPage() {
    const form = document.getElementById('registerForm');
    if (!form) return;
    const errBox = document.getElementById('registerError');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errBox.classList.add('d-none');
      const res = register({
        nama: document.getElementById('regNama').value,
        email: document.getElementById('regEmail').value,
        password: document.getElementById('regPassword').value,
        jurusan: document.getElementById('regJurusan').value,
        fakultas: document.getElementById('regFakultas').value,
        angkatan: document.getElementById('regAngkatan').value,
        bio: document.getElementById('regBio').value
      });
      if (!res.ok) {
        errBox.textContent = res.error;
        errBox.classList.remove('d-none');
        return;
      }
      SelasarUI.toast('Akun berhasil dibuat! Anda sudah masuk ke Selasar.', 'success');
      window.location.href = 'index.html';
    });
  }

  global.SelasarAuth = {
    getCurrentUser,
    login,
    quickLogin,
    register,
    logout,
    ensureAdminAccess,
    initLoginPage,
    initRegisterPage
  };
})(window);
