import { FormValues, PrompterModule } from '../../types/prompter';
import { JENJANG_OPTIONS, PROFIL_LULUSAN_8 } from '../aiTargets';

const str = (v: FormValues, k: string, fallback = '') => String(v[k] ?? fallback).trim();
const num = (v: FormValues, k: string, fallback = 0) => Number(v[k] ?? fallback) || fallback;
const arr = (v: FormValues, k: string) => (Array.isArray(v[k]) ? (v[k] as string[]) : []);
const lines = (v: FormValues, k: string) =>
  str(v, k)
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

export const PART1_PLANNING_MODULES: PrompterModule[] = [
  // 1. RPP PROMPTER
  {
    id: 'rpp',
    name: 'RPP Prompter',
    shortName: 'RPP',
    category: 'perencanaan',
    categoryLabel: 'Perencanaan & Bahan Ajar',
    iconName: 'FileText',
    summary: 'Buat prompt perangkat pembelajaran: RPP lengkap, RPP 1 lembar, Modul Ajar, RPPH & RPL BK.',
    subtitle: 'Generator prompt perangkat ajar berjangkar Permendikdasmen No. 1/2026 dan 8 Dimensi Profil Lulusan',
    highlights: [
      '5 jenis dokumen, istilah otomatis menyesuaikan (RPPH/RPL)',
      'Jangkar regulasi Permendikdasmen No. 1/2026',
      'Integrasi 8 Dimensi Profil Lulusan',
      'Siap tempel ke 10 AI web atau jalankan langsung',
    ],
    metaTags: ['5 jenis dokumen', '8 Dimensi Profil Lulusan', 'PAUD–SMK'],
    sections: [
      {
        title: 'Identitas Perangkat',
        description: 'Isi informasi dasar satuan pendidikan, mata pelajaran, dan materi pokok.',
        fields: [
          { id: 'nama', label: 'Judul / Nama Perangkat', kind: 'text', required: true, placeholder: 'cth: Modul Ajar Ekosistem & Jaring Makanan' },
          { id: 'mapel', label: 'Mata Pelajaran / Layanan', kind: 'text', required: true, placeholder: 'cth: IPAS / Matematika / Bimbingan Konseling' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS },
          { id: 'kelas', label: 'Kelas / Fase', kind: 'text', placeholder: 'cth: Kelas 5 / Fase C' },
          { id: 'materi', label: 'Materi Pokok / Topik', kind: 'text', required: true, colSpan: 2, placeholder: 'cth: Rantai Makanan dan Keseimbangan Ekosistem' },
          { id: 'alokasi', label: 'Alokasi Waktu', kind: 'text', placeholder: 'cth: 2 × 35 menit (1 pertemuan)' },
          { id: 'pertemuan', label: 'Jumlah Pertemuan', kind: 'number', min: 1, max: 12 },
        ],
      },
      {
        title: 'Jenis Dokumen & Model',
        description: 'Pilih jenis perangkat ajar dan pendekatan pedagogis yang diinginkan.',
        fields: [
          {
            id: 'jenis',
            label: 'Jenis Dokumen',
            kind: 'radioCards',
            colSpan: 2,
            options: [
              { value: 'rpp-lengkap', label: 'RPP Lengkap', description: 'Komponen penuh: identitas, langkah rinci, media, asesmen & refleksi' },
              { value: 'rpp-1lembar', label: 'RPP 1 Lembar', description: 'Ringkas dan operasional: Tujuan, Langkah Inti, dan Asesmen' },
              { value: 'modul-ajar', label: 'Modul Ajar', description: 'Perangkat lengkap plus LKPD, bahan bacaan, glosarium & pengayaan' },
              { value: 'rpph', label: 'RPPH (PAUD/TK)', description: 'Rencana Pelaksanaan Pembelajaran Harian berbasis bermain bermakna' },
              { value: 'rpl-bk', label: 'RPL BK', description: 'Rencana Pelaksanaan Layanan Bimbingan dan Konseling klasikal/kelompok' },
            ],
          },
          {
            id: 'model',
            label: 'Model Pembelajaran',
            kind: 'select',
            options: [
              { value: 'Problem Based Learning (PBL)', label: 'Problem Based Learning (PBL)' },
              { value: 'Project Based Learning (PjBL)', label: 'Project Based Learning (PjBL)' },
              { value: 'Discovery Learning', label: 'Discovery Learning' },
              { value: 'Inquiry Learning', label: 'Inquiry Learning' },
              { value: 'Pembelajaran Berdiferensiasi', label: 'Pembelajaran Berdiferensiasi' },
              { value: 'Bermain Bermakna (PAUD)', label: 'Bermain Bermakna (khusus PAUD)' },
            ],
          },
          {
            id: 'konteksSekolah',
            label: 'Kondisi / Konteks Kelas',
            kind: 'text',
            placeholder: 'cth: 28 murid, proyektor tersedia, lingkungan pedesaan',
          },
        ],
      },
      {
        title: 'Jangkar Kurikulum & Profil Lulusan',
        description: 'Tujuan Pembelajaran menjadi batas tegas agar AI tidak melebar keluar materi.',
        fields: [
          {
            id: 'tp',
            label: 'Tujuan Pembelajaran (TP)',
            kind: 'textarea',
            required: true,
            colSpan: 2,
            rows: 4,
            placeholder: 'Tulis 1–4 TP (satu baris satu TP), contoh:\nMenganalisis hubungan antar komponen biotik dan abiotik dalam ekosistem\nMenyajikan skema jaring-jaring makanan berdasarkan pengamatan lingkungan sekitar',
          },
          {
            id: 'profil',
            label: '8 Dimensi Profil Lulusan (pilih 2–4 dimensi utama)',
            kind: 'checkboxGroup',
            colSpan: 2,
            options: PROFIL_LULUSAN_8,
          },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      mapel: '',
      jenjang: 'SD',
      kelas: '',
      materi: '',
      alokasi: '2 × 35 menit',
      pertemuan: 1,
      jenis: 'modul-ajar',
      model: 'Problem Based Learning (PBL)',
      konteksSekolah: 'Kelas heterogen, 28–32 peserta didik',
      tp: '',
      profil: ['Penalaran Kritis', 'Kolaborasi', 'Komunikasi'],
    },
    sampleValues: {
      nama: 'Modul Ajar Keseimbangan Ekosistem',
      mapel: 'IPAS',
      jenjang: 'SD',
      kelas: 'Kelas 5 / Fase C',
      materi: 'Rantai Makanan dan Keseimbangan Ekosistem',
      alokasi: '2 × 35 menit',
      pertemuan: 2,
      jenis: 'modul-ajar',
      model: 'Problem Based Learning (PBL)',
      konteksSekolah: '30 murid, tersedia halaman sekolah dan kartu gambar ekosistem sawah',
      tp: 'Menganalisis peran produsen, konsumen, dan pengurai dalam rantai makanan\nMemprediksi dampak hilangnya salah satu komponen terhadap keseimbangan ekosistem sawah',
      profil: ['Penalaran Kritis', 'Kolaborasi', 'Kreativitas'],
    },
    buildPrompts: (v) => {
      const jenisMap: Record<string, { label: string; istilah: string }> = {
        'rpp-lengkap': { label: 'RPP LENGKAP', istilah: 'peserta didik / murid' },
        'rpp-1lembar': { label: 'RPP 1 LEMBAR (RINGKAS & OPERASIONAL)', istilah: 'peserta didik / murid' },
        'modul-ajar': { label: 'MODUL AJAR KURIKULUM MERDEKA', istilah: 'peserta didik / murid' },
        rpph: { label: 'RPPH (RENCANA PELAKSANAAN PEMBELAJARAN HARIAN PAUD)', istilah: 'anak didik' },
        'rpl-bk': { label: 'RPL BK (RENCANA PELAKSANAAN LAYANAN BIMBINGAN KONSELING)', istilah: 'peserta didik / konseli' },
      };
      const j = jenisMap[str(v, 'jenis', 'modul-ajar')] ?? jenisMap['modul-ajar'];
      const tpList = lines(v, 'tp');
      const profilList = arr(v, 'profil');

      const L = [
        `BUAT ${j.label}`,
        `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')} ${str(v, 'kelas')} · ${str(v, 'materi')}`,
        '',
        '─── A. KONFIGURASI & REGULASI ───',
        `Jenis dokumen     : ${j.label}`,
        `Acuan regulasi    : Permendikdasmen No. 1 Tahun 2026 & prinsip Kurikulum Merdeka / Pembelajaran Mendalam`,
        `Sasaran           : ${str(v, 'jenjang')} ${str(v, 'kelas')} (gunakan istilah "${j.istilah}")`,
        `Alokasi & durasi  : ${str(v, 'alokasi')} × ${num(v, 'pertemuan', 1)} pertemuan`,
        `Model pedagogis   : ${str(v, 'model')}`,
        `Kondisi kelas     : ${str(v, 'konteksSekolah') || 'Kelas reguler Indonesia'}`,
        '',
        '─── B. JANGKAR KURIKULUM ───',
        'Tujuan Pembelajaran (WAJIB dipenuhi seluruhnya, DILARANG mengubah makna atau keluar dari lingkup TP):',
        ...tpList.map((t, i) => `  ${i + 1}. ${t}`),
        '',
        'Dimensi Profil Lulusan yang dikuatkan secara nyata dalam aktivitas:',
        ...(profilList.length ? profilList.map((p) => `  - ${p}`) : ['  - Penalaran Kritis', '  - Kolaborasi']),
        '',
        '─── C. STRUKTUR DOKUMEN WAJIB ───',
      ];

      if (str(v, 'jenis') === 'rpp-1lembar') {
        L.push(
          '1. Identitas Singkat (Satuan Pendidikan, Mapel, Jenjang/Kelas, Materi, Alokasi).',
          '2. Tujuan Pembelajaran + Profil Lulusan.',
          '3. Langkah Pembelajaran Operasional (Pendahuluan, Inti sesuai sintaks ' + str(v, 'model') + ', Penutup) — padat, langsung bisa dipraktikkan di kelas.',
          '4. Asesmen Singkat (Formatif proses + 3 pertanyaan cek pemahaman + tindak lanjut).',
        );
      } else if (str(v, 'jenis') === 'rpph') {
        L.push(
          '1. Identitas RPPH (Kelompok Usia, Tema/Subtema, Hari/Tanggal, Alokasi).',
          '2. Tujuan Kegiatan & Dimensi Profil Lulusan (Nilai Agama & Budi Pekerti, Jati Diri, Dasar Literasi & STEAM).',
          '3. Alat, Bahan & Lingkungan Main (aman, konkret, ramah anak).',
          '4. Rangkaian Kegiatan Harian: Pembukaan (salam, doa, apersepsi lagu/cerita), Kegiatan Inti (3–4 ragam main/sentra bebas pilih), Istirahat & Makan Sehat, Penutup (recalling & refleksi perasaan anak).',
          '5. Asesmen PAUD: Ceklis perkembangan, catatan anekdot, dan dokumentasi hasil karya.',
        );
      } else if (str(v, 'jenis') === 'rpl-bk') {
        L.push(
          '1. Identitas RPL BK (Bidang Layanan: Pribadi/Sosial/Belajar/Karir, Topik, Sasaran, Fungsi & Jenis Layanan).',
          '2. Tujuan Layanan (Umum & Khusus — mencakup aspek pengenalan, akomodasi, dan tindakan).',
          '3. Metode, Media, dan Bahan Layanan.',
          '4. Tahapan Layanan: Tahap Awal (pembinaan hubungan, ice breaking, transisi), Tahap Inti (eksperiensial, diskusi kasus, refleksi), Tahap Penutup (kesimpulan, komitmen aksi, doa).',
          '5. Evaluasi Proses dan Evaluasi Hasil (skala refleksi diri konseli + tindak lanjut).',
        );
      } else {
        L.push(
          '1. Identitas & Informasi Umum (Mapel, Fase/Kelas, Materi, Alokasi, Kompetensi Awal, Sarana Prasarana, Target Peserta Didik).',
          '2. Pemahaman Bermakna & 3 Pertanyaan Pemantik yang memicu rasa ingin tahu.',
          '3. Langkah Pembelajaran per Pertemuan (' + num(v, 'pertemuan', 1) + ' pertemuan berbeda, anti copy-paste):',
          '   • Pendahuluan (apersepsi kontekstual, asesmen awal singkat, motivasi)',
          '   • Kegiatan Inti mengikuti sintaks ' + str(v, 'model') + ' secara eksplisit + diferensiasi konten/proses/produk',
          '   • Penutup (sintesis murid, refleksi bermakna, umpan balik, info pertemuan berikutnya)',
          '4. Asesmen: Awal (diagnostik singkat), Formatif (observasi + rubrik sikap/keterampilan), Sumatif (soal + kunci singkat).',
          '5. Pengayaan, Remedial, Glosarium Istilah, dan Daftar Refleksi Guru & Murid.',
        );
      }

      L.push(
        '',
        '─── D. LARANGAN ───',
        '1. Dilarang menulis aktivitas klise tanpa rincian (seperti "guru menjelaskan materi" tanpa menjelaskan bagaimana murid berpikir aktif).',
        '2. Dilarang menambahkan materi di luar TP yang ditetapkan.',
        '3. Dilarang mengulang aktivitas yang identik antar pertemuan jika pertemuan > 1.',
        '4. Gunakan Bahasa Indonesia baku, komunikatif, dan siap cetak untuk guru Indonesia.',
      );

      return [{ id: 'main', label: 'Prompt Perangkat Ajar (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },

  // 2. RPP & ASESMEN PROMPTER (PEMBELAJARAN MENDALAM)
  {
    id: 'rpp-asesmen',
    name: 'RPP & Asesmen Prompter',
    shortName: 'RPP & Asesmen PM',
    category: 'perencanaan',
    categoryLabel: 'Perencanaan & Bahan Ajar',
    iconName: 'Compass',
    summary: 'Buat prompt RPP Pembelajaran Mendalam + Asesmen mengikuti contoh resmi Panduan Mapel, dikunci rubrik penilaian.',
    subtitle: 'Struktur resmi Pembelajaran Mendalam: Identifikasi → Desain → Pengalaman Belajar (Memahami–Mengaplikasi–Merefleksi) → Asesmen',
    highlights: [
      'Struktur resmi: Identifikasi → Desain → Pengalaman Belajar → Asesmen',
      'Fase Memahami–Mengaplikasi–Merefleksi + 3 prinsip PM per fase',
      'Asesmen awal, formatif, sumatif + rubrik & tindak lanjut',
      'Daftar cek kualitas rubrik otomatis di akhir prompt',
    ],
    metaTags: ['Pembelajaran Mendalam', 'Memahami–Mengaplikasi–Merefleksi', 'Rubrik REV'],
    sections: [
      {
        title: 'Identifikasi Pembelajaran',
        description: 'Tetapkan identitas kelas, materi, serta karakteristik kesiapan belajar murid.',
        fields: [
          { id: 'nama', label: 'Judul Unit Pembelajaran', kind: 'text', required: true, placeholder: 'cth: Perubahan Iklim dan Jejak Karbon Harian' },
          { id: 'mapel', label: 'Mata Pelajaran', kind: 'text', required: true, placeholder: 'cth: IPA / Fisika / Bahasa Indonesia' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS },
          { id: 'kelas', label: 'Kelas / Fase', kind: 'text', placeholder: 'cth: Kelas 8 / Fase D' },
          { id: 'materi', label: 'Materi Pokok', kind: 'text', required: true, placeholder: 'cth: Efek Rumah Kaca & Mitigasi Perubahan Iklim' },
          { id: 'pertemuan', label: 'Jumlah Pertemuan', kind: 'number', min: 1, max: 8 },
          { id: 'alokasi', label: 'Alokasi per Pertemuan', kind: 'text', placeholder: 'cth: 2 × 40 menit' },
          { id: 'karakteristik', label: 'Kesiapan & Karakteristik Murid', kind: 'text', placeholder: 'cth: Sebagian besar visual-kinestetik, familiar dengan fenomena cuaca lokal' },
        ],
      },
      {
        title: 'Desain & Pengalaman Belajar',
        description: 'Pilih dimensi profil lulusan, lintas disiplin, dan model pertemuan.',
        fields: [
          {
            id: 'tp',
            label: 'Tujuan Pembelajaran (TP)',
            kind: 'textarea',
            required: true,
            colSpan: 2,
            rows: 3,
            placeholder: 'Satu baris satu TP yang operasional dan terukur.',
          },
          {
            id: 'lintasDisiplin',
            label: 'Keterkaitan Lintas Disiplin Ilmu',
            kind: 'text',
            colSpan: 2,
            placeholder: 'cth: Matematika (pengolahan data grafik), IPS (dampak sosial ekonomi), Bahasa Indonesia (kampanye persuasif)',
          },
          {
            id: 'modelMode',
            label: 'Penentuan Model per Pertemuan',
            kind: 'select',
            options: [
              { value: 'Otomatis sesuai fase (Memahami: Discovery/Inkuiri, Mengaplikasi: PBL/PjBL, Merefleksi: Seminar/Reflektif)', label: 'Otomatis per Pertemuan (Direkomendasikan)' },
              { value: 'Problem Based Learning (PBL)', label: 'Problem Based Learning (PBL)' },
              { value: 'Project Based Learning (PjBL)', label: 'Project Based Learning (PjBL)' },
              { value: '5E Instructional Model', label: '5E Instructional Model' },
              { value: 'Inquiry Learning', label: 'Inquiry Learning' },
            ],
          },
          {
            id: 'pemanfaatanDigital',
            label: 'Pemanfaatan Digital & Lingkungan',
            kind: 'text',
            placeholder: 'cth: Simulasi PhET, kalkulator jejak karbon, pengamatan suhu halaman sekolah',
          },
          {
            id: 'profil',
            label: 'Dimensi Profil Lulusan',
            kind: 'checkboxGroup',
            colSpan: 2,
            options: PROFIL_LULUSAN_8,
          },
        ],
      },
      {
        title: 'Penguncian Asesmen & Rubrik',
        description: 'Tentukan jenis asesmen dan verifikasi kualitas rubrik.',
        fields: [
          {
            id: 'komponenAsesmen',
            label: 'Komponen Asesmen Wajib',
            kind: 'checkboxGroup',
            colSpan: 2,
            options: [
              { value: 'Asesmen Awal Pembelajaran (cek kesiapan & miskonsepsi)', label: 'Asesmen Awal', description: 'Pemetaan kesiapan + strategi tindak lanjut kelompok' },
              { value: 'Asesmen Formatif Proses (observasi, checklist, umpan balik)', label: 'Asesmen Formatif', description: 'Instrumen pemantauan selama fase Memahami & Mengaplikasi' },
              { value: 'Asesmen Sumatif + Rubrik 4 Level (Baru Berkembang–Sangat Mahir)', label: 'Asesmen Sumatif & Rubrik', description: 'Rubrik deskriptif terukur beserta interval kriteria ketuntasan' },
              { value: 'Rencana Tindak Lanjut (Intervensi, Pendampingan, Pengayaan)', label: 'Tindak Lanjut Terdiferensiasi', description: 'Aksi konkret berdasarkan hasil capaian rubrik' },
              { value: 'Daftar Cek Kualitas Rubrik REV di bagian akhir', label: 'Daftar Cek Kualitas (Self-Audit)', description: 'Verifikasi keselarasan TP, prinsip PM, dan rubrik' },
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
      materi: '',
      pertemuan: 3,
      alokasi: '2 × 40 menit',
      karakteristik: 'Murid beragam tingkat kesiapan awal; menyukai diskusi berbasis masalah nyata',
      tp: '',
      lintasDisiplin: '',
      modelMode: 'Otomatis sesuai fase (Memahami: Discovery/Inkuiri, Mengaplikasi: PBL/PjBL, Merefleksi: Seminar/Reflektif)',
      pemanfaatanDigital: 'Papan tulis interaktif / slide visual dan studi kasus lokal',
      profil: ['Penalaran Kritis', 'Kreativitas', 'Kolaborasi', 'Kewargaan'],
      komponenAsesmen: [
        'Asesmen Awal Pembelajaran (cek kesiapan & miskonsepsi)',
        'Asesmen Formatif Proses (observasi, checklist, umpan balik)',
        'Asesmen Sumatif + Rubrik 4 Level (Baru Berkembang–Sangat Mahir)',
        'Rencana Tindak Lanjut (Intervensi, Pendampingan, Pengayaan)',
        'Daftar Cek Kualitas Rubrik REV di bagian akhir',
      ],
    },
    sampleValues: {
      nama: 'Mitigasi Sampah Plastik di Lingkungan Sekolah',
      mapel: 'IPA',
      jenjang: 'SMP',
      kelas: 'Kelas 8 / Fase D',
      materi: 'Pencemaran Lingkungan dan Pengelolaan Limbah',
      pertemuan: 3,
      alokasi: '2 × 40 menit',
      karakteristik: '32 murid, kesiapan awal bervariasi, sangat responsif terhadap observasi lapangan',
      tp: 'Menganalisis penyebab dan dampak pencemaran sampah plastik terhadap ekosistem lokal\nMerancang dan menguji solusi pengelolaan limbah berbasis data audit sampah sekolah\nMerefleksikan perubahan kebiasaan personal dan kolektif dalam pengurangan sampah',
      lintasDisiplin: 'Matematika (statistika & grafik berat sampah), IPS (perilaku konsumsi), Prakarya (daur ulang kreatif)',
      modelMode: 'Otomatis sesuai fase (Memahami: Discovery/Inkuiri, Mengaplikasi: PBL/PjBL, Merefleksi: Seminar/Reflektif)',
      pemanfaatanDigital: 'Spreadsheet rekap audit sampah, video dokumenter singkat, poster kampanye digital',
      profil: ['Penalaran Kritis', 'Kolaborasi', 'Kreativitas', 'Kewargaan'],
      komponenAsesmen: [
        'Asesmen Awal Pembelajaran (cek kesiapan & miskonsepsi)',
        'Asesmen Formatif Proses (observasi, checklist, umpan balik)',
        'Asesmen Sumatif + Rubrik 4 Level (Baru Berkembang–Sangat Mahir)',
        'Rencana Tindak Lanjut (Intervensi, Pendampingan, Pengayaan)',
        'Daftar Cek Kualitas Rubrik REV di bagian akhir',
      ],
    },
    buildPrompts: (v) => {
      const tpList = lines(v, 'tp');
      const profilList = arr(v, 'profil');
      const asesmenList = arr(v, 'komponenAsesmen');
      const L = [
        'BUAT RPP PEMBELAJARAN MENDALAM + ASESMEN LENGKAP (STANDAR PANDUAN MAPEL)',
        `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')} ${str(v, 'kelas')} · ${str(v, 'materi')}`,
        '',
        '─── A. BAGIAN 1: IDENTIFIKASI ───',
        `Mata pelajaran       : ${str(v, 'mapel')}`,
        `Jenjang / Kelas      : ${str(v, 'jenjang')} ${str(v, 'kelas')}`,
        `Materi pokok         : ${str(v, 'materi')}`,
        `Alokasi waktu        : ${num(v, 'pertemuan', 3)} pertemuan × ${str(v, 'alokasi')}`,
        `Karakteristik murid  : ${str(v, 'karakteristik')}`,
        `Dimensi Profil Lulusan: ${profilList.join(', ') || 'Penalaran Kritis, Kolaborasi'}`,
        '',
        '─── B. BAGIAN 2: DESAIN PEMBELAJARAN ───',
        'Tujuan Pembelajaran (jangkar utama, dilarang menyimpang):',
        ...tpList.map((t, i) => `  ${i + 1}. ${t}`),
        `Lintas disiplin ilmu : ${str(v, 'lintasDisiplin') || 'Kaitkan secara organik dengan minimal 1 disiplin relevan'}`,
        `Praktik pedagogis    : ${str(v, 'modelMode')}`,
        `Pemanfaatan digital  : ${str(v, 'pemanfaatanDigital')}`,
        'Kemitraan belajar    : Sertakan peran orang tua, warga sekolah, atau narasumber lokal yang realistis.',
        'Lingkungan belajar   : Rancang ruang fisik, ruang virtual, dan budaya belajar yang aman secara psikologis.',
        '',
        '─── C. BAGIAN 3: PENGALAMAN BELAJAR (PER PERTEMUAN) ───',
        `Susun ${num(v, 'pertemuan', 3)} pertemuan secara rinci. Setiap pertemuan WAJIB memuat 3 tahapan pengalaman belajar Pembelajaran Mendalam:`,
        '  1. MEMAHAMI — membangun pengetahuan esensial, aplikatif, dan nilai/karakter melalui penyelidikan aktif.',
        '  2. MENGAPLIKASI — menerapkan konsep ke situasi autentik/nyata untuk memecahkan masalah atau mencipta karya.',
        '  3. MEREFLEKSI — mengevaluasi proses berpikir (metakognisi), memaknai hasil belajar, dan merencanakan perbaikan diri.',
        'Pada SETIAP tahapan (Memahami, Mengaplikasi, Merefleksi), TANDAI secara eksplisit prinsip Pembelajaran Mendalam yang bekerja:',
        '  • [Berkesadaran] — fokus, regulasi diri, kesadaran tujuan belajar',
        '  • [Bermakna] — terhubung dengan kehidupan nyata & konteks murid',
        '  • [Menggembirakan] — menantang, interaktif, dan membangkitkan rasa ingin tahu',
        '',
        '─── D. BAGIAN 4: ASESMEN & RUBRIK PENILAIAN ───',
        'Sertakan seluruh komponen berikut secara operasional dan siap pakai:',
        ...asesmenList.map((a) => `  • ${a}`),
        '',
        '─── E. LARANGAN & PENGUNCIAN KUALITAS ───',
        '1. Dilarang menempelkan label [Berkesadaran/Bermakna/Menggembirakan] tanpa bukti aktivitas konkret.',
        '2. Dilarang menyamakan rubrik untuk semua pertemuan — pastikan indikator rubrik mengunci TP secara langsung.',
        '3. Sajikan rubrik dalam format tabel Markdown 4 level (Baru Berkembang, Layak, Cakap, Mahir) dengan deskriptor yang dapat diamati (observable).',
        '4. Tutup dokumen dengan tabel "Daftar Cek Kualitas RPP & Asesmen" (centang Ya/Perlu Revisi pada keselarasan TP, prinsip PM, diferensiasi, dan rubrik).',
      ];
      return [{ id: 'main', label: 'Prompt RPP & Asesmen PM (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },

  // 3. ASESMEN PROMPTER
  {
    id: 'asesmen',
    name: 'Asesmen Prompter',
    shortName: 'Asesmen',
    category: 'asesmen',
    categoryLabel: 'Asesmen, LKPD & CBT',
    iconName: 'ClipboardCheck',
    summary: 'Buat prompt kisi-kisi, soal, kunci jawaban, pembahasan, pedoman penskoran, rubrik & remedial siap tempel.',
    subtitle: 'Generator prompt kisi-kisi → naskah soal → kunci + pembahasan + pedoman penskoran + rubrik uraian',
    highlights: [
      '5 jenis: kuis, UH, STS, SAS, dan diagnostik',
      'Komposisi PG, isian, menjodohkan, uraian + level C1–C6',
      'Kunci jawaban + pembahasan + pedoman penskoran otomatis',
      'Rubrik soal uraian + paket remedial & pengayaan',
    ],
    metaTags: ['5 jenis asesmen', 'Level C1–C6', 'Kisi-kisi & Rubrik'],
    sections: [
      {
        title: 'Identitas Asesmen',
        description: 'Tentukan nama asesmen, mata pelajaran, jenjang, kelas, dan materi pokok.',
        fields: [
          { id: 'nama', label: 'Nama Asesmen', kind: 'text', required: true, placeholder: 'cth: Kuis Bilangan Bulat' },
          { id: 'mapel', label: 'Mata Pelajaran', kind: 'text', required: true, placeholder: 'cth: Matematika' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS.filter((o) => o.value !== 'PAUD/TK') },
          { id: 'kelas', label: 'Kelas', kind: 'text', placeholder: 'cth: 7' },
          { id: 'materi', label: 'Materi Pokok', kind: 'text', required: true, colSpan: 2, placeholder: 'cth: Operasi Hitung Bilangan Bulat' },
        ],
      },
      {
        title: 'Jenis & Spesifikasi Soal',
        description: 'Pilih jenis asesmen, jumlah soal, fokus level kognitif Bloom, serta komposisi bentuk soal.',
        fields: [
          {
            id: 'jenis',
            label: 'Jenis Asesmen',
            kind: 'radioCards',
            colSpan: 2,
            options: [
              { value: 'kuis', label: 'Kuis Singkat', description: 'Cek pemahaman cepat setelah 1 submateri (5–10 soal)' },
              { value: 'uh', label: 'Ulangan Harian (UH)', description: 'Evaluasi tuntas 1 bab / lingkup materi (10–20 soal)' },
              { value: 'sts', label: 'Sumatif Tengah Semester (STS)', description: 'Ujian komprehensif pertengahan semester' },
              { value: 'sas', label: 'Sumatif Akhir Semester (SAS)', description: 'Ujian akhir semester lintas beberapa bab' },
              { value: 'diagnostik', label: 'Asesmen Diagnostik', description: 'Pemetaan kesiapan awal & deteksi miskonsepsi' },
            ],
          },
          { id: 'jumlah', label: 'Jumlah Total Soal', kind: 'number', required: true, min: 1, max: 50 },
          {
            id: 'level',
            label: 'Fokus Level Kognitif',
            kind: 'select',
            options: [
              { value: 'seimbang', label: 'Berimbang (C1–C6 merata)' },
              { value: 'lots', label: 'LOTS dominan (C1–C3)' },
              { value: 'mots', label: 'MOTS (C2–C4)' },
              { value: 'hots', label: 'HOTS dominan (C4–C6)' },
            ],
          },
          {
            id: 'komposisi',
            label: 'Komposisi Bentuk Soal (total harus cocok dengan Jumlah Total Soal)',
            kind: 'composition',
            colSpan: 2,
            compositionTargetField: 'jumlah',
            compositionItems: [
              { key: 'pg', label: 'Pilihan Ganda', defaultValue: 7 },
              { key: 'isian', label: 'Isian Singkat', defaultValue: 2 },
              { key: 'jodoh', label: 'Menjodohkan', defaultValue: 0 },
              { key: 'uraian', label: 'Uraian', defaultValue: 1 },
            ],
          },
          {
            id: 'konteks',
            label: 'Konteks Soal',
            kind: 'select',
            colSpan: 2,
            options: [
              { value: 'kontekstual', label: 'Kontekstual — kehidupan sehari-hari murid' },
              { value: 'akademis', label: 'Akademis murni' },
              { value: 'campuran', label: 'Campuran kontekstual & akademis' },
            ],
          },
        ],
      },
      {
        title: 'Jangkar Kurikulum & Keluaran',
        description: 'Soal wajib mengukur TP di bawah ini — AI dilarang keluar dari TP.',
        fields: [
          {
            id: 'tp',
            label: 'Tujuan Pembelajaran (TP)',
            kind: 'textarea',
            required: true,
            colSpan: 2,
            rows: 4,
            placeholder: 'Tulis 1–4 TP, satu baris satu TP. Contoh:\nMenentukan hasil operasi penjumlahan dan pengurangan bilangan bulat\nMemecahkan masalah sehari-hari yang melibatkan bilangan bulat',
          },
          {
            id: 'keluaran',
            label: 'Komponen Keluaran',
            kind: 'checkboxGroup',
            colSpan: 2,
            options: [
              { value: 'kisi', label: 'Tabel Kisi-Kisi', description: 'No, Indikator, Bentuk, Level C1–C6, Kunci' },
              { value: 'naskah', label: 'Naskah Soal Lengkap', description: 'Siap cetak untuk murid' },
              { value: 'kunci', label: 'Kunci Jawaban + Pembahasan', description: 'Langkah penyelesaian singkat 1–3 kalimat' },
              { value: 'skor', label: 'Pedoman Penskoran', description: 'Bobot nilai & rumus konversi 0–100' },
              { value: 'rubrik', label: 'Rubrik Soal Uraian', description: 'Skala 0–4 untuk setiap nomor uraian' },
              { value: 'remedial', label: 'Paket Remedial & Pengayaan', description: '5 soal setara remedial + 1 tugas HOTS pengayaan' },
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
      materi: '',
      jenis: 'kuis',
      jumlah: 10,
      level: 'seimbang',
      konteks: 'kontekstual',
      komposisi: { pg: 7, isian: 2, jodoh: 0, uraian: 1 },
      tp: '',
      keluaran: ['kisi', 'naskah', 'kunci', 'skor', 'rubrik', 'remedial'],
    },
    sampleValues: {
      nama: 'Kuis Bilangan Bulat',
      mapel: 'Matematika',
      jenjang: 'SMP',
      kelas: '7',
      materi: 'Bilangan Bulat',
      jenis: 'kuis',
      jumlah: 10,
      level: 'seimbang',
      konteks: 'kontekstual',
      komposisi: { pg: 7, isian: 2, jodoh: 0, uraian: 1 },
      tp: 'Menentukan hasil operasi penjumlahan dan pengurangan bilangan bulat\nMemecahkan masalah sehari-hari yang melibatkan operasi bilangan bulat',
      keluaran: ['kisi', 'naskah', 'kunci', 'skor', 'rubrik', 'remedial'],
    },
    validate: (v) => {
      const k = (v.komposisi as Record<string, number>) || {};
      const sum = (k.pg || 0) + (k.isian || 0) + (k.jodoh || 0) + (k.uraian || 0);
      const want = num(v, 'jumlah', 1);
      if (sum !== want) {
        return `Total komposisi bentuk soal (${sum}) harus sama dengan Jumlah Total Soal (${want}).`;
      }
      if (!arr(v, 'keluaran').length) {
        return 'Centang minimal 1 komponen keluaran asesmen.';
      }
      return null;
    },
    buildPrompts: (v) => {
      const jenisMap: Record<string, { nama: string; desk: string }> = {
        kuis: { nama: 'Kuis', desk: 'Cek pemahaman singkat 1 submateri' },
        uh: { nama: 'Ulangan Harian (UH)', desk: 'Evaluasi tuntas 1 bab / unit materi' },
        sts: { nama: 'Sumatif Tengah Semester (STS)', desk: 'Evaluasi capaian tengah semester' },
        sas: { nama: 'Sumatif Akhir Semester (SAS)', desk: 'Evaluasi capaian akhir semester' },
        diagnostik: { nama: 'Asesmen Diagnostik', desk: 'Pemetaan kesiapan awal & deteksi miskonsepsi' },
      };
      const levelLbl: Record<string, string> = {
        seimbang: 'Berimbang (C1–C6 merata)',
        lots: 'LOTS dominan (C1–C3)',
        mots: 'MOTS (C2–C4)',
        hots: 'HOTS dominan (C4–C6)',
      };
      const konteksLbl: Record<string, string> = {
        kontekstual: 'Kontekstual — kehidupan sehari-hari murid Indonesia',
        akademis: 'Akademis murni dan konseptual',
        campuran: 'Campuran kontekstual dan akademis',
      };
      const j = jenisMap[str(v, 'jenis', 'kuis')] ?? jenisMap.kuis;
      const k = (v.komposisi as Record<string, number>) || { pg: 7, isian: 2, jodoh: 0, uraian: 1 };
      const komParts: string[] = [];
      if (k.pg) komParts.push(`PG: ${k.pg}`);
      if (k.isian) komParts.push(`Isian singkat: ${k.isian}`);
      if (k.jodoh) komParts.push(`Menjodohkan: ${k.jodoh}`);
      if (k.uraian) komParts.push(`Uraian: ${k.uraian}`);

      const outs = arr(v, 'keluaran');
      const tpList = lines(v, 'tp');
      const identitas = `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')}${str(v, 'kelas') ? ' Kelas ' + str(v, 'kelas') : ''} · ${str(v, 'materi')}`;

      const L: string[] = [
        `BUAT ${j.nama.toUpperCase()}`,
        identitas,
        '',
        '─── A. KONFIGURASI ───',
        `Jenis asesmen   : ${j.nama} (${j.desk})`,
        `Jumlah soal     : ${num(v, 'jumlah', 10)} — ${komParts.join(', ')}`,
        `Fokus level     : ${levelLbl[str(v, 'level', 'seimbang')]}; TANDAI level (C1–C6) pada tiap soal di naskah dan kisi-kisi`,
        `Konteks soal    : ${konteksLbl[str(v, 'konteks', 'kontekstual')]}`,
        '',
        '─── B. JANGKAR KURIKULUM ───',
        'Tujuan Pembelajaran (dari CP/ATP atau Panduan Mapel — JANGAN diubah maknanya, JANGAN menambah materi di luar TP):',
        ...tpList.map((t) => `  - ${t}`),
        '',
      ];

      let secCode = 67; // 'C'
      const nextSec = () => String.fromCharCode(secCode++);

      if (outs.includes('kisi')) {
        L.push(
          `─── ${nextSec()}. KISI-KISI ───`,
          'Buat tabel kisi-kisi dengan kolom: No | Indikator (diturunkan dari TP di atas) | Bentuk soal | Level (C1–C6) | Kunci.',
          `Setiap TP terwakili minimal 1 soal; sebar level kognitif sesuai fokus ${levelLbl[str(v, 'level', 'seimbang')]}.`,
          '',
        );
      }
      if (outs.includes('naskah')) {
        L.push(
          `─── ${nextSec()}. NASKAH SOAL ───`,
          `Tulis soal bernomor 1–${num(v, 'jumlah', 10)} mengikuti kisi-kisi, dengan aturan per bentuk soal:`,
        );
        if (k.pg) L.push(`• PILIHAN GANDA (${k.pg} soal): 4 opsi (A–D), tepat 1 kunci. Pengecoh harus MASUK AKAL — ambil dari miskonsepsi umum murid, bukan asal tulis. Acak posisi kunci, jangan selalu B.`);
        if (k.isian) L.push(`• ISIAN SINGKAT (${k.isian} soal): jawaban pasti berupa angka/frasa pendek; hindari soal yang jawabannya ambigu.`);
        if (k.jodoh) L.push(`• MENJODOHKAN (${k.jodoh} soal): dua kolom seimbang; tambah 1 pengecoh di kolom jawaban bila perlu.`);
        if (k.uraian) L.push(`• URAIAN (${k.uraian} soal): perintah jelas + tunjukkan apa yang dinilai (langkah, alasan, atau kesimpulan).`);
        L.push(`Bahasa Indonesia sederhana sesuai jenjang ${str(v, 'jenjang')}. Setiap soal mengukur TEPAT SATU indikator.`, '');
      }
      if (outs.includes('kunci')) {
        L.push(
          `─── ${nextSec()}. KUNCI JAWABAN + PEMBAHASAN ───`,
          'Kunci tiap soal + pembahasan SINGKAT (1–3 kalimat) yang menunjukkan cara memperoleh jawaban — bukan sekadar huruf kunci.',
          'Untuk uraian, tulis jawaban ideal / langkah penyelesaian lengkap.',
          '',
        );
      }
      if (outs.includes('skor')) {
        L.push(
          `─── ${nextSec()}. PEDOMAN PENSKORAN ───`,
          `PG/isian/menjodohkan: skor 1 bila benar, 0 bila salah. Uraian: skor mengikuti rubrik (maks per soal ${outs.includes('rubrik') ? 'sesuai rubrik di bawah' : '4'}).`,
          'Rumus nilai akhir: (skor diperoleh ÷ skor maksimum) × 100, dibulatkan ke bilangan bulat.',
          '',
        );
      }
      if (outs.includes('rubrik') && k.uraian > 0) {
        L.push(
          `─── ${nextSec()}. RUBRIK SOAL URAIAN ───`,
          'Untuk tiap soal uraian buat tabel rubrik: Skor 4 = jawaban lengkap & tepat + alasan benar; 3 = tepat tapi alasan kurang; 2 = sebagian benar; 1 = ada upaya relevan; 0 = kosong/salah total.',
          '',
        );
      }
      if (outs.includes('remedial')) {
        L.push(
          `─── ${nextSec()}. REMEDIAL & PENGAYAAN ───`,
          'REMEDIAL (untuk peserta didik di bawah KKTP): buat 5 soal SETARA — indikator sama dengan naskah utama, tetapi angka/konteks berbeda; sertakan kunci jawaban; tambah 1 paragraf saran pembelajaran ulang.',
          'PENGAYAAN (untuk peserta didik yang tuntas): buat 1 tugas eksplorasi HOTS yang MEMPERLUAS materi (bukan sekadar soal lebih sulit) + panduan penilaian singkat.',
          '',
        );
      }

      L.push(
        `─── ${nextSec()}. LARANGAN ───`,
        '1. Dilarang membuat soal di luar TP di atas.',
        '2. Dilarang kunci ganda, kunci salah, atau kunci yang tidak cocok dengan pembahasan — HITUNG ULANG setiap jawaban.',
        '3. Dilarang pengecoh yang konyol atau asal tulis.',
        `4. Dilarang soal hafalan yang sebenarnya bisa dibuat ${str(v, 'konteks') === 'akademis' ? 'konseptual' : 'kontekstual'}.`,
        '5. Dilarang bahasa berbelit — satu soal, satu makna.',
      );

      return [{ id: 'main', label: 'Prompt Asesmen Lengkap (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },

  // 4. LKPD PROMPTER
  {
    id: 'lkpd',
    name: 'LKPD Prompter',
    shortName: 'LKPD',
    category: 'asesmen',
    categoryLabel: 'Asesmen, LKPD & CBT',
    iconName: 'FileSpreadsheet',
    summary: 'Buat prompt Lembar Kerja Peserta Didik terstruktur per model pembelajaran, siap cetak A4.',
    subtitle: 'Generator prompt LKPD berbasis sintaks 5M, PBL, Discovery, Inkuiri, atau PjBL dengan kunci terpisah',
    highlights: [
      '5 model: Saintifik 5M, PBL, Discovery, Inkuiri, PjBL',
      'Fase aktivitas otomatis + pertanyaan panduan bertahap',
      'Kunci jawaban & pedoman skor guru dipisahkan',
      'Berjangkar TP, tata letak ramah cetak A4',
    ],
    metaTags: ['5 model sintaks', 'Kunci guru terpisah', 'Siap cetak A4'],
    sections: [
      {
        title: 'Identitas LKPD',
        description: 'Tentukan judul lembar kerja, mata pelajaran, jenjang, dan durasi pengerjaan.',
        fields: [
          { id: 'nama', label: 'Judul LKPD', kind: 'text', required: true, placeholder: 'cth: LKPD Menyelidiki Perubahan Wujud Zat' },
          { id: 'mapel', label: 'Mata Pelajaran', kind: 'text', required: true, placeholder: 'cth: IPA / IPAS' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS.filter((o) => o.value !== 'PAUD/TK') },
          { id: 'kelas', label: 'Kelas', kind: 'text', placeholder: 'cth: Kelas 4 / Fase B' },
          { id: 'materi', label: 'Materi Pokok', kind: 'text', required: true, placeholder: 'cth: Perubahan Wujud Zat (Mencair, Membeku, Menguap)' },
          { id: 'modeKerja', label: 'Mode Pengerjaan', kind: 'select', options: [
            { value: 'Kelompok kecil (3–4 murid)', label: 'Kelompok kecil (3–4 murid)' },
            { value: 'Berpasangan (2 murid)', label: 'Berpasangan (2 murid)' },
            { value: 'Mandiri (individu)', label: 'Mandiri (individu)' },
          ]},
        ],
      },
      {
        title: 'Model Pembelajaran & Aktivitas',
        description: 'Fase LKPD akan diturunkan otomatis mengikuti sintaks model yang dipilih.',
        fields: [
          {
            id: 'model',
            label: 'Model Pembelajaran',
            kind: 'radioCards',
            colSpan: 2,
            options: [
              { value: '5m', label: 'Saintifik 5M', description: 'Mengamati → Menanya → Mengumpulkan Info → Menalar → Mengomunikasikan' },
              { value: 'pbl', label: 'Problem Based Learning (PBL)', description: 'Orientasi Masalah → Organisasi Belajar → Penyelidikan → Karya → Evaluasi' },
              { value: 'discovery', label: 'Discovery Learning', description: 'Stimulasi → Identifikasi → Pengumpulan Data → Pengolahan → Pembuktian → Simpulan' },
              { value: 'inkuiri', label: 'Inkuiri Terbimbing', description: 'Fenomena → Rumusan Masalah → Hipotesis → Eksperimen → Analisis → Kesimpulan' },
              { value: 'pjbl', label: 'Project Based Learning (PjBL)', description: 'Pertanyaan Mendasar → Desain Proyek → Jadwal → Pembuatan → Uji & Presentasi' },
            ],
          },
          { id: 'alatBahan', label: 'Alat & Bahan yang Tersedia (opsional)', kind: 'text', colSpan: 2, placeholder: 'cth: Es batu, gelas plastik bening, sendok, lilin/air hangat, lembar pengamatan' },
        ],
      },
      {
        title: 'Jangkar TP & Lampiran Guru',
        description: 'Pastikan seluruh pertanyaan panduan mengarah ke TP.',
        fields: [
          { id: 'tp', label: 'Tujuan Pembelajaran (TP)', kind: 'textarea', required: true, colSpan: 2, rows: 3, placeholder: 'Satu baris satu TP.' },
          {
            id: 'opsi',
            label: 'Opsi Tambahan',
            kind: 'checkboxGroup',
            colSpan: 2,
            options: [
              { value: 'tabel', label: 'Tabel Pengamatan / Kolom Isian Kosong', description: 'Ruang kerja terstruktur bagi murid' },
              { value: 'refleksi', label: 'Pojok Refleksi Diri Murid', description: '2–3 pertanyaan metakognisi di akhir LKPD' },
              { value: 'kunciGuru', label: 'Lampiran Kunci & Pedoman Skor (Halaman Guru)', description: 'Terpisah dari lembar murid agar siap fotokopi' },
            ],
          },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      mapel: '',
      jenjang: 'SD',
      kelas: '',
      materi: '',
      modeKerja: 'Kelompok kecil (3–4 murid)',
      model: 'discovery',
      alatBahan: '',
      tp: '',
      opsi: ['tabel', 'refleksi', 'kunciGuru'],
    },
    sampleValues: {
      nama: 'LKPD Menyelidiki Perubahan Wujud Zat di Dapur',
      mapel: 'IPAS',
      jenjang: 'SD',
      kelas: 'Kelas 4',
      materi: 'Perubahan Wujud Zat (Mencair, Membeku, Menguap)',
      modeKerja: 'Kelompok kecil (3–4 murid)',
      model: 'discovery',
      alatBahan: 'Es batu, 2 gelas bening, air hangat, cermin kecil, stopwatch/jam',
      tp: 'Mengidentifikasi perubahan wujud zat cair, padat, dan gas melalui percobaan sederhana\nMenjelaskan pengaruh kalor terhadap perubahan wujud zat dalam kehidupan sehari-hari',
      opsi: ['tabel', 'refleksi', 'kunciGuru'],
    },
    buildPrompts: (v) => {
      const sintaksMap: Record<string, { nama: string; fase: string[] }> = {
        '5m': {
          nama: 'Saintifik 5M',
          fase: ['1. Mengamati (stimulus fenomena nyata)', '2. Menanya (merumuskan pertanyaan kunci)', '3. Mengumpulkan Informasi / Mencoba', '4. Menalar / Mengasosiasi data', '5. Mengomunikasikan simpulan'],
        },
        pbl: {
          nama: 'Problem Based Learning (PBL)',
          fase: ['1. Orientasi Masalah Kontekstual', '2. Mengorganisasi Tugas & Peran Belajar', '3. Membimbing Penyelidikan Mandiri/Kelompok', '4. Mengembangkan & Menyajikan Solusi', '5. Menganalisis & Mengevaluasi Pemecahan Masalah'],
        },
        discovery: {
          nama: 'Discovery Learning',
          fase: ['1. Pemberian Rangsangan (Stimulation)', '2. Identifikasi Masalah (Problem Statement)', '3. Pengumpulan Data (Data Collection)', '4. Pengolahan Data (Data Processing)', '5. Pembuktian (Verification)', '6. Menarik Simpulan (Generalization)'],
        },
        inkuiri: {
          nama: 'Inkuiri Terbimbing',
          fase: ['1. Eksplorasi Fenomena', '2. Merumuskan Pertanyaan Penelitian', '3. Menyusun Hipotesis Awal', '4. Eksperimen & Pencatatan Bukti', '5. Analisis Data & Pembuktian Hipotesis', '6. Kesimpulan Ilmiah'],
        },
        pjbl: {
          nama: 'Project Based Learning (PjBL)',
          fase: ['1. Pertanyaan Mendasar & Konteks Proyek', '2. Merancang Sketsa & Spesifikasi Produk', '3. Menyusun Linimasa & Pembagian Tugas', '4. Eksekusi & Log Kemajuan', '5. Uji Coba, Presentasi & Evaluasi Karya'],
        },
      };
      const m = sintaksMap[str(v, 'model', 'discovery')] ?? sintaksMap.discovery;
      const opsi = arr(v, 'opsi');
      const tpList = lines(v, 'tp');

      const L = [
        `BUAT LKPD TERSTRUKTUR (${m.nama.toUpperCase()}) — SIAP CETAK A4`,
        `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')} ${str(v, 'kelas')} · ${str(v, 'materi')}`,
        '',
        '─── A. KONFIGURASI LKPD ───',
        `Model pembelajaran : ${m.nama}`,
        `Mode pengerjaan    : ${str(v, 'modeKerja')}`,
        `Alat & bahan       : ${str(v, 'alatBahan') || 'Gunakan alat/bahan sederhana yang mudah ditemukan di sekolah'}`,
        'Format cetak       : Dirancang rapi untuk kertas A4 (kotak identitas nama/kelompok, petunjuk jelas, ruang tulis memadai).',
        '',
        '─── B. JANGKAR KURIKULUM ───',
        'Tujuan Pembelajaran (seluruh langkah LKPD wajib bermuara ke TP ini):',
        ...tpList.map((t) => `  - ${t}`),
        '',
        '─── C. BAGIAN LEMBAR MURID ───',
        '1. Header LKPD (Judul, Identitas Murid/Kelompok, Kelas, Tanggal, Tujuan Belajar versi bahasa murid, Petunjuk Kerja).',
        '2. Pemantik singkat (studi kasus/gambar deskriptif/fenomena sehari-hari 3–5 kalimat).',
        `3. Rangkaian Aktivitas Mengikuti Sintaks ${m.nama}:`,
        ...m.fase.map((f) => `   • ${f} — sertakan perintah kerja konkret + 2–3 pertanyaan panduan bertahap dari mudah ke HOTS.`),
        ...(opsi.includes('tabel') ? ['4. Sediakan tabel pengamatan atau bagan isian kosong dengan kolom yang jelas dan siap diisi murid.'] : []),
        ...(opsi.includes('refleksi') ? ['5. Pojok Refleksi Murid: "Hal baru yang kupahami", "Bagian yang masih membingungkan", "Penerapannya di rumah".'] : []),
        '',
        ...(opsi.includes('kunciGuru')
          ? [
              '─── D. LAMPIRAN KHUSUS GURU (TERPISAH) ───',
              'Pisahkan dengan garis batas jelas "=== HALAMAN GURU ===".',
              '• Kunci jawaban / ekspektasi respons ideal tiap fase aktivitas.',
              '• Pedoman penskoran & rubrik penilaian proses/produk (skala 1–4 + rumus nilai akhir).',
              '• Antisipasi kesulitan umum murid & tips fasilitasi guru.',
              '',
            ]
          : []),
        '─── E. LARANGAN ───',
        '1. Dilarang membuat LKPD yang hanya berisi deretan soal pilihan ganda tanpa proses penyelidikan.',
        '2. Dilarang menaruh kunci jawaban menyatu di halaman lembar murid.',
        '3. Gunakan kalimat instruksi aktif, ramah usia ' + str(v, 'jenjang') + ', dan bebas istilah berbelit.',
      ];
      return [{ id: 'main', label: 'Prompt LKPD Lengkap (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },

  // 5. BAHAN AJAR PROMPTER
  {
    id: 'bahan-ajar',
    name: 'Bahan Ajar Prompter',
    shortName: 'Bahan Ajar',
    category: 'perencanaan',
    categoryLabel: 'Perencanaan & Bahan Ajar',
    iconName: 'BookOpen',
    summary: 'Buat prompt bahan ajar mendalam per pertemuan berbasis Taksonomi SOLO (Dasar → Relasional → Extended Abstract).',
    subtitle: 'Template lengkap: Pemantik, Peta Pikiran, Konteks, SOLO Taxonomy, Eksplorasi 1&2, Tantangan Kreatif & Refleksi Karakter',
    highlights: [
      'Struktur Pemantik, Peta Pikiran, dan Konteks autentik',
      'Materi bertingkat: Dasar → Relasional → Extended Abstract (SOLO)',
      'Eksplorasi 1 & 2, Tantangan Kreatif, Refleksi Karakter',
      'Berjangkar TP, anti copy-paste antar pertemuan',
    ],
    metaTags: ['Taksonomi SOLO', 'Eksplorasi 1 & 2', 'Anti copy-paste'],
    sections: [
      {
        title: 'Identitas Bahan Ajar',
        description: 'Tentukan topik, jenjang, pertemuan ke-berapa, serta konteks lokal murid.',
        fields: [
          { id: 'nama', label: 'Judul Bahan Ajar', kind: 'text', required: true, placeholder: 'cth: Energi Terbarukan dari Angin & Surya' },
          { id: 'mapel', label: 'Mata Pelajaran', kind: 'text', required: true, placeholder: 'cth: Fisika / IPAS' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS.filter((o) => o.value !== 'PAUD/TK') },
          { id: 'kelas', label: 'Kelas', kind: 'text', placeholder: 'cth: Kelas 10 / Fase E' },
          { id: 'pertemuanKe', label: 'Pertemuan ke- / Total', kind: 'text', placeholder: 'cth: Pertemuan 1 dari 3' },
          { id: 'gayaBahasa', label: 'Gaya Penulisan', kind: 'select', options: [
            { value: 'Komunikatif, hangat, menyapa murid secara langsung', label: 'Komunikatif & menyapa murid' },
            { value: 'Semi-akademis sistematis dengan analogi nyata', label: 'Semi-akademis dengan analogi' },
            { value: 'Eksploratif seperti majalah sains populer', label: 'Eksploratif ala majalah edukasi' },
          ]},
          { id: 'konteksLokal', label: 'Konteks Nyata / Budaya Lokal', kind: 'text', colSpan: 2, placeholder: 'cth: Tagihan listrik rumah tangga, PLTS atap sekolah, kincir air desa' },
        ],
      },
      {
        title: 'Jangkar TP & Fokus Bab',
        description: 'Isi TP khusus pertemuan ini agar tidak tumpang tindih dengan pertemuan lain.',
        fields: [
          { id: 'tp', label: 'Tujuan Pembelajaran Pertemuan Ini', kind: 'textarea', required: true, colSpan: 2, rows: 3, placeholder: 'Tulis 1–3 TP khusus pertemuan ini.' },
          { id: 'materiSebelumnya', label: 'Batas Materi Pertemuan Sebelumnya / Berikutnya (opsional)', kind: 'text', colSpan: 2, placeholder: 'cth: Pertemuan sebelumnya membahas bentuk energi; pertemuan ini fokus efisiensi & konversi energi terbarukan' },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      mapel: '',
      jenjang: 'SMA',
      kelas: '',
      pertemuanKe: 'Pertemuan 1 dari 2',
      gayaBahasa: 'Komunikatif, hangat, menyapa murid secara langsung',
      konteksLokal: '',
      tp: '',
      materiSebelumnya: '',
    },
    sampleValues: {
      nama: 'Energi Terbarukan: Dari Cahaya Matahari ke Listrik Rumah',
      mapel: 'Fisika',
      jenjang: 'SMA',
      kelas: 'Kelas 10 / Fase E',
      pertemuanKe: 'Pertemuan 2 dari 3',
      gayaBahasa: 'Eksploratif seperti majalah sains populer',
      konteksLokal: 'Penggunaan panel surya di atap rumah dan perhitungan tarif listrik kWh di Indonesia',
      tp: 'Menganalisis prinsip kerja konversi energi surya dan faktor yang memengaruhi efisiensinya\nMerancang usulan penghematan dan transisi energi terbarukan sederhana untuk rumah tangga',
      materiSebelumnya: 'Pertemuan 1 membahas hukum kekekalan energi; pertemuan 3 akan membahas audit energi sekolah',
    },
    buildPrompts: (v) => {
      const tpList = lines(v, 'tp');
      const L = [
        'BUAT BAHAN AJAR MENDALAM PER PERTEMUAN (BERBASIS TAKSONOMI SOLO)',
        `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')} ${str(v, 'kelas')} · ${str(v, 'pertemuanKe')}`,
        '',
        '─── A. KONFIGURASI ───',
        `Gaya bahasa       : ${str(v, 'gayaBahasa')}`,
        `Konteks autentik  : ${str(v, 'konteksLokal') || 'Kehidupan nyata pelajar Indonesia'}`,
        `Batas pertemuan   : ${str(v, 'materiSebelumnya') || 'Fokus eksklusif pada pertemuan ini, anti pengulangan antar pertemuan'}`,
        '',
        '─── B. JANGKAR KURIKULUM ───',
        'Tujuan Pembelajaran (seluruh bagian bahan ajar wajib mengunci TP ini):',
        ...tpList.map((t) => `  - ${t}`),
        '',
        '─── C. STRUKTUR TEMPLATE WAJIB (9 BAGIAN BERURUTAN) ───',
        '1. PEMANTIK — Fenomena konkret/dilema 1 paragraf + 2 pertanyaan pemicu rasa ingin tahu.',
        '2. PETA PIKIRAN (MIND MAP TEKSTUAL) — Skema hierarki konsep inti agar murid melihat gambaran utuh sebelum membaca detail.',
        '3. KONTEKS NYATA — Jembatan mengapa konsep ini penting dalam kehidupan sehari-hari atau budaya lokal.',
        '4. MATERI DASAR (SOLO: Unistruktural → Multistruktural) — Definisi inti, fakta kunci, istilah penting, contoh paling jelas.',
        '5. MATERI RELASIONAL (SOLO: Relational) — Menghubungkan antar konsep, sebab-akibat, perbandingan, dan analisis kasus nyata.',
        '6. EXTENDED ABSTRACT (SOLO: Transfer & Generalisasi) — Membawa konsep ke konteks baru, prediksi masa depan, atau solusi lintas bidang.',
        '7. EKSPLORASI 1 & EKSPLORASI 2:',
        '   • Eksplorasi 1 (Terbimbing): analisis data/contoh singkat dengan 3 pertanyaan bertahap.',
        '   • Eksplorasi 2 (Mandiri/Kontekstual): pengamatan langsung di lingkungan sekitar murid.',
        '8. TANTANGAN KREATIF — 1 mini-proyek atau studi kasus terbuka yang menghasilkan karya/argumen orisinal.',
        '9. REFLEKSI KARAKTER & GLOSARIUM — 3 pertanyaan refleksi nilai/karakter + 5 istilah kunci ringkas.',
        '',
        '─── D. LARANGAN ───',
        '1. Dilarang menulis definisi kering seperti kamus tanpa contoh konkret.',
        '2. Dilarang melompati jenjang SOLO — pastikan ada peningkatan kedalaman yang terasa dari Dasar → Relasional → Extended Abstract.',
        '3. Dilarang copy-paste struktur kalimat berulang dari materi lain.',
      ];
      return [{ id: 'main', label: 'Prompt Bahan Ajar SOLO (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },

  // 6. PAUD CERIA PROMPTER
  {
    id: 'paud-ceria',
    name: 'PAUD Ceria Prompter',
    shortName: 'PAUD Ceria',
    category: 'perencanaan',
    categoryLabel: 'Perencanaan & Bahan Ajar',
    iconName: 'Sun',
    summary: 'Satu prompt = satu paket tema PAUD lengkap: cerita bergambar, kartu kosakata, lagu anak, lembar aktivitas & RPPH singkat.',
    subtitle: 'Paket bahan ajar tematik PAUD/TK ramah usia 3–6 tahun lengkap dengan prompt ilustrasi Inggris (no text)',
    highlights: [
      '5 komponen paket lengkap, bisa dipilih sesuai kebutuhan',
      'Prompt ilustrasi per halaman & kartu (Inggris, no text)',
      'Lagu anak + panduan gerakan motorik',
      'Lembar aktivitas mewarnai/mencocokkan + RPPH singkat',
    ],
    metaTags: ['5 komponen paket', 'Usia 3–6 tahun', '2 Prompt: Paket + Ilustrasi'],
    sections: [
      {
        title: 'Identitas Tema PAUD',
        description: 'Tentukan tema, subtema, kelompok usia, serta karakter utama anak.',
        fields: [
          { id: 'nama', label: 'Tema / Subtema', kind: 'text', required: true, placeholder: 'cth: Aku Suka Buah Nusantara (Mangga & Pisang)' },
          { id: 'usia', label: 'Kelompok Usia', kind: 'select', options: [
            { value: 'KB (3–4 tahun)', label: 'Kelompok Bermain (3–4 tahun)' },
            { value: 'TK A (4–5 tahun)', label: 'TK A (4–5 tahun)' },
            { value: 'TK B (5–6 tahun)', label: 'TK B (5–6 tahun)' },
          ]},
          { id: 'tokoh', label: 'Nama & Ciri Tokoh Utama', kind: 'text', placeholder: 'cth: Lala (anak 5 tahun berbaju kuning ceria) dan Koko si kucing oranye' },
          { id: 'gayaVisual', label: 'Gaya Ilustrasi', kind: 'select', options: [
            { value: 'Warm watercolor storybook illustration, soft pastel colors', label: 'Cat Air Buku Cerita (Hangat & Lembut)' },
            { value: 'Flat vector children book art, cheerful rounded shapes', label: 'Vektor Datar Ceria & Bersih' },
            { value: 'Soft colored pencil & crayon picture book illustration', label: 'Pensil Warna & Krayon Ramah Anak' },
          ]},
          { id: 'nilai', label: 'Nilai / Pembiasaan yang Ditanamkan', kind: 'text', colSpan: 2, placeholder: 'cth: Bersyukur, makan makanan sehat, berbagi dengan teman' },
        ],
      },
      {
        title: 'Pilih Komponen Paket',
        description: 'Pilih seluruh komponen atau hanya bagian yang ingin dibuat hari ini.',
        fields: [
          {
            id: 'komponen',
            label: 'Komponen Paket PAUD Ceria',
            kind: 'checkboxGroup',
            colSpan: 2,
            options: [
              { value: 'cerita', label: 'Cerita Bergambar (6 Halaman)', description: 'Kalimat pendek 1–2 baris per halaman, interaktif saat dibacakan' },
              { value: 'kartu', label: '8 Kartu Kosakata (Flashcard)', description: 'Kata, suku kata, bunyi awal, dan deskripsi visual' },
              { value: 'lagu', label: 'Lagu Anak + Gerakan', description: 'Lirik ceria nada familiar (Balonku/Pelangi) + panduan gerak tubuh' },
              { value: 'aktivitas', label: 'Lembar Aktivitas (Mewarnai & Mencocokkan)', description: 'Instruksi kegiatan motorik halus & pra-numerasi' },
              { value: 'rpph', label: 'RPPH Singkat 1 Hari', description: 'Alur pembukaan, 3 ragam main, dan asesmen observasi' },
            ],
          },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      usia: 'TK A (4–5 tahun)',
      tokoh: 'Rara (anak Indonesia usia 4 tahun berambut ikal dan baju hijau cerah)',
      gayaVisual: 'Warm watercolor storybook illustration, soft pastel colors',
      nilai: 'Bersyukur, rasa ingin tahu, dan gemar berbagi',
      komponen: ['cerita', 'kartu', 'lagu', 'aktivitas', 'rpph'],
    },
    sampleValues: {
      nama: 'Buah Nusantara yang Segar (Mangga, Pisang, Pepaya)',
      usia: 'TK A (4–5 tahun)',
      tokoh: 'Lala (anak perempuan Indonesia 5 tahun berbaju kuning ceria) dan Bimo (anak laki-laki berbaju biru)',
      gayaVisual: 'Warm watercolor storybook illustration, soft pastel colors',
      nilai: 'Bersyukur atas ciptaan Tuhan, gemar makan buah sehat, dan berbagi bersama teman',
      komponen: ['cerita', 'kartu', 'lagu', 'aktivitas', 'rpph'],
    },
    validate: (v) => (!arr(v, 'komponen').length ? 'Pilih minimal 1 komponen paket PAUD Ceria.' : null),
    buildPrompts: (v) => {
      const comps = arr(v, 'komponen');
      const chatLines = [
        'BUAT PAKET TEMA PAUD CERIA (SIAP PAKAI DI KELAS)',
        `Tema: ${str(v, 'nama')} · Usia: ${str(v, 'usia')}`,
        '',
        '─── A. KONFIGURASI ANAK USIA DINI ───',
        `Kelompok usia   : ${str(v, 'usia')}`,
        `Tokoh konsisten : ${str(v, 'tokoh')}`,
        `Nilai pembiasaan: ${str(v, 'nilai')}`,
        'Prinsip bahasa  : Kalimat sangat pendek, konkret, ceria, banyak bunyi tiruan/interaksi, tanpa ceramah panjang.',
        '',
        '─── B. KOMPONEN PAKET YANG DIMINTA ───',
      ];
      if (comps.includes('cerita')) {
        chatLines.push('1. CERITA BERGAMBAR (6 HALAMAN): tiap halaman maks 2–3 kalimat pendek + 1 pertanyaan interaktif guru ("Coba tebak..."). Akhir hangat dan gembira.');
      }
      if (comps.includes('kartu')) {
        chatLines.push('2. KARTU KOSAKATA (8 KARTU): tabel berisi Nomor | Kata | Pemenggalan Suku Kata | Pertanyaan Pemantik Guru | Deskripsi Gambar Kartu.');
      }
      if (comps.includes('lagu')) {
        chatLines.push('3. LAGU ANAK + GERAKAN: 2 bait lirik ceria memakai nada lagu anak Indonesia yang sangat familiar (sebutkan nadanya, mis. Nada "Pelangi-Pelangi") lengkap dengan petunjuk gerakan tangan/badan tiap baris.');
      }
      if (comps.includes('aktivitas')) {
        chatLines.push('4. LEMBAR AKTIVITAS: 1 aktivitas mewarnai berpola + 1 aktivitas mencocokkan/menghitung 1–5 + 1 aktivitas kolase/gunting-tempel aman.');
      }
      if (comps.includes('rpph')) {
        chatLines.push('5. RPPH SINGKAT (1 HARI): Tujuan bermain, alat/bahan ramah anak, Pembukaan (15 mnt), Inti 3 ragam main (60 mnt), Penutup & Recalling (15 mnt), serta ceklis observasi 3 indikator.');
      }
      chatLines.push(
        '',
        '─── C. LARANGAN ───',
        '1. Dilarang memakai kata abstrak atau kalimat menggurui.',
        '2. Dilarang konflik menakutkan, kekerasan, atau hukuman.',
        '3. Semua aktivitas wajib ramah perkembangan motorik usia ' + str(v, 'usia') + '.',
      );

      const imagePrompt = [
        `Children's picture book illustration set for Indonesian early childhood theme: "${str(v, 'nama')}".`,
        `Main character consistency lock: ${str(v, 'tokoh')}, friendly expressive face, culturally authentic Indonesian setting.`,
        `Art style: ${str(v, 'gayaVisual')}, clean bright natural lighting, gentle rounded shapes, high clarity, child-friendly composition.`,
        `Create visual scenes matching the story pages and vocabulary flashcards on clean soft cream background.`,
        'STRICT CONSTRAINTS: NO text, NO letters, NO words, NO numbers, NO watermarks, NO speech bubbles inside the image.',
      ].join('\n');

      return [
        { id: 'chat', label: 'Prompt 1: Paket Tema PAUD (AI Chat)', targetType: 'chat', content: chatLines.join('\n') },
        { id: 'image', label: 'Prompt 2: Ilustrasi Buku & Kartu (AI Gambar)', targetType: 'image', content: imagePrompt },
      ];
    },
  },
];
