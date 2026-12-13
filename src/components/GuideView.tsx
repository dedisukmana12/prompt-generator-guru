import { ArrowRight } from 'lucide-react';

interface GuideViewProps {
  onSelectModule: (moduleId: string) => void;
  onBackCatalog: () => void;
}

export function GuideView({ onSelectModule, onBackCatalog }: GuideViewProps) {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-[#0F1A2E] tracking-tight">
          Panduan & Alur Rantai Pembelajaran Mendalam
        </h1>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
          GuruPrompter dirancang agar guru tidak perlu menghafal teknik prompt engineering yang rumit.
          Setiap modul mengunci Tujuan Pembelajaran (TP), kerangka pedagogis resmi, dan daftar larangan
          agar keluaran AI akurat, kontekstual, dan siap dipakai di kelas Indonesia.
        </p>
      </div>

      {/* 3-Step LK 6 Chain */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-[#0F1A2E]">Rantai 3 Langkah LK 6 (Pembelajaran Mendalam)</h2>
        <p className="mt-1 text-sm text-slate-600">
          Untuk menyusun bahan ajar mendalam yang konsisten dari satu unit utuh, jalankan 3 modul berikut secara berurutan:
        </p>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              id: 'konteks',
              step: 'Langkah 01',
              title: 'Konteks Prompter (LK 6.1)',
              desc: 'Menghasilkan tabel N konteks autentik (ilmiah, data, sosial, budaya lokal) sebagai alat berpikir HOTS C4–C6.',
              cta: 'Buka LK 6.1',
            },
            {
              id: 'matriks',
              step: 'Langkah 02',
              title: 'Matriks Prompter (LK 6.2)',
              desc: 'Tempel N konteks dari LK 6.1 untuk diturunkan menjadi N baris matriks berisi KKTP HOTS, sintaks model, dan media konkret.',
              cta: 'Buka LK 6.2',
            },
            {
              id: 'bahan-ajar-lk6',
              step: 'Langkah 03',
              title: 'Bahan Ajar (LK 6.3)',
              desc: 'Tempel N baris matriks dari LK 6.2 untuk membentuk N paket bahan ajar integratif berbasis Taksonomi SOLO.',
              cta: 'Buka LK 6.3',
            },
          ].map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs font-bold text-amber-700">{item.step}</span>
                <h3 className="mt-1 text-base font-bold text-[#0F1A2E]">{item.title}</h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectModule(item.id)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1B2A4A] hover:underline cursor-pointer"
              >
                {item.cta}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Best Practice Tips */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-[#0F1A2E]">Tips Praktis Memaksimalkan Hasil Prompt</h2>
        <div className="mt-4 divide-y divide-slate-100">
          {[
            {
              title: '01. Salin TP langsung dari CP/ATP atau Panduan Mapel',
              body: 'Semakin operasional Tujuan Pembelajaran yang Anda masukkan, semakin presisi kisi-kisi soal, rubrik, dan skenario aktivitas yang dihasilkan AI.',
            },
            {
              title: '02. Manfaatkan 2 Prompt Terpisah untuk Modul Visual',
              body: 'Modul Poster, Cerita Anak, PAUD Ceria, dan Video menyediakan dua tab prompt: Prompt 1 untuk naskah/struktur (AI Chat) dan Prompt 2 berbahasa Inggris bebas teks (no text) untuk AI Gambar/Video.',
            },
            {
              title: '03. Ekspor Pustaka JSON secara Berkala',
              body: 'Karena semua rancangan tersimpan lokal tanpa akun, gunakan tombol Ekspor JSON di menu Pustaka jika ingin memindahkan koleksi prompt ke laptop atau browser lain.',
            },
            {
              title: '04. Review & Sesuaikan dengan Karakter Murid Anda',
              body: 'Hasil AI adalah draf profesional pertama. Selalu periksa perhitungan kunci jawaban numerasi dan sesuaikan contoh budaya lokal dengan lingkungan sekolah Anda.',
            },
          ].map((tip) => (
            <div key={tip.title} className="py-4 first:pt-0 last:pb-0">
              <h3 className="text-sm font-bold text-[#0F1A2E]">{tip.title}</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{tip.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-5 border-t border-slate-200">
          <button
            type="button"
            onClick={onBackCatalog}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B2A4A] text-white text-xs font-semibold hover:bg-[#243B63] transition-colors cursor-pointer"
          >
            Kembali ke Katalog 18 Prompter
            <ArrowRight className="w-3.5 h-3.5 text-[#F5B301]" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
