import { AIWebTarget, CategoryMeta } from '../types/prompter';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'all',
    label: 'Semua Modul',
    shortLabel: 'Semua',
    description: 'Seluruh 18 generator prompt pembelajaran lintas jenjang PAUD hingga SMK.',
  },
  {
    id: 'perencanaan',
    label: 'Perencanaan & Bahan Ajar',
    shortLabel: 'Perencanaan',
    description: 'RPP, Modul Ajar, Pembelajaran Mendalam, Bahan Ajar SOLO, dan Paket PAUD.',
  },
  {
    id: 'asesmen',
    label: 'Asesmen, LKPD & CBT',
    shortLabel: 'Asesmen',
    description: 'Kisi-kisi soal C1–C6, LKPD berbasis model pembelajaran, dan aplikasi ujian CBT.',
  },
  {
    id: 'media',
    label: 'Media, Visual & Slide',
    shortLabel: 'Media & Visual',
    description: 'MPI interaktif multi-perangkat, skrip video adegan, poster edukasi, dan deck presentasi.',
  },
  {
    id: 'kreatif',
    label: 'Game, Sastra & Kelas',
    shortLabel: 'Kreatif & Kelas',
    description: 'Desain game edukasi, cerita anak bergambar, karya sastra edukasi, dan ice breaking.',
  },
  {
    id: 'lk6',
    label: 'Rantai LK 6 (6.1 – 6.3)',
    shortLabel: 'Rantai LK 6',
    description: 'Alur berantai Pembelajaran Mendalam: Identifikasi Konteks → Matriks → Bahan Ajar.',
  },
];

export const AI_CHAT_TARGETS: AIWebTarget[] = [
  { id: 'chatgpt', name: 'ChatGPT', url: 'https://chatgpt.com/', kind: 'chat', note: 'Umum & serbaguna' },
  { id: 'gemini', name: 'Gemini', url: 'https://gemini.google.com/', kind: 'chat', note: 'Dokumen & Google Workspace' },
  { id: 'claude', name: 'Claude', url: 'https://claude.ai/', kind: 'chat', note: 'Teks panjang & terstruktur' },
  { id: 'deepseek', name: 'DeepSeek', url: 'https://chat.deepseek.com/', kind: 'chat', note: 'Penalaran & numerasi' },
  { id: 'perplexity', name: 'Perplexity', url: 'https://www.perplexity.ai/', kind: 'chat', note: 'Riset & referensi' },
  { id: 'grok', name: 'Grok', url: 'https://grok.com/', kind: 'chat', note: 'Cepat & kontemporer' },
  { id: 'copilot', name: 'Copilot', url: 'https://copilot.microsoft.com/', kind: 'chat', note: 'Integrasi Office/Word' },
  { id: 'qwen', name: 'Qwen', url: 'https://chat.qwen.ai/', kind: 'chat', note: 'Multibahasa & kode' },
  { id: 'mistral', name: 'Le Chat', url: 'https://chat.mistral.ai/', kind: 'chat', note: 'Ringkas & cepat' },
  { id: 'meta', name: 'Meta AI', url: 'https://www.meta.ai/', kind: 'chat', note: 'Gratis & responsif' },
];

export const AI_VISUAL_TARGETS: AIWebTarget[] = [
  { id: 'whisk', name: 'Google Whisk', url: 'https://labs.google/fx/tools/whisk', kind: 'image', note: 'Ilustrasi konsisten' },
  { id: 'ideogram', name: 'Ideogram', url: 'https://ideogram.ai/', kind: 'image', note: 'Poster & tipografi' },
  { id: 'bing', name: 'Image Creator', url: 'https://www.bing.com/images/create', kind: 'image', note: 'Ilustrasi cepat gratis' },
  { id: 'flow', name: 'Google Flow', url: 'https://labs.google/fx/tools/flow', kind: 'video', note: 'Video Veo per adegan' },
  { id: 'kling', name: 'Kling AI', url: 'https://klingai.com/', kind: 'video', note: 'Video sinematik edukasi' },
  { id: 'runway', name: 'Runway', url: 'https://app.runwayml.com/', kind: 'video', note: 'Kontrol kamera video' },
];

export const JENJANG_OPTIONS = [
  { value: 'PAUD/TK', label: 'PAUD / TK' },
  { value: 'SD', label: 'SD / MI' },
  { value: 'SMP', label: 'SMP / MTs' },
  { value: 'SMA', label: 'SMA / MA' },
  { value: 'SMK', label: 'SMK / MAK' },
];

export const PROFIL_LULUSAN_8 = [
  { value: 'Keimanan dan Ketakwaan terhadap Tuhan YME', label: 'Keimanan & Ketakwaan', description: 'Akhlak mulia dan kesadaran spiritual' },
  { value: 'Kewargaan', label: 'Kewargaan', description: 'Cinta tanah air, toleransi, dan tanggung jawab sosial' },
  { value: 'Penalaran Kritis', label: 'Penalaran Kritis', description: 'Menganalisis informasi dan memecahkan masalah' },
  { value: 'Kreativitas', label: 'Kreativitas', description: 'Gagasan orisinal dan karya inovatif' },
  { value: 'Kolaborasi', label: 'Kolaborasi', description: 'Bekerja sama efektif dan saling menghargai' },
  { value: 'Kemandirian', label: 'Kemandirian', description: 'Regulasi diri dan inisiatif belajar' },
  { value: 'Kesehatan', label: 'Kesehatan', description: 'Kebugaran fisik dan kesejahteraan mental' },
  { value: 'Komunikasi', label: 'Komunikasi', description: 'Menyimak, berbicara, dan menyampaikan gagasan' },
];
