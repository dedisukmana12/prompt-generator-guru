import { useMemo, useRef, useState } from 'react';
import {
  Copy,
  Download,
  ExternalLink,
  FolderOpen,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { ALL_MODULES } from '../data/modules';
import { SavedPromptItem } from '../types/prompter';
import {
  copyToClipboard,
  downloadJsonBackup,
  downloadMarkdown,
  formatPromptsAsMarkdown,
  slugify,
} from '../utils/libraryStorage';

interface LibraryViewProps {
  items: SavedPromptItem[];
  onOpenInEditor: (item: SavedPromptItem) => void;
  onDeleteItem: (id: string) => void;
  onImportItems: (incoming: SavedPromptItem[]) => number;
  onBackCatalog: () => void;
  onNotify: (message: string) => void;
}

export function LibraryView({
  items,
  onOpenInEditor,
  onDeleteItem,
  onImportItems,
  onBackCatalog,
  onNotify,
}: LibraryViewProps) {
  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (moduleFilter !== 'all' && it.moduleId !== moduleFilter) return false;
      if (!q) return true;
      return `${it.title} ${it.moduleName} ${it.subject} ${it.level}`.toLowerCase().includes(q);
    });
  }, [items, query, moduleFilter]);

  const handleExport = () => {
    if (!items.length) {
      onNotify('Pustaka masih kosong untuk diekspor');
      return;
    }
    downloadJsonBackup(items);
    onNotify('Pustaka berhasil diekspor ke file JSON');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) throw new Error('Format JSON bukan daftar');
        const valid: SavedPromptItem[] = parsed.filter(
          (x) => x && typeof x.id === 'string' && Array.isArray(x.prompts) && x.prompts.length > 0,
        );
        const added = onImportItems(valid);
        onNotify(`${added} rancangan baru berhasil diimpor ke Pustaka`);
      } catch {
        onNotify('File JSON tidak valid — pastikan hasil ekspor GuruPrompter');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0F1A2E] tracking-tight">Pustaka Tersimpan</h1>
            <p className="text-sm text-slate-600 mt-1">
              Seluruh prompt yang Anda simpan tersimpan aman secara lokal di perangkat ini.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Ekspor JSON
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#1B2A4A] text-white hover:bg-[#243B63] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              Impor JSON
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
        </div>

        {/* Search & Module Filter */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari judul rancangan, mapel, atau jenjang..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#1B2A4A]"
            />
          </div>
          <select
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value)}
            aria-label="Filter modul"
            className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:border-[#1B2A4A]"
          >
            <option value="all">Semua Modul ({items.length})</option>
            {ALL_MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Saved List */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <FolderOpen className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
          <h2 className="mt-3 text-base font-bold text-[#0F1A2E]">
            {items.length === 0 ? 'Belum ada prompt tersimpan' : 'Tidak ada rancangan yang cocok'}
          </h2>
          <p className="mt-1 text-sm text-slate-500 max-w-md mx-auto">
            {items.length === 0
              ? 'Buka salah satu prompter, tekan Generate Prompt, lalu pilih Simpan Pustaka agar rancangan Anda tersimpan di sini.'
              : 'Ubah kata kunci pencarian atau pilih filter modul lain.'}
          </p>
          <button
            type="button"
            onClick={onBackCatalog}
            className="mt-5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1B2A4A] text-white hover:bg-[#243B63] transition-colors cursor-pointer"
          >
            Jelajahi 18 Prompter
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {filtered.map((item) => {
            const dateStr = new Date(item.createdAt).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            });
            const isConfirming = confirmDeleteId === item.id;
            return (
              <div
                key={item.id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#0F1A2E] truncate">{item.title}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                    <span className="font-semibold text-[#1B2A4A]">{item.moduleName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.subject}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.level}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.prompts.length} blok prompt</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{dateStr}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <button
                    type="button"
                    onClick={() => onOpenInEditor(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#1B2A4A] text-white hover:bg-[#243B63] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    Buka
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyToClipboard(item.prompts[0]?.content ?? '');
                      onNotify(ok ? 'Prompt disalin ke clipboard' : 'Gagal menyalin');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Salin
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const md = formatPromptsAsMarkdown(item.title, item.moduleName, item.prompts);
                      downloadMarkdown(`${slugify(item.title)}.md`, md);
                      onNotify('File .md diunduh');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    .md
                  </button>

                  {isConfirming ? (
                    <div className="inline-flex items-center gap-1.5 pl-1">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteItem(item.id);
                          setConfirmDeleteId(null);
                          onNotify('Rancangan dihapus dari Pustaka');
                        }}
                        className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 whitespace-nowrap cursor-pointer"
                      >
                        Ya, Hapus
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 whitespace-nowrap cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(item.id)}
                      aria-label={`Hapus ${item.title}`}
                      className="inline-flex items-center justify-center p-1.5 text-slate-500 hover:text-red-600 border border-slate-200 hover:border-red-200 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
