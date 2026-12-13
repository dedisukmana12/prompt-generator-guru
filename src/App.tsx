import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  LayoutGrid,
  Menu,
  X,
} from 'lucide-react';
import { CATEGORIES } from './data/aiTargets';
import { ALL_MODULES, getModuleById } from './data/modules';
import {
  CategoryId,
  FormValues,
  GeneratedPromptBlock,
  SavedPromptItem,
} from './types/prompter';
import { loadLibrary, saveLibrary } from './utils/libraryStorage';
import { CatalogHome } from './components/CatalogHome';
import { GuideView } from './components/GuideView';
import { LibraryView } from './components/LibraryView';
import { ModuleIcon } from './components/ModuleIcon';
import { PrompterWorkspace } from './components/PrompterWorkspace';

type ActiveRoute =
  | { view: 'catalog' }
  | {
      view: 'module';
      moduleId: string;
      initialPrompts?: GeneratedPromptBlock[];
      initialFormSnapshot?: FormValues;
    }
  | { view: 'library' }
  | { view: 'guide' };

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>({ view: 'catalog' });
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [library, setLibrary] = useState<SavedPromptItem[]>(() => loadLibrary());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const notify = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const openModule = (
    moduleId: string,
    initialPrompts?: GeneratedPromptBlock[],
    initialFormSnapshot?: FormValues,
  ) => {
    setRoute({ view: 'module', moduleId, initialPrompts, initialFormSnapshot });
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCatalog = (cat?: CategoryId) => {
    if (cat) setSelectedCategory(cat);
    setRoute({ view: 'catalog' });
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveItem = (item: SavedPromptItem) => {
    setLibrary((prev) => {
      const next = [item, ...prev];
      saveLibrary(next);
      return next;
    });
  };

  const handleDeleteItem = (id: string) => {
    setLibrary((prev) => {
      const next = prev.filter((x) => x.id !== id);
      saveLibrary(next);
      return next;
    });
  };

  const handleImportItems = (incoming: SavedPromptItem[]): number => {
    let added = 0;
    setLibrary((prev) => {
      const ids = new Set(prev.map((x) => x.id));
      const merged = [...prev];
      for (const item of incoming) {
        if (!ids.has(item.id)) {
          merged.push(item);
          ids.add(item.id);
          added++;
        }
      }
      merged.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      saveLibrary(merged);
      return merged;
    });
    return added;
  };

  const activeModule = route.view === 'module' ? getModuleById(route.moduleId) : undefined;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      {/* Sidebar Brand */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200 shrink-0">
        <button
          type="button"
          onClick={() => openCatalog('all')}
          className="text-lg font-extrabold tracking-tight text-[#0F1A2E] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Guru<span className="text-amber-600">Prompter</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Tutup menu navigasi"
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Primary Sidebar Links */}
      <div className="p-3 border-b border-slate-200 space-y-1 shrink-0">
        <button
          type="button"
          onClick={() => openCatalog('all')}
          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            route.view === 'catalog'
              ? 'bg-[#1B2A4A] text-white'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <span className="inline-flex items-center gap-2.5 truncate">
            <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Katalog Prompter</span>
          </span>
          <span
            className={`font-mono tabular-nums text-[11px] ${
              route.view === 'catalog' ? 'text-amber-300' : 'text-slate-400'
            }`}
          >
            {ALL_MODULES.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setRoute({ view: 'library' });
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            route.view === 'library'
              ? 'bg-[#1B2A4A] text-white'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <span className="inline-flex items-center gap-2.5 truncate">
            <Bookmark className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pustaka Tersimpan</span>
          </span>
          <span
            className={`font-mono tabular-nums text-[11px] ${
              route.view === 'library' ? 'text-amber-300' : 'text-slate-400'
            }`}
          >
            {library.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setRoute({ view: 'guide' });
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            route.view === 'guide'
              ? 'bg-[#1B2A4A] text-white'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Panduan & Rantai LK 6</span>
        </button>
      </div>

      {/* Grouped 18 Modules Navigation */}
      <nav aria-label="Daftar 18 prompter" className="flex-1 overflow-y-auto p-3 space-y-5">
        {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
          const mods = ALL_MODULES.filter((m) => m.category === cat.id);
          return (
            <div key={cat.id}>
              <div className="px-3 mb-1.5 text-[11px] font-bold text-slate-400 tracking-wide">
                {cat.shortLabel}
              </div>
              <div className="space-y-0.5">
                {mods.map((mod) => {
                  const isActive = route.view === 'module' && route.moduleId === mod.id;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => openModule(mod.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                        isActive
                          ? 'bg-slate-100 text-[#0F1A2E] font-bold'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <ModuleIcon
                        name={mod.iconName}
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? 'text-amber-600' : 'text-slate-400'
                        }`}
                      />
                      <span className="truncate">{mod.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 fixed inset-y-0 left-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">{sidebarContent}</div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Strict 3-Zone Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Brand / Context Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => openCatalog('all')}
              className="lg:hidden text-base font-extrabold tracking-tight text-[#0F1A2E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Guru<span className="text-amber-600">Prompter</span>
            </button>
            <div className="hidden lg:flex items-center gap-2 text-sm text-slate-500 min-w-0">
              <button
                type="button"
                onClick={() => openCatalog('all')}
                className="hover:text-[#0F1A2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Beranda
              </button>
              {route.view === 'module' && activeModule && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="font-semibold text-[#0F1A2E] truncate">{activeModule.name}</span>
                </>
              )}
              {route.view === 'library' && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="font-semibold text-[#0F1A2E] whitespace-nowrap">Pustaka Tersimpan</span>
                </>
              )}
              {route.view === 'guide' && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="font-semibold text-[#0F1A2E] whitespace-nowrap">Panduan & Rantai LK 6</span>
                </>
              )}
            </div>
          </div>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => openCatalog('all')}
              className={`hover:text-[#0F1A2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.view === 'catalog' && selectedCategory !== 'lk6'
                  ? 'text-[#0F1A2E] font-semibold underline underline-offset-8 decoration-2 decoration-[#F5B301]'
                  : ''
              }`}
            >
              Katalog
            </button>
            <button
              type="button"
              onClick={() => openCatalog('lk6')}
              className={`hover:text-[#0F1A2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.view === 'catalog' && selectedCategory === 'lk6'
                  ? 'text-[#0F1A2E] font-semibold underline underline-offset-8 decoration-2 decoration-[#F5B301]'
                  : ''
              }`}
            >
              Rantai LK 6
            </button>
            <button
              type="button"
              onClick={() => setRoute({ view: 'library' })}
              className={`hover:text-[#0F1A2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.view === 'library'
                  ? 'text-[#0F1A2E] font-semibold underline underline-offset-8 decoration-2 decoration-[#F5B301]'
                  : ''
              }`}
            >
              Pustaka
            </button>
            <button
              type="button"
              onClick={() => setRoute({ view: 'guide' })}
              className={`hover:text-[#0F1A2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.view === 'guide'
                  ? 'text-[#0F1A2E] font-semibold underline underline-offset-8 decoration-2 decoration-[#F5B301]'
                  : ''
              }`}
            >
              Panduan
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            {route.view === 'library' ? (
              <button
                type="button"
                onClick={() => openCatalog('all')}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#1B2A4A] text-white hover:bg-[#243B63] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Buat Prompt Baru
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setRoute({ view: 'library' })}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#1B2A4A] text-white hover:bg-[#243B63] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Pustaka ({library.length})
              </button>
            )}
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {route.view === 'catalog' && (
            <CatalogHome
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onSelectModule={(id) => openModule(id)}
              onOpenGuide={() => setRoute({ view: 'guide' })}
              savedCount={library.length}
            />
          )}

          {route.view === 'module' && activeModule && (
            <PrompterWorkspace
              module={activeModule}
              initialPrompts={route.initialPrompts}
              initialFormSnapshot={route.initialFormSnapshot}
              onSelectModule={(id) => openModule(id)}
              onBackHome={() => openCatalog()}
              onSaveItem={handleSaveItem}
              onNotify={notify}
            />
          )}

          {route.view === 'library' && (
            <LibraryView
              items={library}
              onOpenInEditor={(item) =>
                openModule(item.moduleId, item.prompts, item.formSnapshot)
              }
              onDeleteItem={handleDeleteItem}
              onImportItems={handleImportItems}
              onBackCatalog={() => openCatalog('all')}
              onNotify={notify}
            />
          )}

          {route.view === 'guide' && (
            <GuideView
              onSelectModule={(id) => openModule(id)}
              onBackCatalog={() => openCatalog('all')}
            />
          )}
        </main>

        {/* Quiet Footer */}
        <footer className="border-t border-slate-200 bg-white px-6 py-4 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>GuruPrompter · Koleksi 18 Generator Prompt Pembelajaran Indonesia</span>
          <span>Data Pustaka tersimpan lokal di browser Anda · Ekspor JSON kapan saja</span>
        </footer>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#0F1A2E] text-white px-4 py-2.5 rounded-lg text-xs font-medium shadow-lg max-w-[90vw] text-center"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
