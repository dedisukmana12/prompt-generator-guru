import { FormValues, PrompterModule } from '../../types/prompter';
import { JENJANG_OPTIONS } from '../aiTargets';

const str = (v: FormValues, k: string, fallback = '') => String(v[k] ?? fallback).trim();
const num = (v: FormValues, k: string, fallback = 0) => Number(v[k] ?? fallback) || fallback;
const arr = (v: FormValues, k: string) => (Array.isArray(v[k]) ? (v[k] as string[]) : []);
const lines = (v: FormValues, k: string) =>
  str(v, k)
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

export const PART3_CBT_LK6_MODULES: PrompterModule[] = [
  // 15. CBT PROMPTER
  {
    id: 'cbt',
    name: 'CBT Prompter',
    shortName: 'CBT Ujian',
    category: 'asesmen',
    categoryLabel: 'Asesmen, LKPD & CBT',
    iconName: 'Laptop',
    summary: 'Buat prompt aplikasi ujian online (CBT) lengkap dengan 2 pilihan backend gratis & panduan deploy pemula.',
    subtitle: 'Ulangan kelas, tryout, atau latihan mandiri — dilengkapi token, acak soal/opsi, timer, PIN guru & rekap nilai',
    highlights: [
      '3 jenis: ulangan kelas, tryout, dan latihan mandiri',
      '2 paket backend gratis: GitHub+Sheets atau Cloudflare+D1',
      'Token ujian, acak soal/opsi, timer, PIN guru & rekap nilai',
      'Panduan deploy langkah demi langkah untuk guru pemula',
    ],
    metaTags: ['GitHub+Sheets / Cloudflare+D1', 'Token & Timer', 'Panduan Deploy'],
    sections: [
      {
        title: 'Identitas Aplikasi CBT',
        description: 'Tentukan nama sistem ujian, satuan pendidikan, jenjang, dan jenis ujian.',
        fields: [
          { id: 'nama', label: 'Nama Aplikasi CBT', kind: 'text', required: true, placeholder: 'cth: CBT Sumatif SMPN 1 Nusantara' },
          { id: 'mapel', label: 'Cakupan Mapel / Kegiatan', kind: 'text', required: true, placeholder: 'cth: Matematika & IPA / STS Ganjil' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS.filter((o) => o.value !== 'PAUD/TK') },
          { id: 'durasiMenit', label: 'Durasi Default Ujian (menit)', kind: 'number', min: 5, max: 180 },
          {
            id: 'jenis',
            label: 'Jenis Ujian (3 pilihan)',
            kind: 'radioCards',
            colSpan: 2,
            options: [
              { value: 'Ulangan Kelas (1 mapel, rekap nilai cepat per kelas)', label: 'Ulangan Kelas', description: 'Ringan untuk ulangan harian, STS, atau SAS sekolah' },
              { value: 'Tryout Ujian (multi-sesi, peringkat, analisis butir soal)', label: 'Tryout', description: 'Simulasi ujian standar dengan timer ketat & analisis hasil' },
              { value: 'Latihan Mandiri (pembahasan instan, bisa diulang)', label: 'Latihan Mandiri', description: 'Belajar fleksibel murid dengan pembahasan otomatis' },
            ],
          },
        ],
      },
      {
        title: 'Paket Backend & Fitur Keamanan',
        description: 'Pilih arsitektur hosting gratis tanpa sewa server bulanan.',
        fields: [
          {
            id: 'backend',
            label: 'Paket Backend Gratis (2 pilihan)',
            kind: 'radioCards',
            colSpan: 2,
            options: [
              {
                value: 'GitHub Pages (Frontend) + Google Apps Script & Google Sheets (Database & Rekap Nilai)',
                label: 'Paket A: GitHub Pages + Google Sheets',
                description: 'Paling ramah guru: bank soal & hasil nilai langsung masuk spreadsheet Google Sheets',
              },
              {
                value: 'Cloudflare Pages (Frontend & Workers API) + Cloudflare D1 SQLite (Database)',
                label: 'Paket B: Cloudflare Pages + D1',
                description: 'Performa sangat cepat, tahan ratusan siswa serentak, database SQL modern',
              },
            ],
          },
          {
            id: 'fitur',
            label: 'Fitur Wajib Aplikasi CBT',
            kind: 'checkboxGroup',
            colSpan: 2,
            options: [
              { value: 'Token ujian dinamis untuk masuk ruang ujian', label: 'Token Ujian', description: 'Mencegah siswa membuka soal sebelum jam dimulai' },
              { value: 'Acak urutan soal dan acak opsi jawaban (A–D/E) per siswa', label: 'Acak Soal & Opsi', description: 'Meminimalkan kerja sama antar bangku' },
              { value: 'Timer hitung mundur otomatis + auto-submit saat waktu habis', label: 'Timer & Auto-Submit', description: 'Tersimpan aman meski halaman ter-refresh' },
              { value: 'Panel Admin Guru terlindungi PIN untuk kelola soal & rekap nilai CSV/Excel', label: 'Panel Guru (PIN) & Rekap', description: 'Unduh nilai kelas dalam 1 klik' },
              { value: 'Peringatan pindah tab (anti-cheat ringan) + simpan progres lokal', label: 'Deteksi Pindah Tab & Auto-Save', description: 'Jawaban tidak hilang jika koneksi putus sesaat' },
            ],
          },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      mapel: '',
      jenjang: 'SMP',
      durasiMenit: 60,
      jenis: 'Ulangan Kelas (1 mapel, rekap nilai cepat per kelas)',
      backend: 'GitHub Pages (Frontend) + Google Apps Script & Google Sheets (Database & Rekap Nilai)',
      fitur: [
        'Token ujian dinamis untuk masuk ruang ujian',
        'Acak urutan soal dan acak opsi jawaban (A–D/E) per siswa',
        'Timer hitung mundur otomatis + auto-submit saat waktu habis',
        'Panel Admin Guru terlindungi PIN untuk kelola soal & rekap nilai CSV/Excel',
        'Peringatan pindah tab (anti-cheat ringan) + simpan progres lokal',
      ],
    },
    sampleValues: {
      nama: 'CBT Ulangan Harian SMPN 3 Cendekia',
      mapel: 'Semua Mapel Fase D',
      jenjang: 'SMP',
      durasiMenit: 45,
      jenis: 'Ulangan Kelas (1 mapel, rekap nilai cepat per kelas)',
      backend: 'GitHub Pages (Frontend) + Google Apps Script & Google Sheets (Database & Rekap Nilai)',
      fitur: [
        'Token ujian dinamis untuk masuk ruang ujian',
        'Acak urutan soal dan acak opsi jawaban (A–D/E) per siswa',
        'Timer hitung mundur otomatis + auto-submit saat waktu habis',
        'Panel Admin Guru terlindungi PIN untuk kelola soal & rekap nilai CSV/Excel',
        'Peringatan pindah tab (anti-cheat ringan) + simpan progres lokal',
      ],
    },
    buildPrompts: (v) => {
      const fitur = arr(v, 'fitur');
      const L = [
        'BUAT KODE & PANDUAN DEPLOY APLIKASI CBT (UJIAN ONLINE SEKOLAH)',
        `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')} · Durasi Default ${num(v, 'durasiMenit', 60)} Menit`,
        '',
        '─── A. ARSITEKTUR & JENIS UJIAN ───',
        `Jenis CBT       : ${str(v, 'jenis')}`,
        `Paket backend   : ${str(v, 'backend')}`,
        'Antarmuka siswa : Bersih, responsif di HP/Chromebook/PC lab, navigasi nomor soal (terjawab/ragu-ragu/belum), font jelas nyaman dibaca.',
        '',
        '─── B. FITUR WAJIB ───',
        ...fitur.map((f) => `  • ${f}`),
        '',
        '─── C. KELUARAN YANG HARUS DIBERIKAN LENGKAP ───',
        '1. Struktur folder & seluruh kode lengkap siap salin (tanpa placeholder "// TODO").',
        '2. Skema data Bank Soal & Tabel Rekap Nilai (beserta 5 contoh soal dummy untuk pengujian langsung).',
        '3. Kode Backend lengkap sesuai paket ' + str(v, 'backend') + ' (termasuk penanganan CORS & validasi server-side agar kunci jawaban tidak bocor ke browser siswa!).',
        '4. Panduan Deploy Langkah-demi-Langkah untuk Guru Pemula (bernomor 1, 2, 3... dari nol hingga link ujian aktif, plus cara troubleshooting error umum).',
        '',
        '─── D. LARANGAN ───',
        '1. DILARANG mengirim kunci jawaban asli ke frontend siswa sebelum ujian selesai disubmit — perhitungan skor wajib dilakukan di backend.',
        '2. Dilarang memotong kode di tengah jalan; tulis seluruh file secara utuh.',
      ];
      return [{ id: 'main', label: 'Prompt Aplikasi CBT + Deploy (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },

  // 16. KONTEKS PROMPTER (LK 6.1)
  {
    id: 'konteks',
    name: 'Konteks Prompter (LK 6.1)',
    shortName: 'LK 6.1 Konteks',
    category: 'lk6',
    categoryLabel: 'Rantai LK 6 (6.1 – 6.3)',
    iconName: 'SearchCheck',
    summary: 'Langkah 1 dari 3 rantai LK 6: Buat prompt tabel Identifikasi Konteks — konteks sebagai alat berpikir, bukan tempelan.',
    subtitle: 'Tabel Identifikasi Konteks (LK 6.1) dengan indikator Berpikir & Berperilaku minimal C4–C6',
    highlights: [
      '4 jenis konteks: ilmiah, data, sosial, dan budaya lokal',
      'Indikator terstruktur: Aspek Berpikir & Aspek Berperilaku',
      'Kognisi minimal C4–C6, anti konteks tempelan',
      'Langkah 1 dari 3 Rantai Pembelajaran Mendalam LK 6',
    ],
    metaTags: ['LK 6.1 · Langkah 1/3', '4 jenis konteks', 'Kognisi C4–C6'],
    chainStep: {
      step: 1,
      total: 3,
      nextId: 'matriks',
      label: 'Rantai LK 6: Langkah 1 dari 3 (Identifikasi Konteks)',
    },
    sections: [
      {
        title: 'Identitas Unit & CP/TP',
        description: 'Masukkan mata pelajaran, jenjang, materi, dan jumlah konteks yang ingin diidentifikasi.',
        fields: [
          { id: 'nama', label: 'Judul Unit / Topik', kind: 'text', required: true, placeholder: 'cth: Statistika & Literasi Data Lingkungan' },
          { id: 'mapel', label: 'Mata Pelajaran', kind: 'text', required: true, placeholder: 'cth: Matematika / IPA / IPS' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS.filter((o) => o.value !== 'PAUD/TK') },
          { id: 'kelas', label: 'Kelas / Fase', kind: 'text', placeholder: 'cth: Kelas 8 / Fase D' },
          { id: 'jumlahKonteks', label: 'Jumlah Konteks (N)', kind: 'number', min: 2, max: 8 },
          { id: 'wilayah', label: 'Konteks Wilayah / Kearifan Lokal', kind: 'text', placeholder: 'cth: Pertanian dataran tinggi, pesisir, pasar tradisional' },
          { id: 'tp', label: 'Capaian / Tujuan Pembelajaran (CP/TP)', kind: 'textarea', required: true, colSpan: 2, rows: 3, placeholder: 'Tulis CP atau TP unit yang akan diturunkan ke konteks autentik.' },
        ],
      },
      {
        title: 'Jenis Konteks (4 Dimensi)',
        description: 'Pilih jenis konteks yang akan diolah sebagai alat berpikir HOTS.',
        fields: [
          {
            id: 'jenisKonteks',
            label: 'Jenis Konteks yang Digunakan',
            kind: 'checkboxGroup',
            colSpan: 2,
            options: [
              { value: 'Konteks Ilmiah (fenomena alam, eksperimen, teknologi)', label: 'Ilmiah', description: 'Fenomena alam, sains terapan, atau teknologi' },
              { value: 'Konteks Data (grafik, statistik, pengukuran nyata)', label: 'Data & Numerasi', description: 'Tabel, grafik, perbandingan data lapangan' },
              { value: 'Konteks Sosial (isu masyarakat, ekonomi, kebijakan)', label: 'Sosial', description: 'Dilema warga, layanan publik, ekonomi harian' },
              { value: 'Konteks Budaya Lokal (tradisi, kuliner, arsitektur Nusantara)', label: 'Budaya Lokal', description: 'Kearifan lokal yang bermakna konseptual' },
            ],
          },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      mapel: '',
      jenjang: 'SMP',
      kelas: '',
      jumlahKonteks: 4,
      wilayah: 'Lingkungan sekolah dan masyarakat Indonesia sehari-hari',
      tp: '',
      jenisKonteks: [
        'Konteks Ilmiah (fenomena alam, eksperimen, teknologi)',
        'Konteks Data (grafik, statistik, pengukuran nyata)',
        'Konteks Sosial (isu masyarakat, ekonomi, kebijakan)',
        'Konteks Budaya Lokal (tradisi, kuliner, arsitektur Nusantara)',
      ],
    },
    sampleValues: {
      nama: 'Statistika & Pengambilan Keputusan Berbasis Data',
      mapel: 'Matematika',
      jenjang: 'SMP',
      kelas: 'Kelas 8 / Fase D',
      jumlahKonteks: 4,
      wilayah: 'Kantin sekolah, data curah hujan daerah, dan UMKM kuliner lokal',
      tp: 'Menganalisis ukuran pemusatan dan penyebaran data (mean, median, modus, jangkauan) untuk mengevaluasi klaim dan mengambil keputusan yang tepat',
      jenisKonteks: [
        'Konteks Ilmiah (fenomena alam, eksperimen, teknologi)',
        'Konteks Data (grafik, statistik, pengukuran nyata)',
        'Konteks Sosial (isu masyarakat, ekonomi, kebijakan)',
        'Konteks Budaya Lokal (tradisi, kuliner, arsitektur Nusantara)',
      ],
    },
    validate: (v) => (!arr(v, 'jenisKonteks').length ? 'Pilih minimal 1 jenis konteks.' : null),
    buildPrompts: (v) => {
      const n = num(v, 'jumlahKonteks', 4);
      const jenis = arr(v, 'jenisKonteks');
      const tpList = lines(v, 'tp');
      const L = [
        'BUAT TABEL IDENTIFIKASI KONTEKS (LK 6.1 — PEMBELAJARAN MENDALAM)',
        `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')} ${str(v, 'kelas')} · ${n} Konteks`,
        '',
        '─── A. PRINSIP UTAMA LK 6.1 ───',
        'Konteks adalah ALAT BERPIKIR (thinking tool), BUKAN sekadar hiasan nama tempat atau nama tokoh di awal soal!',
        `Jumlah konteks   : ${n} konteks berbeda dan saling melengkapi`,
        `Ragam konteks    : ${jenis.join('; ')}`,
        `Konteks lokal    : ${str(v, 'wilayah')}`,
        'Level kognitif   : MINIMAL C4 (Menganalisis), C5 (Mengevaluasi), hingga C6 (Mencipta).',
        '',
        '─── B. JANGKAR CP / TP ───',
        ...tpList.map((t) => `  - ${t}`),
        '',
        '─── C. FORMAT TABEL WAJIB LK 6.1 ───',
        `Susun tabel Markdown berisi tepat ${n} baris konteks dengan kolom:`,
        '| No | Jenis Konteks | Deskripsi Konteks Autentik (Alat Berpikir) | Konsep Kunci Materi | Indikator Berpikir (HOTS C4–C6) | Indikator Berperilaku (Sikap/Aksi Nyata) | Pertanyaan Pemantik Kritis |',
        '',
        '─── D. UJI ANTI KONTEKS TEMPELAN ───',
        'Di bawah tabel, tuliskan ringkasan validasi singkat mengapa setiap konteks MUSTAHIL dihilangkan tanpa merusak masalah berpikirnya (membuktikan konteks bukan tempelan).',
        'Sertakan pula blok ringkas "SALIN KE LK 6.2 (MATRIKS)" berisi daftar bernomor 1–' + n + ' konteks hasil rancangan agar mudah diteruskan ke langkah berikutnya.',
        '',
        '─── E. LARANGAN ───',
        '1. Dilarang memakai KKO tingkat rendah (menyebutkan, menghafal, mendefinisikan) pada Indikator Berpikir.',
        '2. Dilarang konteks tempelan (misal hanya mengganti "A membeli 3 apel" menjadi "Made membeli 3 salak Bali" tanpa penalaran konteks).',
      ];
      return [{ id: 'main', label: 'Prompt Identifikasi Konteks LK 6.1 (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },

  // 17. MATRIKS PROMPTER (LK 6.2)
  {
    id: 'matriks',
    name: 'Matriks Prompter (LK 6.2)',
    shortName: 'LK 6.2 Matriks',
    category: 'lk6',
    categoryLabel: 'Rantai LK 6 (6.1 – 6.3)',
    iconName: 'Table2',
    summary: 'Langkah 2 dari 3 rantai LK 6: N konteks dari LK 6.1 menjadi N baris Matriks Pembelajaran HOTS + sintaks model.',
    subtitle: 'Menurunkan N konteks menjadi N baris matriks: KKTP ber-KKO C4–C6, sintaks model & media konkret nyata',
    highlights: [
      'N konteks otomatis menjadi N baris matriks pertemuan',
      'KKTP ber-KKO HOTS (C4–C6) terukur',
      'Pilihan sintaks: 5E, PBL, PjBL, Discovery, Inkuiri, STEM',
      'Media konkret & alat nyata dari lingkungan sekitar',
    ],
    metaTags: ['LK 6.2 · Langkah 2/3', 'KKTP HOTS C4–C6', '6 Sintaks Model'],
    chainStep: {
      step: 2,
      total: 3,
      prevId: 'konteks',
      nextId: 'bahan-ajar-lk6',
      label: 'Rantai LK 6: Langkah 2 dari 3 (Matriks Pembelajaran)',
    },
    sections: [
      {
        title: 'Identitas Matriks (LK 6.2)',
        description: 'Tempel daftar konteks hasil LK 6.1 agar tiap konteks menjadi 1 baris matriks utuh.',
        fields: [
          { id: 'nama', label: 'Judul Unit Pembelajaran', kind: 'text', required: true, placeholder: 'cth: Statistika & Pengambilan Keputusan Berbasis Data' },
          { id: 'mapel', label: 'Mata Pelajaran', kind: 'text', required: true, placeholder: 'cth: Matematika' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS.filter((o) => o.value !== 'PAUD/TK') },
          { id: 'kelas', label: 'Kelas / Fase', kind: 'text', placeholder: 'cth: Kelas 8 / Fase D' },
          {
            id: 'model',
            label: 'Sintaks Model Pembelajaran (6 pilihan)',
            kind: 'select',
            colSpan: 2,
            options: [
              { value: 'Kombinasi Otomatis (5E, PBL, PjBL, Discovery, Inkuiri, STEM sesuai sifat tiap konteks)', label: 'Otomatis Menyesuaikan Tiap Baris Konteks' },
              { value: '5E Instructional Model (Engage–Explore–Explain–Elaborate–Evaluate)', label: '5E Instructional Model' },
              { value: 'Problem Based Learning (PBL)', label: 'Problem Based Learning (PBL)' },
              { value: 'Project Based Learning (PjBL)', label: 'Project Based Learning (PjBL)' },
              { value: 'Discovery Learning', label: 'Discovery Learning' },
              { value: 'Inquiry Learning', label: 'Inquiry Learning' },
              { value: 'STEM Engineering Design Process', label: 'STEM Design Process' },
            ],
          },
          {
            id: 'daftarKonteks',
            label: 'Daftar Konteks dari LK 6.1 (satu baris = satu konteks → satu baris matriks)',
            kind: 'textarea',
            required: true,
            colSpan: 2,
            rows: 5,
            placeholder: 'Tempel daftar konteks dari LK 6.1, satu baris per konteks:\n1. [Data] Evaluasi variasi harga jajanan kantin dengan mean vs median\n2. [Ilmiah] Analisis anomali curah hujan lokal dari data BMKG 5 tahun\n3. [Sosial] Menilai klaim iklan diskon menggunakan sebaran data\n4. [Budaya] Perbandingan produktivitas panen tradisi subak/pertanian lokal',
          },
          { id: 'tp', label: 'Tujuan Pembelajaran (TP)', kind: 'textarea', required: true, colSpan: 2, rows: 2, placeholder: 'Tulis TP utama unit ini.' },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      mapel: '',
      jenjang: 'SMP',
      kelas: '',
      model: 'Kombinasi Otomatis (5E, PBL, PjBL, Discovery, Inkuiri, STEM sesuai sifat tiap konteks)',
      daftarKonteks: '',
      tp: '',
    },
    sampleValues: {
      nama: 'Statistika & Pengambilan Keputusan Berbasis Data',
      mapel: 'Matematika',
      jenjang: 'SMP',
      kelas: 'Kelas 8 / Fase D',
      model: 'Kombinasi Otomatis (5E, PBL, PjBL, Discovery, Inkuiri, STEM sesuai sifat tiap konteks)',
      daftarKonteks:
        '1. [Data] Menilai apakah rata-rata uang saku kelas menyesatkan akibat adanya pencilan (outlier)\n2. [Ilmiah] Menganalisis tren suhu harian halaman sekolah selama 7 hari untuk jadwal upacara/olahraga\n3. [Sosial] Mengevaluasi klaim "harga paling murah" di 3 warung sekitar sekolah berdasarkan sebaran data\n4. [Budaya Lokal] Mengoptimalkan stok bahan kue tradisional UMKM lokal berdasarkan modus & jangkauan penjualan mingguan',
      tp: 'Menganalisis ukuran pemusatan dan penyebaran data (mean, median, modus, jangkauan) untuk mengevaluasi klaim dan mengambil keputusan yang tepat',
    },
    buildPrompts: (v) => {
      const konteksList = lines(v, 'daftarKonteks');
      const tpList = lines(v, 'tp');
      const n = konteksList.length || 3;
      const L = [
        'BUAT MATRIKS PEMBELAJARAN MENDALAM (LK 6.2)',
        `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')} ${str(v, 'kelas')} · ${n} Baris Matriks`,
        '',
        '─── A. ATURAN RANTAI LK 6.1 → LK 6.2 ───',
        `Jumlah baris WAJIB: tepat ${n} baris matriks (1-ke-1 dengan ${n} konteks di bawah).`,
        `Model & sintaks   : ${str(v, 'model')}`,
        'Standar KKTP      : WAJIB menggunakan KKO HOTS (C4: menganalisis/membandingkan, C5: mengevaluasi/memvalidasi, C6: merancang/mencipta).',
        'Standar media     : WAJIB menyertakan media konkret & alat nyata dari lingkungan sekitar (bukan hanya "PPT & buku paket").',
        '',
        '─── B. JANGKAR TP ───',
        ...tpList.map((t) => `  - ${t}`),
        '',
        '─── C. DAFTAR KONTEKS DARI LK 6.1 ───',
        ...konteksList.map((k) => `  ${k}`),
        '',
        '─── D. FORMAT TABEL MATRIKS WAJIB (LK 6.2) ───',
        'Sajikan dalam tabel Markdown lengkap dengan kolom:',
        '| Pertemuan & Konteks | KKTP (KKO HOTS C4–C6) | Model & Sintaks Operasional | Pengalaman Belajar (Memahami → Mengaplikasi → Merefleksi) | Media Konkret & Alat Lingkungan | Bukti Asesmen & Rubrik Singkat |',
        '',
        'Di bawah tabel, sediakan blok ringkas "RINGKASAN BARIS MATRIKS UNTUK LK 6.3" agar guru dapat langsung menempelkannya ke Bahan Ajar (LK 6.3).',
        '',
        '─── E. LARANGAN ───',
        '1. Dilarang menggabungkan 2 konteks menjadi 1 baris atau mengurangi jumlah baris.',
        '2. Dilarang memakai KKO hafalan (C1–C2) pada kolom KKTP.',
        '3. Dilarang menulis media generik tanpa menyebut benda/data konkret yang dipegang murid.',
      ];
      return [{ id: 'main', label: 'Prompt Matriks Pembelajaran LK 6.2 (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },

  // 18. BAHAN AJAR (LK 6.3)
  {
    id: 'bahan-ajar-lk6',
    name: 'Bahan Ajar (LK 6.3)',
    shortName: 'LK 6.3 Bahan Ajar',
    category: 'lk6',
    categoryLabel: 'Rantai LK 6 (6.1 – 6.3)',
    iconName: 'BookMarked',
    summary: 'Langkah 3 dari 3 rantai LK 6: N baris matriks dari LK 6.2 → N bahan ajar integratif berbasis SOLO.',
    subtitle: 'Template resmi LK 6.3: Pemantik, Peta Pikiran, Sajian Integratif, SOLO, Eksplorasi 1&2, Tantangan Kreatif & Refleksi Karakter',
    highlights: [
      'N baris matriks dari LK 6.2 diturunkan menjadi N bahan ajar',
      'Template LK 6.3: Pemantik, Peta Pikiran, Sajian Integratif',
      'Materi bertingkat SOLO: Dasar → Relasional → Extended Abstract',
      'Langkah 3 dari 3 rantai LK 6 + kirim ke 10 AI web',
    ],
    metaTags: ['LK 6.3 · Langkah 3/3', 'N Baris → N Bahan Ajar', 'Sajian Integratif SOLO'],
    chainStep: {
      step: 3,
      total: 3,
      prevId: 'matriks',
      label: 'Rantai LK 6: Langkah 3 dari 3 (Bahan Ajar LK 6.3)',
    },
    sections: [
      {
        title: 'Identitas Rantai LK 6.3',
        description: 'Tempel baris matriks hasil LK 6.2 untuk diturunkan menjadi bahan ajar integratif per pertemuan.',
        fields: [
          { id: 'nama', label: 'Judul Seri Bahan Ajar', kind: 'text', required: true, placeholder: 'cth: Bahan Ajar Statistika Berbasis Data Nyata' },
          { id: 'mapel', label: 'Mata Pelajaran', kind: 'text', required: true, placeholder: 'cth: Matematika' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS.filter((o) => o.value !== 'PAUD/TK') },
          { id: 'kelas', label: 'Kelas / Fase', kind: 'text', placeholder: 'cth: Kelas 8 / Fase D' },
          {
            id: 'modeOutput',
            label: 'Cakupan Generasi',
            kind: 'select',
            colSpan: 2,
            options: [
              { value: 'Buat lengkap seluruh pertemuan (N baris matriks → N paket bahan ajar utuh)', label: 'Seluruh Baris Matriks Sekaligus (N Bahan Ajar)' },
              { value: 'Buat sangat mendalam khusus Pertemuan 1 dulu (lalu lanjut per pertemuan)', label: 'Fokus 1 Pertemuan Sangat Mendalam' },
            ],
          },
          {
            id: 'barisMatriks',
            label: 'Tempel Baris Matriks dari LK 6.2 (1 baris = 1 bahan ajar)',
            kind: 'textarea',
            required: true,
            colSpan: 2,
            rows: 5,
            placeholder: 'Tempel ringkasan baris matriks dari LK 6.2 (Pertemuan, Konteks, KKTP, Model, Media)...',
          },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      mapel: '',
      jenjang: 'SMP',
      kelas: '',
      modeOutput: 'Buat lengkap seluruh pertemuan (N baris matriks → N paket bahan ajar utuh)',
      barisMatriks: '',
    },
    sampleValues: {
      nama: 'Seri Bahan Ajar Statistika Berbasis Data Nyata',
      mapel: 'Matematika',
      jenjang: 'SMP',
      kelas: 'Kelas 8 / Fase D',
      modeOutput: 'Buat lengkap seluruh pertemuan (N baris matriks → N paket bahan ajar utuh)',
      barisMatriks:
        'Pertemuan 1 | Konteks: Evaluasi rata-rata uang saku vs pencilan | KKTP: Menganalisis pengaruh nilai ekstrem terhadap mean & median (C4) | Model: Discovery | Media: Kartu data anonim kelas\nPertemuan 2 | Konteks: Tren suhu halaman sekolah 7 hari | KKTP: Mengevaluasi pola sebaran & jangkauan data untuk rekomendasi jadwal (C5) | Model: PBL | Media: Termometer & tabel log suhu',
    },
    buildPrompts: (v) => {
      const baris = lines(v, 'barisMatriks');
      const n = baris.length || 2;
      const L = [
        'BUAT BAHAN AJAR PER PERTEMUAN DARI MATRIKS (LK 6.3 — LANGKAH 3 DARI 3)',
        `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')} ${str(v, 'kelas')} · ${n} Pertemuan`,
        '',
        '─── A. ATURAN PENURUNAN LK 6.2 → LK 6.3 ───',
        `Mode keluaran : ${str(v, 'modeOutput')}`,
        `Aturan ketat  : ${n} baris matriks di bawah wajib menghasilkan ${n} paket bahan ajar yang BERBEDA konteks, BERBEDA data, dan ANTI copy-paste antar pertemuan.`,
        '',
        '─── B. BARIS MATRIKS DARI LK 6.2 ───',
        ...baris.map((b, i) => `  ${i + 1}. ${b}`),
        '',
        '─── C. TEMPLATE WAJIB LK 6.3 (DIULANG LENGKAP UNTUK SETIAP PERTEMUAN) ───',
        'Setiap bahan ajar pertemuan WAJIB memuat 9 bagian berurutan:',
        '  1. HEADER PERTEMUAN — Judul menarik, KKTP HOTS, dan keterkaitan konteks.',
        '  2. PEMANTIK — Fenomena/dilema autentik dari baris matriks + 2 pertanyaan pemicu.',
        '  3. PETA PIKIRAN — Bagan relasi konsep kunci khusus pertemuan ini.',
        '  4. SAJIAN INTEGRATIF — Memadukan konteks nyata + konsep inti + lintas disiplin secara mengalir.',
        '  5. MATERI BERTINGKAT TAKSONOMI SOLO:',
        '     • Tingkat Dasar (Unistruktural–Multistruktural): konsep esensial & contoh jelas.',
        '     • Tingkat Relasional: menghubungkan konsep dengan konteks nyata & analisis perbandingan.',
        '     • Tingkat Extended Abstract: transfer konsep ke situasi baru & evaluasi kritis.',
        '  6. EKSPLORASI 1 (Terbimbing) — lembar olah data/kasus berpandu.',
        '  7. EKSPLORASI 2 (Kontekstual) — penyelidikan memakai media konkret/alat lingkungan dari matriks.',
        '  8. TANTANGAN KREATIF — 1 tantangan terbuka berbasis C6 (merancang/mencipta solusi/rekomendasi).',
        '  9. REFLEKSI KARAKTER — 3 pertanyaan refleksi nilai, metakognisi, dan aksi nyata murid.',
        '',
        '─── D. LARANGAN ───',
        '1. Dilarang menyingkat pertemuan ke-2 dst dengan kalimat "sama seperti pertemuan 1".',
        '2. Dilarang meninggalkan konteks dari baris matriks LK 6.2.',
        '3. Pastikan bahasa mengalir, ramah pembaca jenjang ' + str(v, 'jenjang') + ', dan siap cetak/bagikan ke murid.',
      ];
      return [{ id: 'main', label: 'Prompt Bahan Ajar LK 6.3 (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },
];
