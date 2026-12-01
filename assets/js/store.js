/* ==========================================================================
   Selasar PENS — Data Store (JSON Seed + localStorage Persistence)
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEYS = {
    initialized: 'selasar_v2_pens_initialized',
    users: 'selasar_v2_pens_users',
    categories: 'selasar_v2_pens_categories',
    threads: 'selasar_v2_pens_threads',
    comments: 'selasar_v2_pens_comments',
    reports: 'selasar_v2_pens_reports',
    session: 'selasar_v2_pens_session',
    theme: 'selasar_v1_theme'
  };

  /* Embedded fallback seed mirrors data/*.json so the prototype works even on file:// */
  const FALLBACK_SEED = {
    users: [
      {
        id: 'u-1',
        nama: 'Nadia Kusuma',
        email: 'nadia.kusuma@it.student.pens.ac.id',
        password: 'demo123',
        role: 'user',
        jurusan: 'D4 Teknik Informatika',
        fakultas: 'DTIK',
        angkatan: '2023',
        bio: 'Asisten lab Struktur Data & Basis Data Gedung D4 PENS. Senang berdiskusi soal algoritma, SQL, dan pengembangan web.',
        avatar: '',
        bookmarks: ['t-2', 't-5']
      },
      {
        id: 'u-2',
        nama: 'Raka Pratama',
        email: 'raka.pratama@elka.student.pens.ac.id',
        password: 'demo123',
        role: 'user',
        jurusan: 'D4 Teknik Elektronika',
        fakultas: 'DTE',
        angkatan: '2022',
        bio: 'Aktif di komunitas robotika PENS (riset embedded STM32 & kendali PID) serta asisten praktikum mikrokontroler.',
        avatar: '',
        bookmarks: ['t-1', 't-3']
      },
      {
        id: 'u-3',
        nama: 'Alya Putri Rahma',
        email: 'alya.rahma@sdt.student.pens.ac.id',
        password: 'demo123',
        role: 'user',
        jurusan: 'D4 Sains Data Terapan',
        fakultas: 'DTIK',
        angkatan: '2024',
        bio: 'Mahasiswa DTIK PENS peminat pengolahan data, machine learning terapan, dan visualisasi interaktif.',
        avatar: '',
        bookmarks: ['t-4']
      },
      {
        id: 'u-4',
        nama: 'Dimas Nugroho',
        email: 'dimas.nugroho@gt.student.pens.ac.id',
        password: 'demo123',
        role: 'user',
        jurusan: 'D4 Teknologi Game',
        fakultas: 'DTMK',
        angkatan: '2023',
        bio: 'Fokus di UI/UX game, desain web interaktif, dan produksi aset kreatif di Gedung Pascasarjana & SAW PENS.',
        avatar: '',
        bookmarks: ['t-6']
      },
      {
        id: 'u-5',
        nama: 'Fajar Mahendra',
        email: 'fajar.mahendra@me.student.pens.ac.id',
        password: 'demo123',
        role: 'user',
        jurusan: 'D4 Teknik Mekatronika',
        fakultas: 'DTME',
        angkatan: '2022',
        bio: 'Sedang menyusun Proyek Akhir otomasi berbasis ROS2 & PLC. Aktif berbagi catatan praktikum kendali.',
        avatar: '',
        bookmarks: ['t-5']
      },
      {
        id: 'u-admin',
        nama: 'Bagas Wirawan',
        email: 'admin@pens.ac.id',
        password: 'admin123',
        role: 'admin',
        jurusan: 'Pengelola Forum Kemahasiswaan PENS',
        fakultas: 'PENS',
        angkatan: '2021',
        bio: 'Moderator resmi Selasar PENS. Menjaga ruang diskusi mahasiswa lintas departemen tetap tertib dan informatif.',
        avatar: '',
        bookmarks: ['t-1']
      }
    ],
    categories: [
      {
        id: 'cat-info',
        kode: 'INFO',
        nama: 'Event & Info PENS',
        deskripsi: 'Pengumuman resmi Online MIS, ETHOL, jadwal FRS, UKT, beasiswa, KM PENS, KRI, dan kegiatan kampus.',
        ikon: 'megaphone',
        aktif: true,
        isCampusInfo: true
      },
      {
        id: 'cat-dtik',
        kode: 'DTIK',
        nama: 'Teknik Informatika & Komputer',
        deskripsi: 'D3/D4 Teknik Informatika, PJJ TI, D4 Teknik Komputer, dan D4 Sains Data Terapan (SDT).',
        ikon: 'code',
        aktif: true
      },
      {
        id: 'cat-dte',
        kode: 'DTE',
        nama: 'Teknik Elektro',
        deskripsi: 'D3/D4 Teknik Elektronika, Teknik Telekomunikasi, Elektro Industri, Teknologi Rekayasa Internet (TRI), dan K3.',
        ikon: 'chart',
        aktif: true
      },
      {
        id: 'cat-dtme',
        kode: 'DTME',
        nama: 'Teknik Mekanika & Energi',
        deskripsi: 'D4 Teknik Mekatronika, D4 Sistem Pembangkit Energi (SPE), dan D4 Teknologi Rekayasa Perancangan Manufaktur.',
        ikon: 'sliders',
        aktif: true
      },
      {
        id: 'cat-dtmk',
        kode: 'DTMK',
        nama: 'Teknologi Multimedia Kreatif',
        deskripsi: 'D3 Teknologi Multimedia & Broadcasting (MMB), D4 Teknologi Game, Teknologi Rekayasa Multimedia, dan Bisnis Digital.',
        ikon: 'layers',
        aktif: true
      },
      {
        id: 'cat-pakp',
        kode: 'PA-KP',
        nama: 'KP, Proyek Akhir & Karier',
        deskripsi: 'Kerja Praktik (KP), konversi Magang MBKM, bimbingan & sidang Proyek Akhir (PA) D3/D4, serta info karier PENS.',
        ikon: 'award',
        aktif: true
      }
    ],
    threads: [
      {
        id: 't-1',
        kodeMatkul: 'MIS-2026',
        judul: 'Jadwal Perwalian & Pengisian FRS Online MIS PENS + Sinkronisasi Kelas ETHOL',
        isi: 'Halo rekan-rekan mahasiswa PENS (Kampus Sukolilo, Lamongan, & Sumenep),\n\nBerikut ringkasan agenda akademik penting menjelang semester genap agar tidak terlewat:\n\n1. **Konsultasi Dosen Wali & Validasi FRS:** 2 – 5 Desember 2026 melalui portal **Online MIS PENS**.\n2. **Sinkronisasi Mata Kuliah di ETHOL:** Otomatis berjalan H+1 setelah FRS disetujui dosen wali.\n3. **Batas Unggah Berkas Beasiswa KIP-K / Prestasi:** 14 Desember 2026 pukul 23.59 WIB di menu Kemahasiswaan.\n\nPastikan status pembayaran UKT sudah terverifikasi sebelum jadwal perwalian. Jika kelas praktikum di ETHOL belum muncul, silakan tulis departemen dan kelas Anda di kolom komentar.',
        kategoriId: 'cat-info',
        tag: ['frs', 'online-mis', 'ethol', 'beasiswa'],
        penulisId: 'u-admin',
        waktu: '2026-11-29T08:15:00+07:00',
        upvote: 64,
        upvotedBy: ['u-1', 'u-2', 'u-3', 'u-4'],
        pinned: true,
        locked: false,
        bestAnswerId: null,
        views: 418
      },
      {
        id: 't-2',
        kodeMatkul: 'TI-204',
        judul: 'Cara membedakan kapan pakai BFS vs Dijkstra di Praktikum Algoritma & Struktur Data Lab C-204?',
        isi: 'Teman-teman DTIK, saya lagi mengerjakan modul praktikum **Algoritma Graf** tentang pencarian rute terpendek antar gedung di kampus PENS (Gedung D3, D4, SAW, dan Pascasarjana).\n\nDi soal bagian A semua bobot jalannya seragam (1 satuan langkah), sedangkan di bagian B setiap koridor punya bobot jarak dalam meter (`50m`, `120m`, `300m`). Apakah bagian A wajib pakai BFS dan bagian B pakai Dijkstra, atau Dijkstra bisa dipakai di keduanya?\n\nMohon penjelasannya terutama dari sisi kompleksitas waktu supaya laporan resmi praktikum tidak keliru.',
        kategoriId: 'cat-dtik',
        tag: ['algoritma', 'graf', 'praktikum', 'dtik'],
        penulisId: 'u-3',
        waktu: '2026-11-29T09:40:00+07:00',
        upvote: 38,
        upvotedBy: ['u-1', 'u-2', 'u-admin'],
        pinned: false,
        locked: false,
        bestAnswerId: 'c-1',
        views: 215
      },
      {
        id: 't-3',
        kodeMatkul: 'SDT-301',
        judul: 'Normalisasi 3NF vs BCNF pada skema ERD Sistem Peminjaman Ruang Lab Gedung D4 PENS',
        isi: 'Di praktikum **Basis Data Lanjut** DTIK, kelompok kami membuat tabel `Jadwal_Lab(kode_lab, hari, jam, nrp_ketua, nama_kalab)`.\n\nDosen sempat memberi catatan bahwa relasi kami sudah memenuhi **3NF** tetapi belum **BCNF** karena satu kepala lab hanya menangani satu ruang lab tertentu. Ada yang punya contoh dekomposisi tabelnya supaya tidak kehilangan dependensi fungsional?',
        kategoriId: 'cat-dtik',
        tag: ['basis-data', 'sql', 'erd', 'normalisasi'],
        penulisId: 'u-1',
        waktu: '2026-11-28T19:20:00+07:00',
        upvote: 27,
        upvotedBy: ['u-2', 'u-4'],
        pinned: false,
        locked: false,
        bestAnswerId: 'c-4',
        views: 184
      },
      {
        id: 't-4',
        kodeMatkul: 'ELKA-210',
        judul: 'Tuning PID & filter komplementer sensor IMU MPU6050 untuk robot beroda persiapan KRI PENS',
        isi: 'Halo rekan-rekan DTE! Di bengkel robotika Gedung D4 kami sedang uji coba robot beroda berbasis **STM32F4** dan sensor `MPU6050`.\n\nSaat robot berbelok cepat 90 derajat di lapangan bertekstur licin, pembacaan yaw dari gyroscope masih sedikit drift sekitar 3–4 derajat. Lebih efektif pakai **Complementary Filter** atau langsung naik ke **Madgwick / Kalman Filter** supaya loop kendali tetap stabil di `200Hz`?',
        kategoriId: 'cat-dte',
        tag: ['kri-pens', 'stm32', 'pid', 'robotika'],
        penulisId: 'u-2',
        waktu: '2026-11-28T15:10:00+07:00',
        upvote: 19,
        upvotedBy: ['u-5'],
        pinned: false,
        locked: false,
        bestAnswerId: null,
        views: 132
      },
      {
        id: 't-5',
        kodeMatkul: 'PA-490',
        judul: 'Alur pengajuan Kerja Praktik (KP) & penyetaraan SKS Magang Mandiri MBKM di Online MIS PENS',
        isi: 'Buat kakak tingkat D3/D4 PENS yang sudah menyelesaikan **Kerja Praktik (KP)** atau **Magang Mandiri** di luar MSIB, bagaimana alur penyetaraan logbook ke mata kuliah semester 6/7?\n\nApakah surat permohonan KP dari **BAAK / Online MIS** harus terbit dulu sebelum tanda tangan kontrak perusahaan, dan kapan batas unggah matriks konversi ke Kaprodi? Terima kasih sebelumnya!',
        kategoriId: 'cat-pakp',
        tag: ['kp', 'mbkm', 'magang', 'online-mis'],
        penulisId: 'u-5',
        waktu: '2026-11-27T21:05:00+07:00',
        upvote: 45,
        upvotedBy: ['u-1', 'u-2', 'u-3', 'u-4'],
        pinned: false,
        locked: false,
        bestAnswerId: 'c-6',
        views: 309
      },
      {
        id: 't-6',
        kodeMatkul: 'GT-208',
        judul: 'Checklist kontras warna WCAG AA untuk proyek Workshop Desain Web D4 Teknologi Game & TRM',
        isi: 'Minggu depan kelas **Workshop Desain Web** di DTMK ada demo prototipe antarmuka. Dosen menekankan semua teks body minimal rasio kontras `4.5:1` dan komponen UI `3:1`, termasuk pada mode gelap.\n\nApakah ada yang sudah merangkum alur cepat mengecek kontras di Figma atau Chrome DevTools supaya warna aksen stabilo (kuning/biru/pink) tetap playful tapi lolos aksesibilitas?',
        kategoriId: 'cat-dtmk',
        tag: ['desain-web', 'ui-ux', 'wcag', 'dtmk'],
        penulisId: 'u-4',
        waktu: '2026-11-27T13:30:00+07:00',
        upvote: 31,
        upvotedBy: ['u-1', 'u-2'],
        pinned: false,
        locked: false,
        bestAnswerId: null,
        views: 198
      },
      {
        id: 't-7',
        kodeMatkul: 'MEKA-312',
        judul: 'Tips komunikasi serial STM32 ke ROS2 Humble tanpa packet drop di praktikum Mekatronika',
        isi: 'Di lab Mekatronika DTME, kami mengirim data encoder 4 motor dari **STM32** ke **ROS2 Humble** lewat `UART 115200bps` dengan format frame biner.\n\nSetiap kali kecepatan update dinaikkan ke `100Hz`, node Python di Ubuntu mulai mengalami packet drop. Lebih disarankan pakai **micro-ROS** atau ganti parser serial ke C++ (`rclcpp`) dengan checksum CRC-8?',
        kategoriId: 'cat-dtme',
        tag: ['mekatronika', 'ros2', 'stm32', 'dtme'],
        penulisId: 'u-5',
        waktu: '2026-11-26T16:45:00+07:00',
        upvote: 14,
        upvotedBy: ['u-2'],
        pinned: false,
        locked: false,
        bestAnswerId: null,
        views: 96
      },
      {
        id: 't-8',
        kodeMatkul: 'INFO-REG',
        judul: 'Tata Tertib Forum Diskusi Mahasiswa PENS (Selasar PENS) & Etika Bertanya Praktikum',
        isi: 'Thread ini dikunci sebagai rujukan tetap bagi seluruh mahasiswa Politeknik Elektronika Negeri Surabaya.\n\n1. Gunakan **judul yang spesifik** dengan mencantumkan nama mata kuliah, lab, atau kode modul praktikum.\n2. Jelaskan **langkah yang sudah dicoba** sebelum meminta bantuan debugging atau penyelesaian soal.\n3. Tandai jawaban paling membantu sebagai **Best Answer** agar arsip mudah dipakai adik tingkat.\n4. Dilarang membagikan bocoran soal ETS/EAS aktif, jasa joki tugas/PA, atau promosi spam.',
        kategoriId: 'cat-info',
        tag: ['panduan', 'aturan-pens'],
        penulisId: 'u-admin',
        waktu: '2026-11-20T09:00:00+07:00',
        upvote: 52,
        upvotedBy: ['u-1', 'u-2', 'u-3', 'u-4', 'u-5'],
        pinned: true,
        locked: true,
        bestAnswerId: null,
        views: 540
      }
    ],
    comments: [
      {
        id: 'c-1',
        threadId: 't-2',
        parentId: null,
        penulisId: 'u-1',
        isi: 'Secara teori, Dijkstra memang tetap menghasilkan jawaban benar untuk graf berbobot seragam non-negatif, **tetapi di bagian A jauh lebih tepat memakai BFS**.\n\nAlasannya di kompleksitas waktu: BFS berjalan di `O(V + E)` karena cukup memakai antrean biasa (`queue`), sedangkan Dijkstra dengan binary heap berjalan di `O((V + E) log V)`. Di laporan praktikum Lab C-204, tunjukkan perbandingan keduanya—bagian A pakai BFS karena unweighted, bagian B baru naik ke Dijkstra karena bobot jaraknya bervariasi dan non-negatif.',
        waktu: '2026-11-29T10:05:00+07:00',
        upvote: 24,
        upvotedBy: ['u-2', 'u-3', 'u-admin']
      },
      {
        id: 'c-2',
        threadId: 't-2',
        parentId: 'c-1',
        penulisId: 'u-3',
        isi: 'Penjelasannya super jelas! Berarti kalau ada satu jalur yang bobotnya bernilai negatif (misal penalti di soal bonus), Dijkstra sudah tidak valid dan harus pakai Bellman-Ford ya?',
        waktu: '2026-11-29T10:18:00+07:00',
        upvote: 9,
        upvotedBy: ['u-1']
      },
      {
        id: 'c-3',
        threadId: 't-2',
        parentId: 'c-2',
        penulisId: 'u-1',
        isi: 'Betul sekali! Begitu ada bobot negatif, sifat greedy Dijkstra tidak lagi menjamin jarak minimum. Pakai **Bellman-Ford** di `O(V * E)` sekaligus bisa mendeteksi negative cycle.',
        waktu: '2026-11-29T10:25:00+07:00',
        upvote: 11,
        upvotedBy: ['u-2', 'u-3']
      },
      {
        id: 'c-4',
        threadId: 't-3',
        parentId: null,
        penulisId: 'u-3',
        isi: 'Karena `nama_kalab -> kode_lab` bukan superkey di relasi awal, pelanggaran BCNF terjadi di situ. Cara paling bersih adalah memecahnya menjadi dua tabel:\n\n1. `Kalab_Ruang(id_kalab, kode_lab)` dengan primary key `id_kalab`.\n2. `Jadwal_Lab(id_kalab, hari, jam, nrp_ketua)` sehingga setiap determinan menjadi superkey.\n\nSertakan juga catatan di laporan bahwa dekomposisi BCNF pada kasus tertentu bisa mengorbankan dependency preservation.',
        waktu: '2026-11-28T20:10:00+07:00',
        upvote: 16,
        upvotedBy: ['u-1', 'u-admin']
      },
      {
        id: 'c-5',
        threadId: 't-3',
        parentId: 'c-4',
        penulisId: 'u-1',
        isi: 'Mantap, baru ngeh bagian `id_kalab` jadi determinan utama! Terima kasih sudah bantu pecah skemanya.',
        waktu: '2026-11-28T20:42:00+07:00',
        upvote: 5,
        upvotedBy: ['u-3']
      },
      {
        id: 'c-6',
        threadId: 't-5',
        parentId: null,
        penulisId: 'u-2',
        isi: 'Dari pengalaman KP & Magang di D4 PENS, **pengajuan surat pengantar KP di Online MIS wajib dilakukan sebelum mulai magang** agar tercatat di koordinator KP prodi.\n\nSiapkan 3 berkas: LoA / surat penerimaan instansi, deskripsi pekerjaan mingguan, dan daftar mata kuliah konversi (maksimal 20 SKS untuk skema MBKM). Nanti Kaprodi dan dosen pembimbing KP menandatangani berita acara penyetaraan sebelum masa input FRS ditutup.',
        waktu: '2026-11-28T07:50:00+07:00',
        upvote: 29,
        upvotedBy: ['u-5', 'u-3', 'u-1']
      },
      {
        id: 'c-7',
        threadId: 't-1',
        parentId: null,
        penulisId: 'u-3',
        isi: 'Izin bertanya Min, untuk mahasiswa yang sedang menunggu verifikasi keringanan UKT apakah pengisian FRS di Online MIS otomatis diperpanjang atau perlu lapor ke BAAK dulu?',
        waktu: '2026-11-29T08:45:00+07:00',
        upvote: 12,
        upvotedBy: ['u-4', 'u-5']
      },
      {
        id: 'c-8',
        threadId: 't-1',
        parentId: 'c-7',
        penulisId: 'u-admin',
        isi: 'Untuk pengajuan keringanan UKT yang masih diproses, silakan lampirkan bukti pengajuan ke bagian kemahasiswaan/BAAK Gedung D4 sebelum **5 Desember** agar akses FRS sementara dibuka ya.',
        waktu: '2026-11-29T09:10:00+07:00',
        upvote: 18,
        upvotedBy: ['u-3', 'u-1']
      },
      {
        id: 'c-9',
        threadId: 't-6',
        parentId: null,
        penulisId: 'u-1',
        isi: 'Di Chrome DevTools tinggal Inspect elemen teksnya lalu klik kotak warna di panel Styles—Chrome langsung menampilkan rasio kontras dan garis batas AA & AAA. Untuk aksen pink di atas putih, usahakan gelapnya minimal `#D62868` supaya rasio tembus `5:1`.',
        waktu: '2026-11-27T15:02:00+07:00',
        upvote: 14,
        upvotedBy: ['u-4', 'u-2']
      }
    ],
    reports: [
      {
        id: 'r-1',
        targetType: 'comment',
        targetId: 'c-7',
        threadId: 't-1',
        pelaporId: 'u-4',
        alasan: 'Pertanyaan serupa sudah tercantum di pengumuman Online MIS PENS (contoh laporan untuk simulasi moderasi).',
        status: 'pending',
        waktu: '2026-11-29T10:30:00+07:00',
        tindakan: ''
      },
      {
        id: 'r-2',
        targetType: 'thread',
        targetId: 't-4',
        threadId: 't-4',
        pelaporId: 'u-5',
        alasan: 'Perlu dicek apakah diskusi robotika KRI ini lebih cocok di DTE atau dipindah ke DTME (Mekatronika).',
        status: 'pending',
        waktu: '2026-11-28T18:05:00+07:00',
        tindakan: ''
      },
      {
        id: 'r-3',
        targetType: 'comment',
        targetId: 'c-5',
        threadId: 't-3',
        pelaporId: 'u-3',
        alasan: 'Salah klik tombol lapor, komentar sudah sesuai topik praktikum.',
        status: 'selesai',
        waktu: '2026-11-28T21:15:00+07:00',
        tindakan: 'Diabaikan — komentar valid'
      }
    ]
  };

  function getBasePath() {
    const path = window.location.pathname.replace(/\\/g, '/');
    return path.includes('/admin/') ? '../' : '';
  }

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function generateId(prefix) {
    return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }

  async function fetchSeedFile(filename, fallbackData) {
    try {
      const res = await fetch(getBasePath() + 'data/' + filename, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } catch (err) {
      return JSON.parse(JSON.stringify(fallbackData));
    }
  }

  async function init(forceReset) {
    /* Clean up legacy v1 keys so stale non-PENS cache never lingers */
    ['selasar_v1_initialized', 'selasar_v1_users', 'selasar_v1_categories', 'selasar_v1_threads', 'selasar_v1_comments', 'selasar_v1_reports', 'selasar_v1_session'].forEach((k) => {
      localStorage.removeItem(k);
    });

    const existingCats = readJSON(STORAGE_KEYS.categories, []);
    const hasLegacyCats = existingCats.some((c) => ['cat-ti', 'cat-feb', 'cat-fsrd', 'cat-fh'].includes(c.id));

    if (!forceReset && !hasLegacyCats && localStorage.getItem(STORAGE_KEYS.initialized) === 'true') {
      return;
    }
    const [users, categories, threads, comments, reports] = await Promise.all([
      fetchSeedFile('users.json', FALLBACK_SEED.users),
      fetchSeedFile('categories.json', FALLBACK_SEED.categories),
      fetchSeedFile('threads.json', FALLBACK_SEED.threads),
      fetchSeedFile('comments.json', FALLBACK_SEED.comments),
      fetchSeedFile('reports.json', FALLBACK_SEED.reports)
    ]);

    writeJSON(STORAGE_KEYS.users, users);
    writeJSON(STORAGE_KEYS.categories, categories);
    writeJSON(STORAGE_KEYS.threads, threads);
    writeJSON(STORAGE_KEYS.comments, comments);
    writeJSON(STORAGE_KEYS.reports, reports);
    localStorage.setItem(STORAGE_KEYS.initialized, 'true');

    if (forceReset) {
      localStorage.removeItem(STORAGE_KEYS.session);
    }
  }

  /* Users */
  function getUsers() {
    return readJSON(STORAGE_KEYS.users, []);
  }
  function saveUsers(users) {
    writeJSON(STORAGE_KEYS.users, users);
  }
  function getUserById(id) {
    return getUsers().find((u) => u.id === id) || null;
  }
  function getUserByEmail(email) {
    const target = String(email || '').trim().toLowerCase();
    return getUsers().find((u) => u.email.toLowerCase() === target) || null;
  }
  function createUser(payload) {
    const users = getUsers();
    const user = {
      id: generateId('u'),
      nama: String(payload.nama || '').trim(),
      email: String(payload.email || '').trim().toLowerCase(),
      password: String(payload.password || 'demo123'),
      role: payload.role === 'admin' ? 'admin' : 'user',
      jurusan: String(payload.jurusan || 'D4 Teknik Informatika').trim(),
      fakultas: String(payload.fakultas || 'DTIK').trim(),
      angkatan: String(payload.angkatan || '2024').trim(),
      bio: String(payload.bio || '').trim(),
      avatar: String(payload.avatar || ''),
      bookmarks: []
    };
    users.push(user);
    saveUsers(users);
    return user;
  }
  function updateUser(id, patch) {
    const users = getUsers();
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) return null;
    users[idx] = Object.assign({}, users[idx], patch);
    saveUsers(users);
    return users[idx];
  }

  /* Categories */
  function getCategories(onlyActive) {
    const list = readJSON(STORAGE_KEYS.categories, []);
    return onlyActive ? list.filter((c) => c.aktif !== false) : list;
  }
  function saveCategories(list) {
    writeJSON(STORAGE_KEYS.categories, list);
  }
  function getCategoryById(id) {
    return getCategories(false).find((c) => c.id === id) || null;
  }
  function createCategory(payload) {
    const list = getCategories(false);
    const cat = {
      id: generateId('cat'),
      kode: String(payload.kode || 'PENS').trim().toUpperCase().slice(0, 10),
      nama: String(payload.nama || '').trim(),
      deskripsi: String(payload.deskripsi || '').trim(),
      ikon: String(payload.ikon || 'book'),
      aktif: payload.aktif !== false,
      isCampusInfo: Boolean(payload.isCampusInfo)
    };
    list.push(cat);
    saveCategories(list);
    return cat;
  }
  function updateCategory(id, patch) {
    const list = getCategories(false);
    const idx = list.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    list[idx] = Object.assign({}, list[idx], patch);
    saveCategories(list);
    return list[idx];
  }
  function deleteCategory(id) {
    const list = getCategories(false).filter((c) => c.id !== id);
    saveCategories(list);
  }

  /* Threads */
  function getThreads() {
    return readJSON(STORAGE_KEYS.threads, []);
  }
  function saveThreads(list) {
    writeJSON(STORAGE_KEYS.threads, list);
  }
  function getThreadById(id) {
    return getThreads().find((t) => t.id === id) || null;
  }
  function createThread(payload) {
    const list = getThreads();
    const thread = {
      id: generateId('t'),
      kodeMatkul: String(payload.kodeMatkul || '').trim().toUpperCase().slice(0, 14),
      judul: String(payload.judul || '').trim(),
      isi: String(payload.isi || '').trim(),
      kategoriId: payload.kategoriId,
      tag: Array.isArray(payload.tag) ? payload.tag : [],
      penulisId: payload.penulisId,
      waktu: new Date().toISOString(),
      upvote: 1,
      upvotedBy: payload.penulisId ? [payload.penulisId] : [],
      pinned: false,
      locked: false,
      bestAnswerId: null,
      views: 1,
      lampiran: payload.lampiran || null
    };
    list.unshift(thread);
    saveThreads(list);
    return thread;
  }
  function updateThread(id, patch) {
    const list = getThreads();
    const idx = list.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    list[idx] = Object.assign({}, list[idx], patch);
    saveThreads(list);
    return list[idx];
  }
  function deleteThread(id) {
    const threads = getThreads().filter((t) => t.id !== id);
    saveThreads(threads);
    const comments = getComments().filter((c) => c.threadId !== id);
    saveComments(comments);
  }
  function toggleThreadUpvote(threadId, userId) {
    const list = getThreads();
    const idx = list.findIndex((t) => t.id === threadId);
    if (idx === -1) return null;
    const t = list[idx];
    t.upvotedBy = Array.isArray(t.upvotedBy) ? t.upvotedBy : [];
    const pos = t.upvotedBy.indexOf(userId);
    let active = false;
    if (pos === -1) {
      t.upvotedBy.push(userId);
      t.upvote = (t.upvote || 0) + 1;
      active = true;
    } else {
      t.upvotedBy.splice(pos, 1);
      t.upvote = Math.max(0, (t.upvote || 0) - 1);
      active = false;
    }
    saveThreads(list);
    return { thread: t, active: active };
  }
  function toggleBookmark(threadId, userId) {
    const users = getUsers();
    const idx = users.findIndex((u) => u.id === userId);
    if (idx === -1) return null;
    const u = users[idx];
    u.bookmarks = Array.isArray(u.bookmarks) ? u.bookmarks : [];
    const pos = u.bookmarks.indexOf(threadId);
    let saved = false;
    if (pos === -1) {
      u.bookmarks.push(threadId);
      saved = true;
    } else {
      u.bookmarks.splice(pos, 1);
      saved = false;
    }
    saveUsers(users);
    return { saved: saved, bookmarks: u.bookmarks };
  }
  function incrementThreadView(threadId) {
    const list = getThreads();
    const idx = list.findIndex((t) => t.id === threadId);
    if (idx === -1) return;
    list[idx].views = (list[idx].views || 0) + 1;
    saveThreads(list);
  }

  /* Comments */
  function getComments() {
    return readJSON(STORAGE_KEYS.comments, []);
  }
  function saveComments(list) {
    writeJSON(STORAGE_KEYS.comments, list);
  }
  function getCommentsByThread(threadId) {
    return getComments().filter((c) => c.threadId === threadId);
  }
  function getCommentById(id) {
    return getComments().find((c) => c.id === id) || null;
  }
  function createComment(payload) {
    const list = getComments();
    const comment = {
      id: generateId('c'),
      threadId: payload.threadId,
      parentId: payload.parentId || null,
      penulisId: payload.penulisId,
      isi: String(payload.isi || '').trim(),
      waktu: new Date().toISOString(),
      upvote: 0,
      upvotedBy: []
    };
    list.push(comment);
    saveComments(list);
    return comment;
  }
  function deleteComment(id) {
    const all = getComments();
    const toRemove = new Set([id]);
    let changed = true;
    while (changed) {
      changed = false;
      all.forEach((c) => {
        if (c.parentId && toRemove.has(c.parentId) && !toRemove.has(c.id)) {
          toRemove.add(c.id);
          changed = true;
        }
      });
    }
    const target = all.find((c) => c.id === id);
    saveComments(all.filter((c) => !toRemove.has(c.id)));
    if (target) {
      const thread = getThreadById(target.threadId);
      if (thread && thread.bestAnswerId && toRemove.has(thread.bestAnswerId)) {
        updateThread(thread.id, { bestAnswerId: null });
      }
    }
  }
  function toggleCommentUpvote(commentId, userId) {
    const list = getComments();
    const idx = list.findIndex((c) => c.id === commentId);
    if (idx === -1) return null;
    const c = list[idx];
    c.upvotedBy = Array.isArray(c.upvotedBy) ? c.upvotedBy : [];
    const pos = c.upvotedBy.indexOf(userId);
    let active = false;
    if (pos === -1) {
      c.upvotedBy.push(userId);
      c.upvote = (c.upvote || 0) + 1;
      active = true;
    } else {
      c.upvotedBy.splice(pos, 1);
      c.upvote = Math.max(0, (c.upvote || 0) - 1);
      active = false;
    }
    saveComments(list);
    return { comment: c, active: active };
  }

  /* Reports */
  function getReports() {
    return readJSON(STORAGE_KEYS.reports, []);
  }
  function saveReports(list) {
    writeJSON(STORAGE_KEYS.reports, list);
  }
  function createReport(payload) {
    const list = getReports();
    const report = {
      id: generateId('r'),
      targetType: payload.targetType,
      targetId: payload.targetId,
      threadId: payload.threadId || payload.targetId,
      pelaporId: payload.pelaporId,
      alasan: String(payload.alasan || '').trim(),
      status: 'pending',
      waktu: new Date().toISOString(),
      tindakan: ''
    };
    list.unshift(report);
    saveReports(list);
    return report;
  }
  function updateReport(id, patch) {
    const list = getReports();
    const idx = list.findIndex((r) => r.id === id);
    if (idx === -1) return null;
    list[idx] = Object.assign({}, list[idx], patch);
    saveReports(list);
    return list[idx];
  }

  /* Session & Theme */
  function getSessionUserId() {
    return localStorage.getItem(STORAGE_KEYS.session) || null;
  }
  function setSessionUserId(id) {
    if (id) {
      localStorage.setItem(STORAGE_KEYS.session, id);
    } else {
      localStorage.removeItem(STORAGE_KEYS.session);
    }
  }
  function getTheme() {
    const val = localStorage.getItem(STORAGE_KEYS.theme);
    return val === 'mono' ? 'mono' : 'color';
  }
  function setTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.theme, theme === 'mono' ? 'mono' : 'color');
  }

  /* Export / Import / Reset */
  function exportAll() {
    return {
      exportedAt: new Date().toISOString(),
      app: 'Selasar PENS — Forum Mahasiswa',
      version: 2,
      users: getUsers(),
      categories: getCategories(false),
      threads: getThreads(),
      comments: getComments(),
      reports: getReports()
    };
  }
  function importAll(data) {
    if (!data || !Array.isArray(data.users) || !Array.isArray(data.threads) || !Array.isArray(data.categories)) {
      throw new Error('Format JSON tidak valid. Pastikan file berasal dari ekspor Selasar PENS.');
    }
    saveUsers(data.users);
    saveCategories(data.categories);
    saveThreads(data.threads);
    saveComments(Array.isArray(data.comments) ? data.comments : []);
    saveReports(Array.isArray(data.reports) ? data.reports : []);
    localStorage.setItem(STORAGE_KEYS.initialized, 'true');
  }

  global.SelasarStore = {
    getBasePath,
    init,
    getUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
    getThreads,
    getThreadById,
    createThread,
    updateThread,
    deleteThread,
    toggleThreadUpvote,
    toggleBookmark,
    incrementThreadView,
    getComments,
    getCommentsByThread,
    getCommentById,
    createComment,
    deleteComment,
    toggleCommentUpvote,
    getReports,
    createReport,
    updateReport,
    getSessionUserId,
    setSessionUserId,
    getTheme,
    setTheme,
    exportAll,
    importAll
  };
})(window);
