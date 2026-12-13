import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  FormField,
  FormValues,
  GeneratedPromptBlock,
  PrompterModule,
  SavedPromptItem,
} from '../types/prompter';
import { ModuleIcon } from './ModuleIcon';
import { PromptOutputPanel } from './PromptOutputPanel';

interface PrompterWorkspaceProps {
  module: PrompterModule;
  initialPrompts?: GeneratedPromptBlock[];
  initialFormSnapshot?: FormValues;
  onSelectModule: (moduleId: string) => void;
  onBackHome: () => void;
  onSaveItem: (item: SavedPromptItem) => void;
  onNotify: (message: string) => void;
}

export function PrompterWorkspace({
  module,
  initialPrompts,
  initialFormSnapshot,
  onSelectModule,
  onBackHome,
  onSaveItem,
  onNotify,
}: PrompterWorkspaceProps) {
  const [values, setValues] = useState<FormValues>(() =>
    initialFormSnapshot ? { ...module.defaultValues, ...initialFormSnapshot } : { ...module.defaultValues },
  );
  const [prompts, setPrompts] = useState<GeneratedPromptBlock[]>(() => initialPrompts ?? []);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [invalidFields, setInvalidFields] = useState<Set<string>>(new Set());
  const outputRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setValues(
      initialFormSnapshot
        ? { ...module.defaultValues, ...initialFormSnapshot }
        : { ...module.defaultValues },
    );
    setPrompts(initialPrompts ?? []);
    setErrorMsg(null);
    setInvalidFields(new Set());
  }, [module.id, initialFormSnapshot, initialPrompts]);

  const setFieldValue = (id: string, val: FormValues[string]) => {
    setValues((prev) => ({ ...prev, [id]: val }));
    if (invalidFields.has(id)) {
      setInvalidFields((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
    if (errorMsg) setErrorMsg(null);
  };

  const handleToggleCheckbox = (fieldId: string, optionValue: string) => {
    const current = Array.isArray(values[fieldId]) ? (values[fieldId] as string[]) : [];
    const exists = current.includes(optionValue);
    const next = exists ? current.filter((x) => x !== optionValue) : [...current, optionValue];
    setFieldValue(fieldId, next);
  };

  const handleCompositionChange = (fieldId: string, itemKey: string, numVal: number) => {
    const current =
      typeof values[fieldId] === 'object' && !Array.isArray(values[fieldId])
        ? ({ ...(values[fieldId] as Record<string, number>) } as Record<string, number>)
        : {};
    current[itemKey] = Math.max(0, Math.min(50, isNaN(numVal) ? 0 : numVal));
    setFieldValue(fieldId, current);
  };

  const handleFillSample = () => {
    setValues({ ...module.defaultValues, ...module.sampleValues });
    setInvalidFields(new Set());
    setErrorMsg(null);
    onNotify('Contoh terisi — silakan sesuaikan lalu klik Generate Prompt');
  };

  const handleReset = () => {
    setValues({ ...module.defaultValues });
    setPrompts([]);
    setInvalidFields(new Set());
    setErrorMsg(null);
    onNotify('Formulir dikosongkan');
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const missing = new Set<string>();

    for (const section of module.sections) {
      for (const field of section.fields) {
        if (!field.required) continue;
        const val = values[field.id];
        if (field.kind === 'number') {
          if (val === '' || val === undefined || Number(val) <= 0) missing.add(field.id);
        } else if (typeof val === 'string') {
          if (!val.trim()) missing.add(field.id);
        } else if (Array.isArray(val)) {
          if (!val.length) missing.add(field.id);
        } else if (val === undefined || val === null) {
          missing.add(field.id);
        }
      }
    }

    if (missing.size > 0) {
      setInvalidFields(missing);
      setErrorMsg('Lengkapi seluruh kolom bertanda wajib (*) sebelum membuat prompt.');
      onNotify('Mohon lengkapi kolom wajib terlebih dahulu');
      return;
    }

    if (module.validate) {
      const customErr = module.validate(values);
      if (customErr) {
        setErrorMsg(customErr);
        onNotify(customErr);
        return;
      }
    }

    setInvalidFields(new Set());
    setErrorMsg(null);
    const built = module.buildPrompts(values);
    setPrompts(built);
    onNotify(`Prompt ${module.name} berhasil dibuat`);

    if (window.innerWidth < 1024 && outputRef.current) {
      setTimeout(() => {
        outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  const handleSaveToLibrary = () => {
    if (!prompts.length) return;
    const title = String(values.nama || module.name).trim();
    const subject = String(values.mapel || values.audiens || values.moral || module.categoryLabel).trim();
    const level = String(values.jenjang || values.usia || 'Lintas Jenjang').trim();

    onSaveItem({
      id: `${module.id}-${Date.now().toString(36)}`,
      moduleId: module.id,
      moduleName: module.name,
      title,
      subject,
      level,
      createdAt: Date.now(),
      prompts,
      formSnapshot: values,
    });
    onNotify('Tersimpan di Pustaka perangkat Anda');
  };

  const renderField = (field: FormField) => {
    const isInvalid = invalidFields.has(field.id);
    const baseInputClass = `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B2A4A]/20 focus:border-[#1B2A4A] ${
      isInvalid ? 'border-red-500 bg-red-50/40' : 'border-slate-300 hover:border-slate-400'
    }`;

    return (
      <div key={field.id} className={field.colSpan === 2 ? 'sm:col-span-2' : ''}>
        <label htmlFor={`field-${field.id}`} className="block text-sm font-semibold text-slate-800 mb-1.5">
          {field.label}
          {field.required && <span className="text-red-600 ml-1" aria-hidden="true">*</span>}
        </label>

        {field.kind === 'text' && (
          <input
            id={`field-${field.id}`}
            type="text"
            value={String(values[field.id] ?? '')}
            onChange={(e) => setFieldValue(field.id, e.target.value)}
            placeholder={field.placeholder}
            className={baseInputClass}
          />
        )}

        {field.kind === 'number' && (
          <input
            id={`field-${field.id}`}
            type="number"
            min={field.min}
            max={field.max}
            value={Number(values[field.id] ?? 0)}
            onChange={(e) => setFieldValue(field.id, Number(e.target.value))}
            className={`${baseInputClass} font-mono tabular-nums`}
          />
        )}

        {field.kind === 'textarea' && (
          <textarea
            id={`field-${field.id}`}
            rows={field.rows ?? 3}
            value={String(values[field.id] ?? '')}
            onChange={(e) => setFieldValue(field.id, e.target.value)}
            placeholder={field.placeholder}
            className={`${baseInputClass} leading-relaxed`}
          />
        )}

        {field.kind === 'select' && (
          <select
            id={`field-${field.id}`}
            value={String(values[field.id] ?? '')}
            onChange={(e) => setFieldValue(field.id, e.target.value)}
            className={baseInputClass}
          >
            {(field.options ?? []).map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        )}

        {field.kind === 'radioCards' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(field.options ?? []).map((opt) => {
              const selected = String(values[field.id]) === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFieldValue(field.id, opt.value)}
                  className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#1B2A4A] bg-[#1B2A4A]/[0.04] ring-1 ring-[#1B2A4A]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0F1A2E]">{opt.label}</span>
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        selected ? 'border-[#1B2A4A] bg-[#1B2A4A]' : 'border-slate-300'
                      }`}
                    >
                      {selected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                  </div>
                  {opt.description && (
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{opt.description}</p>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {field.kind === 'checkboxGroup' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(field.options ?? []).map((opt) => {
              const selectedList = Array.isArray(values[field.id]) ? (values[field.id] as string[]) : [];
              const checked = selectedList.includes(opt.value);
              return (
                <label
                  key={opt.value}
                  className={`flex items-start gap-2.5 p-3 rounded-lg border transition-colors cursor-pointer ${
                    checked
                      ? 'border-[#1B2A4A]/60 bg-[#1B2A4A]/[0.03]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleToggleCheckbox(field.id, opt.value)}
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 accent-[#1B2A4A] shrink-0"
                  />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-slate-900">{opt.label}</span>
                    {opt.description && (
                      <span className="block text-xs text-slate-500 mt-0.5 leading-snug">
                        {opt.description}
                      </span>
                    )}
                  </span>
                </label>
              );
            })}
          </div>
        )}

        {field.kind === 'composition' && field.compositionItems && (
          <div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {field.compositionItems.map((item) => {
                const map = (values[field.id] as Record<string, number>) || {};
                const itemVal = map[item.key] ?? item.defaultValue;
                return (
                  <div key={item.key} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
                    <label
                      htmlFor={`comp-${field.id}-${item.key}`}
                      className="block text-xs font-semibold text-slate-700 mb-1.5 text-center"
                    >
                      {item.label}
                    </label>
                    <input
                      id={`comp-${field.id}-${item.key}`}
                      type="number"
                      min={0}
                      max={50}
                      value={itemVal}
                      onChange={(e) =>
                        handleCompositionChange(field.id, item.key, Number(e.target.value))
                      }
                      className="w-full rounded-md border border-slate-300 bg-white py-1.5 text-center text-base font-bold font-mono tabular-nums text-[#0F1A2E] focus:outline-none focus:border-[#1B2A4A]"
                    />
                  </div>
                );
              })}
            </div>
            {(() => {
              const map = (values[field.id] as Record<string, number>) || {};
              const sum = field.compositionItems.reduce((acc, it) => acc + (map[it.key] ?? 0), 0);
              const target = field.compositionTargetField
                ? Number(values[field.compositionTargetField] ?? 0)
                : sum;
              const matches = sum === target;
              return (
                <div
                  className={`mt-2.5 flex items-center gap-2 text-xs font-medium ${
                    matches ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {matches ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span className="font-mono tabular-nums">
                    Total komposisi: {sum} soal —{' '}
                    {matches
                      ? 'cocok dengan jumlah total soal'
                      : `belum sama dengan target (${target} soal)`}
                  </span>
                </div>
              );
            })()}
          </div>
        )}

        {field.helperText && <p className="mt-1 text-xs text-slate-500">{field.helperText}</p>}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Module Header Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1 hover:text-[#1B2A4A] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Katalog
              </button>
              <span aria-hidden="true">/</span>
              <span>{module.categoryLabel}</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1B2A4A] text-[#F5B301] flex items-center justify-center shrink-0">
                <ModuleIcon name={module.iconName} className="w-5 h-5" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-[#0F1A2E]">{module.name}</h1>
            </div>
            <p className="mt-2.5 text-sm text-slate-600 max-w-3xl leading-relaxed">{module.subtitle}</p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
              {module.metaTags.map((tag, i) => (
                <span key={tag} className="inline-flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">·</span>}
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleFillSample}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Isi Contoh Cepat
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {/* Rantai LK 6 Stepper */}
        {module.chainStep && (
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-xs font-medium text-slate-700">
              <span className="font-mono font-bold text-[#1B2A4A] tabular-nums">
                Langkah {module.chainStep.step}/{module.chainStep.total}
              </span>
              <span aria-hidden="true" className="text-slate-300">|</span>
              <div className="flex items-center gap-2">
                {[
                  { id: 'konteks', label: '1. LK 6.1 Konteks' },
                  { id: 'matriks', label: '2. LK 6.2 Matriks' },
                  { id: 'bahan-ajar-lk6', label: '3. LK 6.3 Bahan Ajar' },
                ].map((step) => (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => onSelectModule(step.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      module.id === step.id
                        ? 'bg-[#1B2A4A] text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {step.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {module.chainStep.prevId && (
                <button
                  type="button"
                  onClick={() => onSelectModule(module.chainStep!.prevId!)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#1B2A4A] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Langkah Sebelumnya
                </button>
              )}
              {module.chainStep.nextId && (
                <button
                  type="button"
                  onClick={() => onSelectModule(module.chainStep!.nextId!)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B2A4A] hover:underline cursor-pointer"
                >
                  Lanjut Langkah Berikutnya
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 2-Column Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Builder */}
        <form onSubmit={handleGenerate} className="lg:col-span-7 space-y-5">
          {module.sections.map((section, idx) => (
            <section key={section.title} className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="mb-4">
                <h2 className="text-base font-bold text-[#0F1A2E]">
                  {String(idx + 1).padStart(2, '0')}. {section.title}
                </h2>
                <p className="text-xs text-slate-500 mt-1">{section.description}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.fields.map(renderField)}
              </div>
            </section>
          ))}

          {errorMsg && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800 flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-slate-500">
              Kolom bertanda <span className="text-red-600 font-semibold">*</span> wajib diisi.
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1B2A4A] text-white text-sm font-bold hover:bg-[#243B63] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Wand2 className="w-4 h-4 text-[#F5B301]" aria-hidden="true" />
              Generate Prompt
            </button>
          </div>
        </form>

        {/* Output & AI Runner */}
        <div ref={outputRef} className="lg:col-span-5">
          <PromptOutputPanel
            module={module}
            prompts={prompts}
            documentTitle={String(values.nama || module.name)}
            onSaveToLibrary={handleSaveToLibrary}
            onNotify={onNotify}
          />
        </div>
      </div>
    </div>
  );
}
