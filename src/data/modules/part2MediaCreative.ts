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

export const PART2_MEDIA_CREATIVE_MODULES: PrompterModule[] = [
  // 7. MPI PROMPTER
  {
    id: 'mpi',
    name: 'MPI Prompter',
    shortName: 'MPI',
    category: 'media',
    categoryLabel: 'Media, Visual & Slide',
    iconName: 'MonitorPlay',
    summary: 'Buat prompt media pembelajaran interaktif: petualangan, game, simulasi, kuis, cerita, komik, dan lainnya.',
    subtitle: 'Generator prompt Media Pembelajaran Interaktif (MPI) responsif HP, laptop, hingga Papan Interaktif Digital / TV 52"',
    highlights: [
      '8 jenis MPI & 5 bentuk luaran (HTML tunggal, React, Slide)',
      'Desain & ukuran tombol otomatis menyesuaikan usia PAUD–SMK',
      'Syarat multi-perangkat: HP, laptop, PID/TV 52 inci',
      'Kirim prompt ke 10 AI web atau jalankan langsung',
    ],
    metaTags: ['8 jenis MPI', '5 bentuk luaran', 'HP · Laptop · PID 52"'],
    sections: [
      {
        title: 'Identitas MPI',
        description: 'Tentukan judul media, mata pelajaran, jenjang, dan topik pembelajaran.',
        fields: [
          { id: 'nama', label: 'Judul MPI', kind: 'text', required: true, placeholder: 'cth: Petualangan Tata Surya Interaktif' },
          { id: 'mapel', label: 'Mata Pelajaran', kind: 'text', required: true, placeholder: 'cth: IPA / Matematika' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS },
          { id: 'kelas', label: 'Kelas', kind: 'text', placeholder: 'cth: Kelas 6' },
          { id: 'materi', label: 'Materi Pokok', kind: 'text', required: true, colSpan: 2, placeholder: 'cth: Planet-planet Tata Surya dan Gerak Revolusi' },
        ],
      },
      {
        title: 'Jenis MPI & Bentuk Luaran',
        description: 'Pilih format pengalaman interaktif dan bentuk file hasil yang diinginkan.',
        fields: [
          {
            id: 'jenisMpi',
            label: 'Jenis Media Interaktif (8 pilihan)',
            kind: 'radioCards',
            colSpan: 2,
            options: [
              { value: 'Petualangan Interaktif (Branching Adventure)', label: 'Petualangan', description: 'Alur misi bertahap dengan pilihan keputusan murid' },
              { value: 'Game Edukasi Interaktif', label: 'Game Edukasi', description: 'Tantangan skor, bintang, dan umpan balik instan' },
              { value: 'Simulasi / Lab Virtual', label: 'Simulasi', description: 'Manipulasi variabel langsung dengan visual real-time' },
              { value: 'Kuis Interaktif & Flashcard', label: 'Kuis Interaktif', description: 'Latihan berjenjang dengan pembahasan instan' },
              { value: 'Cerita Interaktif Bergambar', label: 'Cerita Interaktif', description: 'Narasi klik-dan-jelajah dengan mini-aktivitas' },
              { value: 'Komik Edukasi Digital', label: 'Komik Digital', description: 'Panel cerita visual dengan dialog interaktif' },
              { value: 'Eksplorasi Peta / Infografis Klik', label: 'Eksplorasi Visual', description: 'Hotspot interaktif pada diagram/peta materi' },
              { value: 'Kartu Pintar & Drag-and-Drop', label: 'Drag & Drop', description: 'Klasifikasi, menjodohkan, dan menyusun urutan' },
            ],
          },
          {
            id: 'luaran',
            label: 'Bentuk Luaran (5 pilihan)',
            kind: 'select',
            options: [
              { value: '1 File HTML Mandiri (HTML + CSS + JS inline, langsung klik buka offline tanpa internet)', label: '1 File HTML Offline (Langsung Klik Buka)' },
              { value: 'Aplikasi Web React + Tailwind modern', label: 'Aplikasi Web React + Tailwind' },
              { value: 'Storyboard & Naskah Lengkap untuk Canva / Genially / PowerPoint Interaktif', label: 'Storyboard Canva / PPT Interaktif' },
              { value: 'Paket SCORM / Web LMS (Moodle / Google Sites embed)', label: 'Embed Google Sites / LMS' },
              { value: 'Spesifikasi Blueprint & Alur Layar Lengkap', label: 'Blueprint & Wireframe Layar' },
            ],
          },
          {
            id: 'perangkat',
            label: 'Target Layar & Perangkat',
            kind: 'select',
            options: [
              { value: 'Multi-perangkat penuh: HP potret/lanskap, Laptop, dan Papan Interaktif Digital (PID) / TV 52"', label: 'Semua: HP + Laptop + PID/TV 52"' },
              { value: 'Fokus Papan Interaktif Digital (PID) / Proyektor Kelas', label: 'Fokus PID / Layar Kelas Besar' },
              { value: 'Fokus HP Murid (Mobile-first sentuh)', label: 'Fokus HP Murid (Mobile-first)' },
            ],
          },
        ],
      },
      {
        title: 'Jangkar TP & Fitur Interaktif',
        description: 'Kunci tujuan pembelajaran dan fitur aksesibilitas kelas.',
        fields: [
          { id: 'tp', label: 'Tujuan Pembelajaran (TP)', kind: 'textarea', required: true, colSpan: 2, rows: 3, placeholder: 'Tulis 1–3 TP yang harus dicapai lewat MPI ini.' },
          {
            id: 'fitur',
            label: 'Fitur Wajib MPI',
            kind: 'checkboxGroup',
            colSpan: 2,
            options: [
              { value: 'Audio efek lembut (Web Audio API tanpa file eksternal) + tombol mute', label: 'Efek Suara Web Audio + Mute', description: 'Umpan balik klik, benar, salah tanpa aset rusak' },
              { value: 'Mode layar penuh (Fullscreen) untuk PID/TV kelas', label: 'Tombol Layar Penuh (Fullscreen)', description: 'Ideal saat ditampilkan di kelas' },
              { value: 'Navigasi jelas: Beranda, Tujuan, Materi, Aktivitas, Evaluasi', label: 'Menu Navigasi 5 Bagian', description: 'Struktur baku media pembelajaran' },
              { value: 'Umpan balik edukatif setiap jawaban benar/salah + rekap skor akhir', label: 'Umpan Balik & Rekap Skor', description: 'Membantu murid belajar dari kesalahan' },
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
      jenisMpi: 'Simulasi / Lab Virtual',
      luaran: '1 File HTML Mandiri (HTML + CSS + JS inline, langsung klik buka offline tanpa internet)',
      perangkat: 'Multi-perangkat penuh: HP potret/lanskap, Laptop, dan Papan Interaktif Digital (PID) / TV 52"',
      tp: '',
      fitur: [
        'Audio efek lembut (Web Audio API tanpa file eksternal) + tombol mute',
        'Mode layar penuh (Fullscreen) untuk PID/TV kelas',
        'Navigasi jelas: Beranda, Tujuan, Materi, Aktivitas, Evaluasi',
        'Umpan balik edukatif setiap jawaban benar/salah + rekap skor akhir',
      ],
    },
    sampleValues: {
      nama: 'Laboratorium Virtual Rangkaian Listrik Seri & Paralel',
      mapel: 'IPAS',
      jenjang: 'SD',
      kelas: 'Kelas 6',
      materi: 'Rangkaian Listrik Sederhana (Seri dan Paralel)',
      jenisMpi: 'Simulasi / Lab Virtual',
      luaran: '1 File HTML Mandiri (HTML + CSS + JS inline, langsung klik buka offline tanpa internet)',
      perangkat: 'Multi-perangkat penuh: HP potret/lanskap, Laptop, dan Papan Interaktif Digital (PID) / TV 52"',
      tp: 'Membedakan susunan komponen pada rangkaian listrik seri dan paralel\nMemprediksi nyala lampu ketika salah satu sakelar dibuka atau lampu dilepas',
      fitur: [
        'Audio efek lembut (Web Audio API tanpa file eksternal) + tombol mute',
        'Mode layar penuh (Fullscreen) untuk PID/TV kelas',
        'Navigasi jelas: Beranda, Tujuan, Materi, Aktivitas, Evaluasi',
        'Umpan balik edukatif setiap jawaban benar/salah + rekap skor akhir',
      ],
    },
    buildPrompts: (v) => {
      const tpList = lines(v, 'tp');
      const fiturList = arr(v, 'fitur');
      const L = [
        'BUAT MEDIA PEMBELAJARAN INTERAKTIF (MPI)',
        `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')} ${str(v, 'kelas')} · ${str(v, 'materi')}`,
        '',
        '─── A. SPESIFIKASI MEDIA ───',
        `Jenis MPI        : ${str(v, 'jenisMpi')}`,
        `Bentuk luaran    : ${str(v, 'luaran')}`,
        `Target perangkat : ${str(v, 'perangkat')}`,
        `Penyesuaian usia : Desain tipografi, kontras warna, kosakata, dan ukuran tombol sentuh (min 48×48px) wajib sesuai jenjang ${str(v, 'jenjang')}.`,
        '',
        '─── B. JANGKAR KURIKULUM ───',
        'Tujuan Pembelajaran (seluruh interaksi wajib mengarah pada pencapaian TP):',
        ...tpList.map((t) => `  - ${t}`),
        '',
        '─── C. SYARAT MULTI-PERANGKAT & UX KELAS ───',
        '• Di HP (360–430px): tata letak 1 kolom tanpa scroll horizontal, tombol nyaman dijangkau ibu jari.',
        '• Di Laptop (1280–1440px): ruang kerja proporsional, tidak kosong atau terpotong.',
        '• Di PID / Smart TV 52" (1920px+): teks terbaca dari jarak 5 meter (body ≥ 18–20px, judul ≥ 32px), kontras tinggi, tombol kontrol besar di area bawah agar mudah disentuh murid.',
        '• Visual grafis menggunakan SVG inline / Canvas yang tajam pada semua resolusi (tanpa link gambar eksternal yang bisa rusak saat offline).',
        '',
        '─── D. FITUR WAJIB ───',
        ...fiturList.map((f) => `  • ${f}`),
        '',
        '─── E. LARANGAN ───',
        '1. Dilarang memakai CDN eksternal yang gagal jika dijalankan offline (bila luaran HTML mandiri).',
        '2. Dilarang tombol mati/placeholder tanpa fungsi nyata.',
        '3. Dilarang menjejalkan teks paragraf panjang di layar — ubah menjadi interaksi visual bertahap.',
      ];
      return [{ id: 'main', label: 'Prompt MPI Multi-Perangkat (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },

  // 8. VIDEO PROMPTER
  {
    id: 'video',
    name: 'Video Prompter',
    shortName: 'Video',
    category: 'media',
    categoryLabel: 'Media, Visual & Slide',
    iconName: 'Clapperboard',
    summary: 'Buat prompt video pembelajaran per adegan untuk Google Flow (Veo), Kling AI, Runway, dan lainnya.',
    subtitle: 'Naskah per adegan + kunci konsistensi karakter + konvensi aman filter (no text, no subtitles)',
    highlights: [
      'Naskah per adegan + durasi fleksibel (5–8 detik/klip)',
      'Kunci deskripsi karakter konsisten antaradegan',
      'Konvensi aman filter AI video (no text, no subtitles)',
      'Tips platform (Google Flow, Kling AI, Runway) + tombol buka langsung',
    ],
    metaTags: ['Per adegan', 'Karakter konsisten', 'No text & No subtitles'],
    sections: [
      {
        title: 'Konsep Video Pembelajaran',
        description: 'Tentukan judul video, mata pelajaran, platform target, dan jumlah adegan.',
        fields: [
          { id: 'nama', label: 'Judul Video', kind: 'text', required: true, placeholder: 'cth: Bagaimana Siklus Air Bekerja?' },
          { id: 'mapel', label: 'Mata Pelajaran', kind: 'text', required: true, placeholder: 'cth: IPAS / Geografi' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS },
          { id: 'platform', label: 'Platform AI Video Utama', kind: 'select', options: [
            { value: 'Google Flow (Veo)', label: 'Google Flow (Veo)' },
            { value: 'Kling AI', label: 'Kling AI' },
            { value: 'Runway Gen-3 / Gen-4', label: 'Runway' },
            { value: 'Sora / Umum', label: 'Sora / Umum' },
          ]},
          { id: 'adegan', label: 'Jumlah Adegan (Scene)', kind: 'number', min: 3, max: 12 },
          { id: 'durasi', label: 'Durasi per Adegan (detik)', kind: 'select', options: [
            { value: '5 detik', label: '5 detik (Kling / Runway)' },
            { value: '8 detik', label: '8 detik (Google Flow / Veo)' },
            { value: '10 detik', label: '10 detik (Extended clip)' },
          ]},
          { id: 'rasio', label: 'Rasio Aspek', kind: 'select', options: [
            { value: '16:9 (Lanskap — YouTube / Proyektor Kelas)', label: '16:9 Lanskap (Kelas / YouTube)' },
            { value: '9:16 (Vertikal — Reels / TikTok / Shorts)', label: '9:16 Vertikal (Shorts / Reels)' },
          ]},
          { id: 'gaya', label: 'Gaya Visual Video', kind: 'select', options: [
            { value: '3D Pixar-inspired educational animation, warm lighting', label: 'Animasi 3D Edukatif Hangat' },
            { value: 'Cinematic realistic documentary photography, natural sunlight', label: 'Dokumenter Sinematik Realistis' },
            { value: '2D Studio Ghibli-inspired hand-painted animation', label: 'Animasi 2D Lukis Tangan' },
            { value: 'Clean isometric scientific 3D explainer', label: 'Eksplainer Sains 3D Isometrik' },
          ]},
        ],
      },
      {
        title: 'Kunci Karakter & Tujuan Belajar',
        description: 'Kunci tampilan karakter agar tidak berubah-ubah di setiap adegan.',
        fields: [
          { id: 'karakter', label: 'Deskripsi Karakter Utama (Character Lock)', kind: 'textarea', colSpan: 2, rows: 2, placeholder: 'cth: Pak Budi, guru IPA Indonesia ramah usia 35 tahun berkacamata bulat, kemeja batik navy lengan pendek, atau Tetes si karakter air biru transparan lucu.' },
          { id: 'tp', label: 'Pesan / Tujuan Pembelajaran Video', kind: 'textarea', required: true, colSpan: 2, rows: 3, placeholder: 'Tulis inti materi yang harus tersampaikan dari adegan pertama sampai terakhir.' },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      mapel: '',
      jenjang: 'SD',
      platform: 'Google Flow (Veo)',
      adegan: 5,
      durasi: '8 detik',
      rasio: '16:9 (Lanskap — YouTube / Proyektor Kelas)',
      gaya: '3D Pixar-inspired educational animation, warm lighting',
      karakter: 'Seorang siswa Indonesia ramah usia 10 tahun mengenakan kaus biru muda dan ransel kuning',
      tp: '',
    },
    sampleValues: {
      nama: 'Perjalanan Setetes Air: Siklus Hidrologi',
      mapel: 'IPAS',
      jenjang: 'SD',
      platform: 'Google Flow (Veo)',
      adegan: 5,
      durasi: '8 detik',
      rasio: '16:9 (Lanskap — YouTube / Proyektor Kelas)',
      gaya: '3D Pixar-inspired educational animation, warm lighting',
      karakter: 'Banyu, karakter tetesan air biru bening menggemaskan bermata ekspresif (konsisten bentuk dan ukuran di seluruh adegan)',
      tp: 'Menjelaskan urutan siklus air: evaporasi (penguapan), kondensasi (pembentukan awan), presipitasi (hujan), dan infiltrasi (penyerapan tanah)\nMenumbuhkan kesadaran menjaga kebersihan sungai dan sumber air',
    },
    buildPrompts: (v) => {
      const tpList = lines(v, 'tp');
      const chatPrompt = [
        `BUAT NASKAH & PROMPT VIDEO PEMBELAJARAN PER ADEGAN (${str(v, 'platform').toUpperCase()})`,
        `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')} · ${num(v, 'adegan', 5)} Adegan × ${str(v, 'durasi')}`,
        '',
        '─── A. KONFIGURASI PRODUKSI ───',
        `Platform target : ${str(v, 'platform')}`,
        `Rasio aspek     : ${str(v, 'rasio')}`,
        `Gaya visual     : ${str(v, 'gaya')}`,
        `Kunci karakter  : ${str(v, 'karakter')}`,
        '',
        '─── B. TUJUAN PEMBELAJARAN ───',
        ...tpList.map((t) => `  - ${t}`),
        '',
        '─── C. FORMAT KELUARAN PER ADEGAN (ADEGAN 1–' + num(v, 'adegan', 5) + ') ───',
        'Untuk SETIAP adegan, tampilkan secara terstruktur:',
        '1. Judul Adegan & Durasi (' + str(v, 'durasi') + ').',
        '2. Narasi Voice Over (Bahasa Indonesia, tempo wajar ~15–22 kata per 8 detik agar tidak terburu-buru).',
        '3. Visual Video Prompt (BAHASA INGGRIS, siap tempel langsung ke ' + str(v, 'platform') + '):',
        '   • Wajib ulangi ringkasan Character Lock secara konsisten di setiap adegan.',
        '   • Sertakan jenis shot & pergerakan kamera (wide shot, slow dolly in, gentle pan, macro close-up).',
        '   • Sertakan pencahayaan, suasana warna, dan gerakan subjek yang alami.',
        '   • AKHIRI setiap prompt visual dengan: "no text, no subtitles, no logos, no watermarks, smooth natural motion".',
        '4. Saran Musik Latar & Efek Suara (SFX) singkat.',
        '',
        '─── D. KONVENSI AMAN FILTER & LARANGAN ───',
        '1. Dilarang menulis kata-kata sensitif/berisiko memicu moderasi filter AI video (hindari istilah kekerasan, luka, atau deskripsi fisik anak yang ambigu; fokus pada ekspresi ceria, alam, sains, dan objek edukatif).',
        '2. Dilarang meminta teks/tulisan muncul di dalam video AI (teks/subtitle ditambahkan saat penyuntingan di CapCut/Canva).',
        '3. Pastikan transisi visual antar adegan berkesinambungan (continuity).',
      ].join('\n');

      const quickVisualBlock = [
        `[STYLE & CHARACTER ANCHOR — ${str(v, 'platform')}]`,
        `Style: ${str(v, 'gaya')}. Aspect ratio: ${str(v, 'rasio').split(' ')[0]}.`,
        `Character lock: ${str(v, 'karakter')}.`,
        `Scene focus: Educational visual depicting "${str(v, 'nama')}" (${str(v, 'mapel')}).`,
        'Camera: Smooth cinematic dolly-in, gentle natural lighting, crisp educational storytelling.',
        'Safety & clean frame: no text, no subtitles, no captions, no watermark, no logos.',
      ].join('\n');

      return [
        { id: 'script', label: 'Prompt 1: Naskah & Prompt per Adegan (AI Chat)', targetType: 'chat', content: chatPrompt },
        { id: 'anchor', label: 'Prompt 2: Anchor Gaya & Karakter (AI Video)', targetType: 'video', content: quickVisualBlock },
      ];
    },
  },

  // 9. POSTER PROMPTER
  {
    id: 'poster',
    name: 'Poster Prompter',
    shortName: 'Poster',
    category: 'media',
    categoryLabel: 'Media, Visual & Slide',
    iconName: 'Image',
    summary: 'Buat prompt poster edukasi lengkap: konten, tata letak, palet warna hex, footer, QR code & ilustrasi.',
    subtitle: 'Menghasilkan 2 prompt terpisah: Prompt Konten & Layout (AI Chat) + Prompt Ilustrasi Visual (AI Gambar)',
    highlights: [
      '7 ukuran standar: A4, A3, A2, F4, 16:9, 9:16, 1:1',
      'Jangkar TP + palet warna hex konsisten',
      '2 prompt terpisah: konten (AI chat) + ilustrasi (AI gambar)',
      'Dukungan footer identitas sekolah & QR code sumber',
    ],
    metaTags: ['7 ukuran poster', 'Palet warna hex', '2 Prompt: Konten + Ilustrasi'],
    sections: [
      {
        title: 'Identitas & Ukuran Poster',
        description: 'Pilih topik, ukuran cetak/digital, serta palet warna visual.',
        fields: [
          { id: 'nama', label: 'Judul Poster', kind: 'text', required: true, placeholder: 'cth: 5 Langkah Hemat Energi di Sekolah' },
          { id: 'mapel', label: 'Mata Pelajaran / Kampanye', kind: 'text', required: true, placeholder: 'cth: IPAS / Adiwiyata' },
          { id: 'jenjang', label: 'Jenjang Sasaran', kind: 'select', options: JENJANG_OPTIONS },
          { id: 'ukuran', label: 'Ukuran & Orientasi (7 pilihan)', kind: 'select', options: [
            { value: 'A4 Potret (21 × 29,7 cm — Cetak Mading/Kelas)', label: 'A4 Potret (21 × 29,7 cm)' },
            { value: 'A3 Potret (29,7 × 42 cm — Poster Dinding Kelas)', label: 'A3 Potret (29,7 × 42 cm)' },
            { value: 'A2 Potret (42 × 59,4 cm — Poster Pameran Besar)', label: 'A2 Potret (42 × 59,4 cm)' },
            { value: 'F4 / Folio (21,5 × 33 cm — Standar Sekolah)', label: 'F4 / Folio (21,5 × 33 cm)' },
            { value: '16:9 Lanskap (Layar Proyektor / TV Sekolah)', label: '16:9 Lanskap (Layar / Slide)' },
            { value: '9:16 Vertikal (Story WA / Instagram Sekolah)', label: '9:16 Vertikal (Story / Reels)' },
            { value: '1:1 Persegi (Feed Instagram / Grup Orang Tua)', label: '1:1 Persegi (Feed Media Sosial)' },
          ]},
          { id: 'palet', label: 'Palet Warna (Hex)', kind: 'select', colSpan: 2, options: [
            { value: 'Navy Akademik (#1B2A4A), Emas Hangat (#F5B301), Putih Bersih (#F8FAFC)', label: 'Navy Akademik + Emas (#1B2A4A · #F5B301 · #F8FAFC)' },
            { value: 'Hijau Alam (#14532D), Daun Segar (#22C55E), Krem Lembut (#FAF7F0)', label: 'Hijau Alam & Edukasi (#14532D · #22C55E · #FAF7F0)' },
            { value: 'Biru Laut (#0F4C81), Koral Hangat (#E05A47), Abu Terang (#F4F6F9)', label: 'Biru Laut & Koral (#0F4C81 · #E05A47 · #F4F6F9)' },
            { value: 'Terakota Nusantara (#9A3412), Kunyit (#D97706), Gading (#FFFBEB)', label: 'Nusantara Hangat (#9A3412 · #D97706 · #FFFBEB)' },
          ]},
        ],
      },
      {
        title: 'Jangkar TP, Footer & QR',
        description: 'Tentukan pesan inti dan informasi footer poster.',
        fields: [
          { id: 'tp', label: 'Tujuan Pembelajaran / Pesan Inti Poster', kind: 'textarea', required: true, colSpan: 2, rows: 3, placeholder: 'Tulis pesan utama yang harus langsung dipahami dalam 5 detik melihat poster.' },
          { id: 'footer', label: 'Teks Footer Sekolah / Guru', kind: 'text', placeholder: 'cth: SDN 01 Nusantara · Tim Literasi & Sains 2026' },
          { id: 'qrInfo', label: 'Label & Tujuan QR Code (opsional)', kind: 'text', placeholder: 'cth: Pindai untuk kuis interaktif / bahan bacaan lengkap' },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      mapel: '',
      jenjang: 'SMP',
      ukuran: 'A3 Potret (29,7 × 42 cm — Poster Dinding Kelas)',
      palet: 'Navy Akademik (#1B2A4A), Emas Hangat (#F5B301), Putih Bersih (#F8FAFC)',
      tp: '',
      footer: '',
      qrInfo: '',
    },
    sampleValues: {
      nama: '5 Kebiasaan Cerdas Hemat Energi di Sekolah',
      mapel: 'IPAS / Projek P5',
      jenjang: 'SMP',
      ukuran: 'A3 Potret (29,7 × 42 cm — Poster Dinding Kelas)',
      palet: 'Hijau Alam (#14532D), Daun Segar (#22C55E), Krem Lembut (#FAF7F0)',
      tp: 'Mengidentifikasi 5 kebiasaan nyata penghematan listrik dan air di ruang kelas\nMengajak warga sekolah menerapkan aksi hemat energi setiap hari',
      footer: 'SMPN 2 Harapan · Gerakan Sekolah Peduli Energi',
      qrInfo: 'Pindai QR untuk mengisi jurnal hemat energi kelasmu',
    },
    buildPrompts: (v) => {
      const tpList = lines(v, 'tp');
      const chatPrompt = [
        'BUAT KONTEN & SPESIFIKASI LAYOUT POSTER EDUKASI',
        `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')} · ${str(v, 'ukuran')}`,
        '',
        '─── A. SPESIFIKASI DESAIN ───',
        `Ukuran & rasio : ${str(v, 'ukuran')}`,
        `Palet warna    : ${str(v, 'palet')}`,
        `Footer         : ${str(v, 'footer') || 'Nama Sekolah · Mata Pelajaran'}`,
        `Area QR Code   : ${str(v, 'qrInfo') || 'Opsional di pojok kanan bawah'}`,
        '',
        '─── B. JANGKAR TUJUAN PEMBELAJARAN ───',
        ...tpList.map((t) => `  - ${t}`),
        '',
        '─── C. STRUKTUR KELUARAN ───',
        '1. Hirarki Teks Poster (ringkas, scannable dalam 5 detik):',
        '   • Judul Utama (maks 7 kata, kuat & menarik)',
        '   • Subjudul / Hook (maks 14 kata)',
        '   • 3–5 Poin Inti Infografis (masing-masing judul 3–5 kata + penjelasan maks 18 kata + saran ikon visual)',
        '   • 1 Kotak Fakta Singkat / Ajakan Aksi (Call to Action)',
        '   • Teks Footer & Label QR Code',
        '2. Panduan Tata Letak (Grid & Proporsi): pembagian zona atas (20%), isi/visual utama (65%), footer + QR (15%), lengkap dengan rekomendasi pasangan font dan hierarki ukuran.',
        '3. Panduan Implementasi Cepat di Canva / PowerPoint.',
        '',
        '─── D. LARANGAN ───',
        '1. Dilarang menulis paragraf penuh teks — total kata isi poster maksimal 140 kata.',
        '2. Dilarang warna acak di luar palet hex yang ditetapkan.',
      ].join('\n');

      const imgPrompt = [
        `Clean flat editorial educational poster illustration for topic: "${str(v, 'nama')}" (${str(v, 'mapel')}, target ${str(v, 'jenjang')}).`,
        `Color palette strictly anchored to: ${str(v, 'palet')}.`,
        `Composition: Balanced modern infographic focal artwork with generous clean negative space at the top and sides for typography overlay, crisp geometric vector illustration style, friendly Indonesian school environment details, balanced soft lighting.`,
        'STRICT RULES: NO text, NO letters, NO numbers, NO fake typography, NO watermarks inside the generated artwork.',
      ].join('\n');

      return [
        { id: 'content', label: 'Prompt 1: Konten & Layout (AI Chat)', targetType: 'chat', content: chatPrompt },
        { id: 'visual', label: 'Prompt 2: Ilustrasi Poster (AI Gambar)', targetType: 'image', content: imgPrompt },
      ];
    },
  },

  // 10. DECK PROMPTER
  {
    id: 'deck',
    name: 'Deck Prompter',
    shortName: 'Deck Slide',
    category: 'media',
    categoryLabel: 'Media, Visual & Slide',
    iconName: 'Presentation',
    summary: 'Buat prompt outline presentasi → naskah per slide, catatan pembicara, saran visual & momen interaksi.',
    subtitle: 'Alokasi slide otomatis pembuka–isi–penutup dengan catatan pembicara dan interaksi setiap 10 menit',
    highlights: [
      '4 jenis acara: workshop, seminar, kelas, sosialisasi',
      'Alokasi slide otomatis: pembuka, isi inti, hingga penutup',
      'Catatan pembicara + saran visual untuk setiap slide',
      'Momen interaksi audiens terjadwal setiap 10 menit',
    ],
    metaTags: ['4 jenis presentasi', 'Catatan pembicara', 'Interaksi tiap 10 mnt'],
    sections: [
      {
        title: 'Identitas Presentasi',
        description: 'Tentukan topik, audiens, durasi, dan jumlah slide.',
        fields: [
          { id: 'nama', label: 'Judul Presentasi', kind: 'text', required: true, placeholder: 'cth: Penerapan Pembelajaran Mendalam di Kelas' },
          { id: 'audiens', label: 'Audiens Utama', kind: 'text', required: true, placeholder: 'cth: Guru SMP se-Kabupaten / Siswa Kelas 10' },
          { id: 'durasi', label: 'Durasi Presentasi (menit)', kind: 'number', min: 10, max: 180 },
          { id: 'jumlahSlide', label: 'Target Jumlah Slide', kind: 'number', min: 5, max: 40 },
        ],
      },
      {
        title: 'Jenis Acara & Pesan Kunci',
        description: 'Pilih konteks presentasi agar struktur slide dan ritme interaksi otomatis menyesuaikan.',
        fields: [
          {
            id: 'jenis',
            label: 'Jenis Presentasi (4 pilihan)',
            kind: 'radioCards',
            colSpan: 2,
            options: [
              { value: 'kelas', label: 'Mengajar di Kelas', description: 'Apersepsi, konsep bertahap, latihan interaktif, refleksi' },
              { value: 'workshop', label: 'Workshop / Pelatihan', description: 'Praktik langsung, demo langkah, dan aksi peserta' },
              { value: 'seminar', label: 'Seminar / Webinar', description: 'Hook kuat, data, wawasan utama, dan sesi tanya jawab' },
              { value: 'sosialisasi', label: 'Sosialisasi Program / Orang Tua', description: 'Jelas, empatik, fokus manfaat, jadwal & FAQ' },
            ],
          },
          { id: 'tp', label: 'Tujuan & Poin Wajib Presentasi', kind: 'textarea', required: true, colSpan: 2, rows: 3, placeholder: 'Tulis 2–4 hal utama yang harus dikuasai/dipahami audiens setelah sesi berakhir.' },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      audiens: '',
      durasi: 45,
      jumlahSlide: 12,
      jenis: 'kelas',
      tp: '',
    },
    sampleValues: {
      nama: 'Merancang Asesmen Formatif yang Bermakna',
      audiens: 'Guru SD dan SMP dalam Komunitas Belajar',
      durasi: 60,
      jumlahSlide: 14,
      jenis: 'workshop',
      tp: 'Membedakan fungsi asesmen formatif dan sumatif dalam pembelajaran mendalam\nMempraktikkan 3 teknik umpan balik cepat tanpa menambah beban koreksi guru\nMenyusun 1 rancangan asesmen formatif untuk pertemuan minggu depan',
    },
    buildPrompts: (v) => {
      const total = num(v, 'jumlahSlide', 12);
      const dur = num(v, 'durasi', 45);
      const pembuka = Math.max(2, Math.round(total * 0.15));
      const penutup = Math.max(2, Math.round(total * 0.15));
      const isi = Math.max(1, total - pembuka - penutup);
      const interaksiCount = Math.max(1, Math.floor(dur / 10));
      const tpList = lines(v, 'tp');

      const L = [
        `BUAT OUTLINE & NASKAH SLIDE PRESENTASI (${str(v, 'jenis').toUpperCase()})`,
        `${str(v, 'nama')} · Audiens: ${str(v, 'audiens')} · ${dur} Menit · ${total} Slide`,
        '',
        '─── A. ALOKASI SLIDE OTOMATIS ───',
        `Total slide        : ${total} slide (${dur} menit)`,
        `Pembuka            : ${pembuka} slide (Judul, Hook pemantik, Agenda/Tujuan)`,
        `Isi inti           : ${isi} slide (Pengembangan materi bertahap + contoh konkret)`,
        `Penutup            : ${penutup} slide (Sintesis kunci, Aksi nyata/Refleksi, Terima kasih & Kontak)`,
        `Momen interaksi    : Sisipkan minimal ${interaksiCount} momen interaksi audiens (rata-rata tiap 10 menit: polling angkat tangan, diskusi 1 menit dengan teman sebangku, atau studi kasus cepat).`,
        '',
        '─── B. TUJUAN PRESENTASI ───',
        ...tpList.map((t) => `  - ${t}`),
        '',
        '─── C. FORMAT KELUARAN PER SLIDE (SLIDE 1–' + total + ') ───',
        'Untuk SETIAP slide, sajikan:',
        '• [Nomor & Judul Slide] — judul pernyataan aktif (maks 8 kata).',
        '• [Teks di Layar] — maks 3–4 poin ringkas (total maks 35 kata per slide, anti dinding teks).',
        '• [Saran Visual / Tata Letak] — rekomendasi diagram, foto, tabel perbandingan, atau ikon spesifik.',
        '• [Catatan Pembicara (Speaker Notes)] — naskah tutur natural 60–90 kata + estimasi menit bicara.',
        '• Tandai [MOMEN INTERAKSI] pada slide yang memuat aktivitas partisipasi audiens.',
        '',
        '─── D. LARANGAN ───',
        '1. Dilarang memindahkan seluruh naskah pembicara ke teks slide.',
        '2. Dilarang slide monolog tanpa jeda interaksi lebih dari 10 menit.',
      ];
      return [{ id: 'main', label: 'Prompt Deck Presentasi (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },

  // 11. GAME EDUKASI PROMPTER
  {
    id: 'game',
    name: 'Game Edukasi Prompter',
    shortName: 'Game Edukasi',
    category: 'kreatif',
    categoryLabel: 'Game, Sastra & Kelas',
    iconName: 'Gamepad2',
    summary: 'Buat prompt dokumen desain game pembelajaran lengkap: genre, struktur level, mekanik & bank soal.',
    subtitle: 'Dokumen Game Design (GDD) edukasi dengan struktur level, syarat lulus, skor/nyawa/timer, dan bank soal',
    highlights: [
      '5 genre: kuis, kartu, puzzle, balapan, simulasi',
      'Struktur level bertingkat + syarat lulus tiap level',
      'Mekanik lengkap: skor, nyawa, timer, papan peringkat',
      'Bank soal per level + kriteria menang & umpan balik',
    ],
    metaTags: ['5 genre game', 'Level & Syarat Lulus', 'Bank soal per level'],
    sections: [
      {
        title: 'Identitas Game',
        description: 'Tentukan judul game, mata pelajaran, jenjang, dan tema cerita.',
        fields: [
          { id: 'nama', label: 'Judul Game Edukasi', kind: 'text', required: true, placeholder: 'cth: Balap Pecahan Nusantara' },
          { id: 'mapel', label: 'Mata Pelajaran', kind: 'text', required: true, placeholder: 'cth: Matematika' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS },
          { id: 'kelas', label: 'Kelas', kind: 'text', placeholder: 'cth: Kelas 5' },
          { id: 'tema', label: 'Tema Dunia / Cerita Game', kind: 'text', colSpan: 2, placeholder: 'cth: Kapten kapal layar menjelajahi pulau-pulau rempah Indonesia' },
        ],
      },
      {
        title: 'Genre, Level & Mekanik',
        description: 'Pilih genre permainan, jumlah level, dan aturan main.',
        fields: [
          {
            id: 'genre',
            label: 'Genre Game (5 pilihan)',
            kind: 'radioCards',
            colSpan: 2,
            options: [
              { value: 'kuis', label: 'Arena Kuis Cepat', description: 'Tantangan soal berjenjang dengan combo & power-up' },
              { value: 'kartu', label: 'Kartu Strategi / Memori', description: 'Cocokkan konsep, adu nilai, atau susun dek jawaban' },
              { value: 'puzzle', label: 'Puzzle & Teka-Teki', description: 'Susun potongan konsep, jalur logika, atau kode rahasia' },
              { value: 'balapan', label: 'Balapan / Sprint', description: 'Jawaban benar mempercepat laju kendaraan/karakter menuju finis' },
              { value: 'simulasi', label: 'Simulasi Manajemen', description: 'Kelola sumber daya & ambil keputusan berbasis materi pelajaran' },
            ],
          },
          { id: 'jumlahLevel', label: 'Jumlah Level', kind: 'number', min: 2, max: 10 },
          { id: 'modeMain', label: 'Mode Permainan', kind: 'select', options: [
            { value: 'Digital (Web/HP) & bisa diadaptasi ke papan kelas', label: 'Digital + Adaptasi Kelas' },
            { value: 'Digital Web (HTML5 / Aplikasi)', label: 'Digital Web' },
            { value: 'Permainan Papan / Kartu Cetak (Unplugged)', label: 'Unplugged / Cetak Kelas' },
          ]},
          {
            id: 'mekanik',
            label: 'Mekanik Permainan',
            kind: 'checkboxGroup',
            colSpan: 2,
            options: [
              { value: 'Sistem Skor & Bonus Combo beruntun', label: 'Skor & Combo', description: 'Poin bertambah saat menjawab tepat berturut-turut' },
              { value: 'Sistem Nyawa (3 Hati) dengan kesempatan belajar ulang', label: 'Nyawa (3 Hati)', description: 'Tidak langsung game over tanpa penjelasan' },
              { value: 'Timer / Pengatur Waktu per tantangan (bisa dimatikan guru)', label: 'Timer Fleksibel', description: 'Menjaga adrenalin sekaligus ramah aksesibilitas' },
              { value: 'Papan Peringkat Kelas & Lencana Pencapaian', label: 'Papan Peringkat & Lencana', description: 'Apresiasi ketuntasan dan ketekunan' },
            ],
          },
          { id: 'tp', label: 'Tujuan Pembelajaran (TP)', kind: 'textarea', required: true, colSpan: 2, rows: 3, placeholder: 'Tulis TP yang diujikan di dalam level-level game.' },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      mapel: '',
      jenjang: 'SD',
      kelas: '',
      tema: '',
      genre: 'balapan',
      jumlahLevel: 3,
      modeMain: 'Digital (Web/HP) & bisa diadaptasi ke papan kelas',
      mekanik: [
        'Sistem Skor & Bonus Combo beruntun',
        'Sistem Nyawa (3 Hati) dengan kesempatan belajar ulang',
        'Timer / Pengatur Waktu per tantangan (bisa dimatikan guru)',
        'Papan Peringkat Kelas & Lencana Pencapaian',
      ],
      tp: '',
    },
    sampleValues: {
      nama: 'Ekspedisi Pecahan Nusantara',
      mapel: 'Matematika',
      jenjang: 'SD',
      kelas: 'Kelas 5',
      tema: 'Berlayar dengan perahu Pinisi melintasi 3 selat Nusantara untuk mengumpulkan peta harta ilmu',
      genre: 'balapan',
      jumlahLevel: 3,
      modeMain: 'Digital (Web/HP) & bisa diadaptasi ke papan kelas',
      mekanik: [
        'Sistem Skor & Bonus Combo beruntun',
        'Sistem Nyawa (3 Hati) dengan kesempatan belajar ulang',
        'Timer / Pengatur Waktu per tantangan (bisa dimatikan guru)',
        'Papan Peringkat Kelas & Lencana Pencapaian',
      ],
      tp: 'Membandingkan dan mengurutkan pecahan berpenyebut berbeda\nMenentukan hasil penjumlahan dan pengurangan pecahan dalam soal cerita',
    },
    buildPrompts: (v) => {
      const tpList = lines(v, 'tp');
      const mekList = arr(v, 'mekanik');
      const lv = num(v, 'jumlahLevel', 3);
      const L = [
        'BUAT DOKUMEN DESAIN GAME EDUKASI (GAME DESIGN DOCUMENT)',
        `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')} ${str(v, 'kelas')} · Genre: ${str(v, 'genre').toUpperCase()}`,
        '',
        '─── A. KONSEP & MEKANIK ───',
        `Genre & Mode     : ${str(v, 'genre')} (${str(v, 'modeMain')})`,
        `Tema cerita      : ${str(v, 'tema') || 'Petualangan belajar seru sesuai usia murid'}`,
        `Struktur level   : ${lv} level progresif (Mudah → Menengah → Tantangan HOTS)`,
        'Mekanik aktif    :',
        ...mekList.map((m) => `  • ${m}`),
        '',
        '─── B. JANGKAR KURIKULUM ───',
        ...tpList.map((t) => `  - ${t}`),
        '',
        '─── C. ISI DOKUMEN WAJIB ───',
        '1. Ringkasan Permainan, Alur Utama (Core Gameplay Loop), dan Kriteria Menang/Tuntas.',
        `2. Tabel Struktur ${lv} Level: Nomor Level | Nama Dunia/Misi | Fokus Materi | Jumlah Tantangan | Syarat Lulus (skor/bintang min) | Hadiah/Buka Kunci.`,
        '3. Aturan Skor, Nyawa, Timer, dan Umpan Balik Edukatif (apa yang tampil saat jawaban salah agar murid benar-benar belajar).',
        `4. Bank Soal / Tantangan Siap Pakai: minimal 5 soal per level (total ${lv * 5} soal) lengkap dengan kunci dan penjelasan singkat 1 kalimat.`,
        '5. Panduan Singkat bagi Guru untuk memimpin sesi permainan selama 20–30 menit di kelas.',
        '',
        '─── D. LARANGAN ───',
        '1. Dilarang membuat game yang sekadar kuis membosankan tanpa kaitan nyata dengan mekanik genre ' + str(v, 'genre') + '.',
        '2. Dilarang hukuman mempermalukan pemain yang kalah; selalu sediakan tombol "Coba Lagi" dengan petunjuk singkat.',
      ];
      return [{ id: 'main', label: 'Prompt Desain Game Edukasi (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },

  // 12. CERITA ANAK PROMPTER
  {
    id: 'cerita',
    name: 'Cerita Anak Prompter',
    shortName: 'Cerita Anak',
    category: 'kreatif',
    categoryLabel: 'Game, Sastra & Kelas',
    iconName: 'BookHeart',
    summary: 'Buat prompt dongeng bergambar per halaman: 2 prompt terpisah untuk naskah (AI chat) & ilustrasi (AI gambar).',
    subtitle: 'Dongeng bergambar 6–10 halaman dengan nilai moral alami, karakter konsisten & batas kata sesuai usia',
    highlights: [
      '2 prompt: naskah cerita (AI chat) + ilustrasi (AI gambar)',
      '7 pilihan nilai moral tanpa kesan menggurui',
      'Batas kata otomatis menyesuaikan usia PAUD / SD',
      'Karakter terkunci konsisten + akhir bahagia',
    ],
    metaTags: ['7 nilai moral', 'Batas kata per usia', '2 Prompt: Naskah + Ilustrasi'],
    sections: [
      {
        title: 'Identitas Dongeng',
        description: 'Tentukan judul/ide cerita, usia pembaca, jumlah halaman, dan nilai moral.',
        fields: [
          { id: 'nama', label: 'Judul / Ide Cerita', kind: 'text', required: true, placeholder: 'cth: Kancil dan Jembatan Bambu' },
          { id: 'usia', label: 'Rentang Usia Pembaca', kind: 'select', options: [
            { value: 'PAUD (3–5 tahun) — maks 20–30 kata/halaman', label: 'PAUD (3–5 tahun) · 20–30 kata/hlm' },
            { value: 'SD Awal (6–8 tahun) — maks 45–65 kata/halaman', label: 'SD Awal (6–8 tahun) · 45–65 kata/hlm' },
            { value: 'SD Atas (9–12 tahun) — maks 80–110 kata/halaman', label: 'SD Atas (9–12 tahun) · 80–110 kata/hlm' },
          ]},
          { id: 'halaman', label: 'Jumlah Halaman', kind: 'number', min: 4, max: 12 },
          { id: 'moral', label: 'Nilai Moral (7 pilihan)', kind: 'select', options: [
            { value: 'Kejujuran', label: 'Kejujuran' },
            { value: 'Gotong Royong & Kerja Sama', label: 'Gotong Royong & Kerja Sama' },
            { value: 'Empati & Saling Menolong', label: 'Empati & Saling Menolong' },
            { value: 'Keberanian & Percaya Diri', label: 'Keberanian & Percaya Diri' },
            { value: 'Peduli Lingkungan & Alam', label: 'Peduli Lingkungan & Alam' },
            { value: 'Tanggung Jawab & Disiplin', label: 'Tanggung Jawab & Disiplin' },
            { value: 'Menghargai Perbedaan (Toleransi)', label: 'Menghargai Perbedaan (Toleransi)' },
          ]},
          { id: 'tokoh', label: 'Karakter Utama & Ciri Visual Tetap', kind: 'textarea', required: true, colSpan: 2, rows: 2, placeholder: 'cth: Nala (tupai cokelat kecil bersyal merah) dan Tobi (kura-kura hijau bertopi daun).' },
          { id: 'latar', label: 'Latar Tempat & Muatan Pelajaran (opsional)', kind: 'text', colSpan: 2, placeholder: 'cth: Hutan hujan tropis Indonesia, menyelipkan pengenalan pentingnya merawat pohon' },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      usia: 'SD Awal (6–8 tahun) — maks 45–65 kata/halaman',
      halaman: 8,
      moral: 'Gotong Royong & Kerja Sama',
      tokoh: '',
      latar: '',
    },
    sampleValues: {
      nama: 'Jembatan Bambu untuk Paman Kura',
      usia: 'SD Awal (6–8 tahun) — maks 45–65 kata/halaman',
      halaman: 8,
      moral: 'Gotong Royong & Kerja Sama',
      tokoh: 'Milo (anak kancil cokelat keemasan berkerah hijau daun) dan Pipi (burung jalak putih bersayap biru cerah)',
      latar: 'Desa tepi sungai di pedalaman Nusantara setelah hujan deras',
    },
    buildPrompts: (v) => {
      const hlm = num(v, 'halaman', 8);
      const chatPrompt = [
        'BUAT NASKAH DONGENG BERGAMBAR PER HALAMAN',
        `Judul: ${str(v, 'nama')} · Target: ${str(v, 'usia')} · ${hlm} Halaman`,
        '',
        '─── A. PARAMETER CERITA ───',
        `Usia & batas kata : ${str(v, 'usia')}`,
        `Nilai moral       : ${str(v, 'moral')} (tunjukkan lewat tindakan tokoh, JANGAN lewat kalimat ceramah!)`,
        `Karakter terkunci : ${str(v, 'tokoh')}`,
        `Latar & muatan    : ${str(v, 'latar') || 'Latar alam & budaya Indonesia yang hangat'}`,
        '',
        `─── B. STRUKTUR NASKAH (${hlm} HALAMAN) ───`,
        'Susun alur: Pengenalan hangat (hlm 1–2) → Masalah kecil yang relatable (hlm 3–4) → Usaha & kerja sama (hlm 5–6) → Penyelesaian & akhir bahagia (hlm 7–' + hlm + ').',
        'Untuk SETIAP halaman tulis:',
        '  • [Halaman X] Teks cerita sesuai batas kata usia.',
        '  • [Prompt Ilustrasi Bahasa Inggris] Deskripsi adegan visual dengan ciri karakter yang SAMA PERSIS + "no text, no words, no watermark".',
        'Di akhir buku, tambahkan 3 Pertanyaan Diskusi Hangat untuk dibacakan guru/orang tua bersama anak.',
        '',
        '─── C. LARANGAN ───',
        '1. Dilarang menutup cerita dengan kalimat menggurui seperti "Jadi pesan moral cerita ini adalah...".',
        '2. Dilarang adegan menyeramkan, kekerasan, atau ejekan.',
        '3. Dilarang melampaui batas kata per halaman.',
      ].join('\n');

      const imgPrompt = [
        `Children's picture book illustration for "${str(v, 'nama')}".`,
        `Locked character design (keep identical across all ${hlm} pages): ${str(v, 'tokoh')}.`,
        `Setting: ${str(v, 'latar') || 'Lush warm Indonesian village and tropical nature'}.`,
        'Art direction: Hand-painted warm gouache and watercolor storybook style, expressive gentle characters, golden morning sunlight, rich organic textures, cohesive color harmony.',
        'STRICT RULES: NO text, NO typography, NO letters, NO speech bubbles, NO watermarks.',
      ].join('\n');

      return [
        { id: 'story', label: 'Prompt 1: Naskah Dongeng (AI Chat)', targetType: 'chat', content: chatPrompt },
        { id: 'art', label: 'Prompt 2: Gaya Ilustrasi Konsisten (AI Gambar)', targetType: 'image', content: imgPrompt },
      ];
    },
  },

  // 13. SASTRA EDUKASI PROMPTER
  {
    id: 'sastra',
    name: 'Sastra Edukasi Prompter',
    shortName: 'Sastra Edukasi',
    category: 'kreatif',
    categoryLabel: 'Game, Sastra & Kelas',
    iconName: 'Feather',
    summary: 'Buat prompt karya sastra bermuatan pelajaran: cerpen, dongeng/fabel, cerita lucu, puisi, dan pantun.',
    subtitle: 'Karya sastra edukatif berjangkar TP lengkap dengan kaidah ketat pantun (sampiran, rima a-b-a-b, 8–12 suku kata)',
    highlights: [
      '5 jenis: cerpen, dongeng/fabel, cerita lucu, puisi, pantun',
      'Aturan khusus pantun: sampiran, isi, rima & jumlah suku kata',
      'Berjangkar TP, panjang kata menyesuaikan jenjang',
      'Bonus pertanyaan apresiasi sastra & pemahaman konsep',
    ],
    metaTags: ['5 genre sastra', 'Kaidah pantun ketat', 'Berjangkar TP'],
    sections: [
      {
        title: 'Identitas Karya Sastra',
        description: 'Pilih jenis karya sastra, mata pelajaran yang diintegrasikan, serta jenjang murid.',
        fields: [
          { id: 'nama', label: 'Judul / Topik Karya', kind: 'text', required: true, placeholder: 'cth: Pantun Nasihat Menjaga Kebersihan Sungai' },
          { id: 'mapel', label: 'Mata Pelajaran Terkait', kind: 'text', required: true, placeholder: 'cth: Bahasa Indonesia / IPAS / PPKn' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS },
          { id: 'jumlah', label: 'Jumlah Karya / Bait', kind: 'number', min: 1, max: 12 },
          {
            id: 'jenis',
            label: 'Jenis Karya Sastra (5 pilihan)',
            kind: 'radioCards',
            colSpan: 2,
            options: [
              { value: 'pantun', label: 'Pantun Edukasi', description: '4 baris/bait, sampiran-isi, rima a-b-a-b, 8–12 suku kata' },
              { value: 'puisi', label: 'Puisi Edukasi', description: 'Diksi imajinatif, rima/irama indah, sarat makna materi' },
              { value: 'cerpen', label: 'Cerpen Remaja/Anak', description: 'Alur utuh, dialog hidup, menyelipkan konsep pelajaran secara halus' },
              { value: 'fabel', label: 'Dongeng / Fabel', description: 'Tokoh hewan atau legenda lokal yang menghidupkan materi' },
              { value: 'humor', label: 'Cerita Lucu / Anekdot', description: 'Humor sehat dan cerdas agar konsep sulit mudah diingat' },
            ],
          },
          { id: 'tp', label: 'Tujuan Pembelajaran / Muatan Materi', kind: 'textarea', required: true, colSpan: 2, rows: 3, placeholder: 'Tulis konsep pelajaran yang wajib teranyam secara alami di dalam karya sastra.' },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      mapel: 'Bahasa Indonesia',
      jenjang: 'SMP',
      jumlah: 4,
      jenis: 'pantun',
      tp: '',
    },
    sampleValues: {
      nama: 'Pantun Literasi Digital & Anti Hoaks',
      mapel: 'Bahasa Indonesia & Informatika',
      jenjang: 'SMP',
      jumlah: 5,
      jenis: 'pantun',
      tp: 'Memahami ciri-ciri dan struktur pantun (sampiran, isi, rima a-b-a-b, 8–12 suku kata)\nMenumbuhkan kebiasaan cek fakta sebelum membagikan informasi di media sosial',
    },
    buildPrompts: (v) => {
      const jenis = str(v, 'jenis', 'pantun');
      const tpList = lines(v, 'tp');
      const jml = num(v, 'jumlah', 4);
      const kataBatas: Record<string, string> = {
        'PAUD/TK': '100–150 kata (kalimat sangat sederhana)',
        SD: '250–400 kata (bahasa ringan & ceria)',
        SMP: '450–700 kata (bahasa ekspresif & reflektif)',
        SMA: '650–950 kata (diksi kaya & bernas)',
        SMK: '500–800 kata (kontekstual dunia kerja & keseharian)',
      };

      const L = [
        `BUAT KARYA SASTRA EDUKASI: ${jenis.toUpperCase()}`,
        `${str(v, 'nama')} · ${str(v, 'mapel')} · ${str(v, 'jenjang')}`,
        '',
        '─── A. KONFIGURASI SASTRA ───',
        `Jenis karya      : ${jenis}`,
        `Volume           : ${jenis === 'pantun' || jenis === 'puisi' ? `${jml} bait` : `${jml} karya, panjang ± ${kataBatas[str(v, 'jenjang', 'SMP')]}`}`,
        `Sasaran pembaca  : ${str(v, 'jenjang')}`,
        '',
        '─── B. JANGKAR KURIKULUM ───',
        ...tpList.map((t) => `  - ${t}`),
        '',
        '─── C. KAIDAH PENULISAN KHUSUS ───',
      ];

      if (jenis === 'pantun') {
        L.push(
          '• WAJIB tepat 4 baris per bait: baris 1–2 SAMPIRAN (alam/budaya Indonesia), baris 3–4 ISI (pesan/materi pelajaran).',
          '• WAJIB rima silang a-b-a-b yang akurat bunyi akhir suku katanya (bukan sekadar huruf vokal sama).',
          '• WAJIB 8–12 suku kata per baris — HITUNG ULANG suku kata tiap baris sebelum menampilkan hasil.',
          '• Sertakan penanda kecil di bawah tiap bait: [Rima: ... | Suku kata: b1/b2/b3/b4].',
        );
      } else if (jenis === 'puisi') {
        L.push(
          '• Gunakan majas dan citraan yang akrab bagi jenjang ' + str(v, 'jenjang') + '.',
          '• Jaga musikalitas dan kepadatan makna; hindari kalimat prosa yang hanya dipotong-potong barisnya.',
        );
      } else if (jenis === 'humor') {
        L.push(
          '• Bangun struktur anekdot/cerita lucu: Orientasi → Krisis/Kekeliruan Lucu → Punchline cerdas yang langsung menerangkan konsep materi.',
          '• Humor wajib sehat, sopan, dan tidak mengejek fisik/suku/latar belakang siapa pun.',
        );
      } else {
        L.push(
          '• Bangun tokoh yang hidup, konflik bermakna, dialog alami, dan resolusi yang secara organik memperlihatkan konsep dari TP.',
          '• Hindari eksposisi kaku ala buku teks di tengah cerita.',
        );
      }

      L.push(
        '',
        '─── D. AKTIVITAS KELAS PENDAMPING ───',
        'Tutup dengan 4 pertanyaan diskusi: 2 pertanyaan apresiasi sastra (unsur intrinsik/keindahan bahasa) + 2 pertanyaan pemahaman materi pelajaran.',
      );

      return [{ id: 'main', label: 'Prompt Sastra Edukasi (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },

  // 14. ICE BREAKING PROMPTER
  {
    id: 'ice-breaking',
    name: 'Ice Breaking Prompter',
    shortName: 'Ice Breaking',
    category: 'kreatif',
    categoryLabel: 'Game, Sastra & Kelas',
    iconName: 'Zap',
    summary: 'Buat prompt pembuka & penyegar kelas: teka-teki, tebak-tebakan, yel-yel, permainan kilat & tebak gaya.',
    subtitle: 'Menyesuaikan jumlah murid, durasi, level energi & kondisi kelas tanpa hukuman yang mempermalukan',
    highlights: [
      '5 jenis: teka-teki, tebak-tebakan, yel-yel, permainan, tebak gaya',
      'Menyesuaikan jumlah murid, durasi & level energi kelas',
      'Inklusif & aman psikologis (tanpa hukuman mempermalukan)',
      'Sertakan jembatan transisi mulus ke materi pelajaran',
    ],
    metaTags: ['5 jenis ice breaking', 'Tanpa hukuman negatif', 'Transisi ke materi'],
    sections: [
      {
        title: 'Kondisi Kelas Saat Ini',
        description: 'Ceritakan situasi kelas agar aktivitas penyegar tepat sasaran.',
        fields: [
          { id: 'nama', label: 'Topik / Tema Pelajaran Hari Ini', kind: 'text', required: true, placeholder: 'cth: Persamaan Linear / Jam Terakhir Mengantuk' },
          { id: 'jenjang', label: 'Jenjang', kind: 'select', options: JENJANG_OPTIONS },
          { id: 'jumlahMurid', label: 'Jumlah Murid', kind: 'number', min: 5, max: 100 },
          { id: 'durasi', label: 'Durasi (menit)', kind: 'number', min: 2, max: 20 },
          {
            id: 'energi',
            label: 'Level Energi Kelas Saat Ini',
            kind: 'select',
            options: [
              { value: 'Rendah / Mengantuk (butuh pemantik gerak & tawa)', label: 'Rendah / Mengantuk (Perlu Pemantik)' },
              { value: 'Terlalu Ramai / Gaduh (butuh fokus & penenang)', label: 'Terlalu Ramai (Perlu Fokus)' },
              { value: 'Canggung / Baru Kenal (butuh pencair suasana)', label: 'Canggung / Awal Pertemuan' },
              { value: 'Normal / Siap Belajar (butuh pemanasan otak)', label: 'Normal (Pemanasan Otak)' },
            ],
          },
          {
            id: 'ruang',
            label: 'Kondisi Ruang Kelas',
            kind: 'select',
            options: [
              { value: 'Duduk di bangku masing-masing (ruang terbatas)', label: 'Duduk di bangku (ruang sempit)' },
              { value: 'Bisa berdiri & bergerak bebas di kelas', label: 'Bisa berdiri & bergerak' },
              { value: 'Lapangan / Aula luas', label: 'Lapangan / Aula' },
            ],
          },
        ],
      },
      {
        title: 'Jenis Ice Breaking',
        description: 'Pilih jenis penyegar kelas yang ingin dibuat.',
        fields: [
          {
            id: 'jenis',
            label: 'Jenis Aktivitas (5 pilihan)',
            kind: 'radioCards',
            colSpan: 2,
            options: [
              { value: 'Teka-teki Logika & Asah Otak', label: 'Teka-Teki', description: 'Tantangan logika singkat yang memantik rasa penasaran' },
              { value: 'Tebak-tebakan Cerdas & Humoris', label: 'Tebak-Tebakan', description: 'Plesetan edukatif yang mengundang tawa sehat' },
              { value: 'Yel-yel & Tepuk Fokus Kelas', label: 'Yel-Yel & Tepuk', description: 'Ritme suara dan gerak serentak penarik perhatian' },
              { value: 'Permainan Kilat Berkelompok/Klasikal', label: 'Permainan Kilat', description: 'Mini-game gerak cepat 3–5 menit tanpa alat rumit' },
              { value: 'Tebak Gaya / Pantomim Materi', label: 'Tebak Gaya', description: 'Ekspresi tubuh menebak istilah atau konsep pelajaran' },
            ],
          },
          { id: 'jumlahOpsi', label: 'Jumlah Variasi yang Dibuat', kind: 'number', min: 1, max: 10 },
        ],
      },
    ],
    defaultValues: {
      nama: '',
      jenjang: 'SMP',
      jumlahMurid: 32,
      durasi: 5,
      energi: 'Rendah / Mengantuk (butuh pemantik gerak & tawa)',
      ruang: 'Duduk di bangku masing-masing (ruang terbatas)',
      jenis: 'Permainan Kilat Berkelompok/Klasikal',
      jumlahOpsi: 3,
    },
    sampleValues: {
      nama: 'Sistem Pernapasan Manusia (Jam Ke-7 Siang Hari)',
      jenjang: 'SMP',
      jumlahMurid: 34,
      durasi: 5,
      energi: 'Rendah / Mengantuk (butuh pemantik gerak & tawa)',
      ruang: 'Bisa berdiri & bergerak bebas di kelas',
      jenis: 'Yel-yel & Tepuk Fokus Kelas',
      jumlahOpsi: 3,
    },
    buildPrompts: (v) => {
      const L = [
        `BUAT ${num(v, 'jumlahOpsi', 3)} VARIASI ICE BREAKING KELAS (${str(v, 'jenis').toUpperCase()})`,
        `Topik terkait: ${str(v, 'nama')} · ${str(v, 'jenjang')} · ${num(v, 'jumlahMurid', 32)} Murid · ${num(v, 'durasi', 5)} Menit`,
        '',
        '─── A. KONDISI KELAS ───',
        `Jumlah murid     : ${num(v, 'jumlahMurid', 32)} orang`,
        `Durasi tersedia  : ${num(v, 'durasi', 5)} menit (harus selesai tepat waktu)`,
        `Level energi     : ${str(v, 'energi')}`,
        `Kondisi ruang    : ${str(v, 'ruang')}`,
        `Jenis aktivitas  : ${str(v, 'jenis')}`,
        '',
        '─── B. FORMAT SETIAP VARIASI ───',
        '1. Nama Aktivitas & Tujuan Suasana.',
        '2. Alat yang Dibutuhkan (utamakan TANPA ALAT / cukup suara & tangan).',
        '3. Skrip Kalimat Guru & Langkah Pelaksanaan (per menit, jelas dan langsung bisa dibaca guru).',
        '4. Konten Utama (daftar teka-teki + kunci / lirik yel-yel + pola tepuk / daftar kata tebak gaya terkait "' + str(v, 'nama') + '").',
        '5. Kalimat Jembatan Transisi (2 kalimat mulus dari suasana ceria masuk ke materi "' + str(v, 'nama') + '").',
        '',
        '─── C. PRINSIP AMAN & LARANGAN ───',
        '1. DILARANG menggunakan hukuman yang mempermalukan, menyudutkan, atau membuat murid minder (seperti joget sendirian di depan kelas, coret wajah, atau ejekan).',
        '2. Pastikan ramah untuk murid pemalu maupun yang berkebutuhan gerak terbatas.',
      ];
      return [{ id: 'main', label: 'Prompt Ice Breaking Kelas (AI Chat)', targetType: 'chat', content: L.join('\n') }];
    },
  },
];
