import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  BookmarkPlus,
  Check,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  Play,
  Square,
  AlertCircle,
  FileCode2,
  FileText,
} from 'lucide-react';
import { AI_CHAT_TARGETS, AI_VISUAL_TARGETS } from '../data/aiTargets';
import { GeneratedPromptBlock, PrompterModule } from '../types/prompter';
import {
  copyToClipboard,
  downloadMarkdown,
  formatPromptsAsMarkdown,
  slugify,
} from '../utils/libraryStorage';

interface PromptOutputPanelProps {
  module: PrompterModule;
  prompts: GeneratedPromptBlock[];
  documentTitle: string;
  onSaveToLibrary: () => void;
  onNotify: (message: string) => void;
}

export function PromptOutputPanel({
  module,
  prompts,
  documentTitle,
  onSaveToLibrary,
  onNotify,
}: PromptOutputPanelProps) {
  const [activeBlockIdx, setActiveBlockIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'prompt' | 'ai'>('prompt');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [aiOutput, setAiOutput] = useState('');
  const [isRunningAi, setIsRunningAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setActiveBlockIdx(0);
    setViewMode('prompt');
    setAiOutput('');
    setAiError(null);
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsRunningAi(false);
  }, [module.id, prompts]);

  const currentBlock = prompts[activeBlockIdx] ?? prompts[0];

  const handleCopy = async (text: string, label: string, key = 'main') => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedId(key);
      onNotify(label);
      setTimeout(() => setCopiedId(null), 1800);
    } else {
      onNotify('Gagal menyalin ke clipboard.');
    }
  };

  const handleDownloadPrompt = () => {
    if (!prompts.length) return;
    const md = formatPromptsAsMarkdown(documentTitle || module.name, module.name, prompts);
    downloadMarkdown(`${slugify(documentTitle || module.id)}-prompt.md`, md);
    onNotify('Prompt diunduh sebagai file .md');
  };

  const handleDownloadAiResult = () => {
    if (!aiOutput.trim()) return;
    downloadMarkdown(`${slugify(documentTitle || module.id)}-hasil-ai.md`, aiOutput);
    onNotify('Hasil AI diunduh sebagai file .md');
  };

  const handleStopAi = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsRunningAi(false);
  };

  const handleRunWithAi = async () => {
    if (!currentBlock) return;
    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    setViewMode('ai');
    setAiOutput('');
    setAiError(null);
    setIsRunningAi(true);

    try {
      const response = await fetch('/api/ai/run-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: currentBlock.content,
          moduleTitle: module.name,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let errMsg = `Permintaan gagal (${response.status})`;
        try {
          const data = await response.json();
          if (data?.error) errMsg = data.error;
        } catch {
          // ignore JSON parse error
        }
        throw new Error(errMsg);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('Stream respons tidak tersedia.');
      }

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const rawEvent of events) {
          const line = rawEvent.trim();
          if (!line.startsWith('data:')) continue;
          const payloadStr = line.slice(5).trim();
          if (!payloadStr) continue;
          try {
            const payload = JSON.parse(payloadStr) as {
              type: string;
              text?: string;
              error?: string;
            };
            if (payload.type === 'chunk' && payload.text) {
              setAiOutput((prev) => prev + payload.text);
            } else if (payload.type === 'error') {
              setAiError(payload.error || 'Terjadi kesalahan saat memproses AI.');
            }
          } catch {
            // skip malformed event
          }
        }
      }
    } catch (err: unknown) {
      if ((err as { name?: string })?.name === 'AbortError') {
        onNotify('Generasi AI dihentikan.');
      } else {
        setAiError(err instanceof Error ? err.message : 'Gagal menghubungi layanan AI.');
      }
    } finally {
      setIsRunningAi(false);
      abortRef.current = null;
    }
  };

  if (!prompts.length) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 lg:sticky lg:top-20">
        <h3 className="text-base font-bold text-[#0F1A2E]">Pratinjau & Keluaran Prompt</h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Lengkapi formulir di samping lalu tekan <strong>Generate Prompt</strong>. Anda juga bisa
          menekan <strong>Isi Contoh Cepat</strong> untuk langsung melihat contoh prompt terstruktur.
        </p>
        <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5 text-sm text-slate-600">
          <div className="flex items-start gap-2.5">
            <span className="font-mono text-xs font-semibold text-[#1B2A4A] mt-0.5 tabular-nums">01.</span>
            <span>Prompt disusun rapi dengan jangkar TP, konfigurasi, dan larangan anti-halusinasi.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <span className="font-mono text-xs font-semibold text-[#1B2A4A] mt-0.5 tabular-nums">02.</span>
            <span>Salin ke 10 platform AI web favorit atau jalankan langsung di halaman ini.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <span className="font-mono text-xs font-semibold text-[#1B2A4A] mt-0.5 tabular-nums">03.</span>
            <span>Simpan ke Pustaka lokal di browser Anda agar bisa dipakai ulang kapan saja.</span>
          </div>
        </div>
      </div>
    );
  }

  const wordCount = currentBlock.content.split(/\s+/).filter(Boolean).length;
  const charCount = currentBlock.content.length;
  const isVisualTab = currentBlock.targetType === 'image' || currentBlock.targetType === 'video';
  const externalTargets = isVisualTab
    ? AI_VISUAL_TARGETS.filter((t) => t.kind === currentBlock.targetType)
    : AI_CHAT_TARGETS;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden lg:sticky lg:top-20">
      {/* Header & Mode Switch */}
      <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/70">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h3 className="text-sm font-bold text-[#0F1A2E]">Hasil Prompt Siap Pakai</h3>
            <p className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
              {wordCount} kata · {charCount} karakter
            </p>
          </div>
          <div className="inline-flex items-center p-0.5 bg-slate-200/80 rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode('prompt')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'prompt'
                  ? 'bg-white text-[#0F1A2E] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileCode2 className="w-3.5 h-3.5" aria-hidden="true" />
              Teks Prompt
            </button>
            <button
              type="button"
              onClick={() => setViewMode('ai')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'ai'
                  ? 'bg-white text-[#0F1A2E] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              Hasil AI
            </button>
          </div>
        </div>

        {/* Dual-Prompt Sub-tabs (for Poster, Cerita Anak, PAUD Ceria, Video) */}
        {prompts.length > 1 && (
          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {prompts.map((block, idx) => (
              <button
                key={block.id}
                type="button"
                onClick={() => {
                  setActiveBlockIdx(idx);
                  setViewMode('prompt');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeBlockIdx === idx
                    ? 'bg-[#1B2A4A] text-white border-[#1B2A4A]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {block.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Output Body */}
      <div className="p-5">
        {viewMode === 'prompt' ? (
          <>
            <pre className="bg-[#0F1A2E] text-slate-100 rounded-lg p-4 text-xs leading-relaxed font-mono max-h-[420px] overflow-auto whitespace-pre-wrap break-words">
              {currentBlock.content}
            </pre>

            {/* Primary Actions */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  handleCopy(currentBlock.content, 'Prompt berhasil disalin ke clipboard', 'copy-main')
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1B2A4A] text-white hover:bg-[#243B63] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedId === 'copy-main' ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                {copiedId === 'copy-main' ? 'Tersalin' : 'Salin Prompt'}
              </button>

              {currentBlock.targetType === 'chat' && (
                <button
                  type="button"
                  onClick={handleRunWithAi}
                  disabled={isRunningAi}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#F5B301] text-[#0F1A2E] hover:bg-[#D99E00] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  {isRunningAi ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  Jalankan Langsung
                </button>
              )}

              <button
                type="button"
                onClick={onSaveToLibrary}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                Simpan Pustaka
              </button>

              <button
                type="button"
                onClick={handleDownloadPrompt}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Unduh .md
              </button>
            </div>

            {/* 10 AI Web Launcher */}
            <div className="mt-5 pt-4 border-t border-slate-200">
              <div className="flex items-baseline justify-between gap-2 mb-2.5">
                <h4 className="text-xs font-bold text-[#0F1A2E]">
                  {isVisualTab
                    ? `Buka di AI ${currentBlock.targetType === 'image' ? 'Gambar' : 'Video'}`
                    : 'Kirim ke 10 AI Web'}
                </h4>
                <span className="text-xs text-slate-500">Otomatis menyalin prompt lalu buka tab</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-1.5">
                {externalTargets.map((ai) => (
                  <a
                    key={ai.id}
                    href={ai.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      void copyToClipboard(currentBlock.content);
                      onNotify(`Prompt disalin — tempel (Ctrl+V) di ${ai.name}`);
                    }}
                    title={ai.note}
                    className="inline-flex items-center justify-between gap-1.5 px-2.5 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span className="truncate">{ai.name}</span>
                    <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* AI Runner Output Tab */
          <div>
            <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
              <div className="text-xs text-slate-600">
                {isRunningAi
                  ? 'Sedang menyusun perangkat pembelajaran...'
                  : aiOutput
                  ? 'Hasil generasi selesai — siap salin atau unduh.'
                  : 'Tekan Jalankan Langsung untuk mengeksekusi prompt di sini.'}
              </div>
              <div className="flex items-center gap-2">
                {isRunningAi ? (
                  <button
                    type="button"
                    onClick={handleStopAi}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Square className="w-3 h-3" aria-hidden="true" />
                    Hentikan
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleRunWithAi}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#1B2A4A] text-white hover:bg-[#243B63] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-3 h-3" aria-hidden="true" />
                    {aiOutput ? 'Jalankan Ulang' : 'Jalankan Sekarang'}
                  </button>
                )}
              </div>
            </div>

            {aiError && (
              <div className="mb-3 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Tidak dapat menjalankan AI secara langsung</p>
                  <p className="mt-0.5 text-red-700">{aiError}</p>
                </div>
              </div>
            )}

            {aiOutput ? (
              <>
                <div className="bg-white border border-slate-200 rounded-lg p-4 max-h-[480px] overflow-auto ai-prose text-sm">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{aiOutput}</ReactMarkdown>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(aiOutput, 'Hasil AI berhasil disalin', 'copy-ai')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#1B2A4A] text-white hover:bg-[#243B63] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedId === 'copy-ai' ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {copiedId === 'copy-ai' ? 'Tersalin' : 'Salin Hasil AI'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadAiResult}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    Unduh Hasil .md
                  </button>
                </div>
              </>
            ) : !isRunningAi && !aiError ? (
              <div className="border border-dashed border-slate-200 rounded-lg p-8 text-center">
                <p className="text-sm font-medium text-slate-700">Belum ada hasil AI</p>
                <p className="text-xs text-slate-500 mt-1">
                  Klik tombol <strong>Jalankan Sekarang</strong> untuk mengeksekusi prompt aktif tanpa meninggalkan halaman.
                </p>
              </div>
            ) : (
              <div className="border border-slate-200 rounded-lg p-6 flex items-center justify-center gap-2.5 text-sm text-slate-600">
                <Loader2 className="w-4 h-4 animate-spin text-[#1B2A4A]" aria-hidden="true" />
                <span>Menyusun hasil pembelajaran...</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
