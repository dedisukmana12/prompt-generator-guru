import { useMemo, useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import { CATEGORIES } from '../data/aiTargets';
import { ALL_MODULES } from '../data/modules';
import { CategoryId, PrompterModule } from '../types/prompter';
import { ModuleIcon } from './ModuleIcon';

interface CatalogHomeProps {
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  onSelectModule: (moduleId: string) => void;
  onOpenGuide: () => void;
  savedCount: number;
}

const BANNER_IMG = '/src/assets/images/educator_studio_banner_1797125088674.jpg';

export function CatalogHome({
  selectedCategory,
  onSelectCategory,
  onSelectModule,
  onOpenGuide,
  savedCount,
}: CatalogHomeProps) {
  const [query, setQuery] = useState('');
  const [bannerFailed, setBannerFailed] = useState(false);

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_MODULES.filter((mod) => {
      const catMatch = selectedCategory === 'all' || mod.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        mod.name,
        mod.shortName,
        mod.summary,
        mod.categoryLabel,
        ...mod.highlights,
        ...mod.metaTags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Editorial Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-[#1B2A4A] border border-slate-200/80 min-h-[250px] flex items-center">
        {!bannerFailed ? (
          <img
            src={BANNER_IMG}
            alt="Meja kerja guru Indonesia dengan catatan perangkat ajar dan cahaya pagi"
            referrerPolicy="no-referrer"
            onError={() => setBannerFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F1A2E] via-[#1B2A4A] to-[#243B63]" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F1A2E]/95 via-[#1B2A4A]/88 to-[#1B2A4A]/45"
          aria-hidden="true"
        />

        <div className="relative z-10 p-7 sm:p-10 max-w-2xl">
          <p className="text-xs font-medium text-amber-300 tracking-wide">
            Lintas jenjang PAUD · SD · SMP · SMA · SMK
          </p>
          <h1
            className="mt-2.5 text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Generator Prompt Pembelajaran untuk Guru Indonesia
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
            Isi formulir terstruktur berjangkar Tujuan Pembelajaran, buat prompt siap tempel ke 10 AI web, atau jalankan langsung untuk menyusun perangkat ajar Anda.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectModule('rpp-asesmen')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5B301] text-[#0F1A2E] text-sm font-bold hover:bg-[#D99E00] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mulai RPP & Asesmen
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenGuide}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 text-white border border-white/25 hover:bg-white/20 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Lihat Alur Rantai LK 6
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300 font-mono tabular-nums">
            <span>18 modul prompter</span>
            <span aria-hidden="true">·</span>
            <span>Tanpa akun</span>
            <span aria-hidden="true">·</span>
            <span>{savedCount} tersimpan di Pustaka</span>
          </div>
        </div>
      </section>

      {/* Search & Category Filter Bar */}
      <section aria-label="Filter katalog prompter" className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari prompter (mis. RPP, Asesmen, LKPD, Pantun, LK 6)..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1B2A4A] focus:ring-2 focus:ring-[#1B2A4A]/15"
            />
          </div>
          <p className="text-xs text-slate-500 font-mono tabular-nums">
            Menampilkan {filteredModules.length} dari {ALL_MODULES.length} prompter
          </p>
        </div>

        {/* Segmented Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            const count =
              cat.id === 'all'
                ? ALL_MODULES.length
                : ALL_MODULES.filter((m) => m.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1B2A4A] text-white border-[#1B2A4A]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span>{cat.shortLabel}</span>
                <span
                  className={`font-mono tabular-nums text-[11px] ${
                    active ? 'text-amber-300' : 'text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Module Catalog Grid */}
      {filteredModules.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="text-base font-bold text-[#0F1A2E]">Prompter tidak ditemukan</p>
          <p className="text-sm text-slate-500 mt-1">
            Coba kata kunci lain atau tampilkan semua kategori modul.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              onSelectCategory('all');
            }}
            className="mt-4 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1B2A4A] text-white hover:bg-[#243B63] transition-colors cursor-pointer"
          >
            Tampilkan Semua 18 Prompter
          </button>
        </div>
      ) : (
        <section
          aria-label="Daftar 18 modul prompter"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {filteredModules.map((mod: PrompterModule) => (
            <article
              key={mod.id}
              className="bg-white border border-slate-200 hover:border-[#1B2A4A]/50 rounded-xl p-6 flex flex-col transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#1B2A4A] flex items-center justify-center shrink-0">
                  <ModuleIcon name={mod.iconName} className="w-5 h-5" />
                </div>
                <span className="text-xs text-slate-500 font-medium text-right">
                  {mod.categoryLabel}
                </span>
              </div>

              <h2 className="text-lg font-bold text-[#0F1A2E] tracking-tight">{mod.name}</h2>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{mod.summary}</p>

              <div className="mt-3 text-xs text-slate-500 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                {mod.metaTags.map((tag, idx) => (
                  <span key={tag} className="inline-flex items-center gap-1.5">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 flex-1">
                {mod.highlights.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                    <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B2A4A] text-white text-xs font-semibold hover:bg-[#243B63] transition-colors whitespace-nowrap cursor-pointer"
              >
                Buka {mod.shortName}
                <ArrowRight className="w-3.5 h-3.5 text-[#F5B301]" aria-hidden="true" />
              </button>
            </article>
          ))}
        </section>
      )}

      {/* 5-Step Quick Onboarding Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-base font-bold text-[#0F1A2E]">Cara Memakai GuruPrompter</h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { num: '01', title: 'Pilih Prompter', desc: 'Pilih salah satu dari 18 modul sesuai kebutuhan kelas.' },
            { num: '02', title: 'Isi Formulir', desc: 'Masukkan identitas, TP, atau pakai Isi Contoh Cepat.' },
            { num: '03', title: 'Generate Prompt', desc: 'Tekan Generate untuk menyusun prompt terstruktur.' },
            { num: '04', title: 'Kirim / Jalankan AI', desc: 'Tempel ke 10 AI web atau jalankan langsung di aplikasi.' },
            { num: '05', title: 'Simpan ke Pustaka', desc: 'Rancangan otomatis tersimpan lokal & bisa diekspor JSON.' },
          ].map((step) => (
            <div key={step.num} className="pt-3 border-t border-slate-200">
              <div className="font-mono text-xs font-bold text-amber-700 tabular-nums">{step.num}.</div>
              <h3 className="mt-1 text-sm font-bold text-[#0F1A2E]">{step.title}</h3>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
