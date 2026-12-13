export type CategoryId =
  | 'all'
  | 'perencanaan'
  | 'asesmen'
  | 'media'
  | 'kreatif'
  | 'lk6';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export type FieldKind =
  | 'text'
  | 'textarea'
  | 'number'
  | 'select'
  | 'radioCards'
  | 'checkboxGroup'
  | 'composition';

export interface FieldOption {
  value: string;
  label: string;
  description?: string;
}

export interface CompositionItem {
  key: string;
  label: string;
  defaultValue: number;
}

export interface FormField {
  id: string;
  label: string;
  kind: FieldKind;
  required?: boolean;
  placeholder?: string;
  helperText?: string;
  colSpan?: 1 | 2;
  min?: number;
  max?: number;
  rows?: number;
  options?: FieldOption[];
  compositionItems?: CompositionItem[];
  compositionTargetField?: string;
}

export interface FormSection {
  title: string;
  description: string;
  fields: FormField[];
}

export interface GeneratedPromptBlock {
  id: string;
  label: string;
  targetType: 'chat' | 'image' | 'video';
  content: string;
}

export type FormValues = Record<string, string | number | string[] | Record<string, number>>;

export interface PrompterModule {
  id: string;
  name: string;
  shortName: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  iconName: string;
  summary: string;
  subtitle: string;
  highlights: string[];
  metaTags: string[];
  chainStep?: {
    step: number;
    total: number;
    prevId?: string;
    nextId?: string;
    label: string;
  };
  sections: FormSection[];
  defaultValues: FormValues;
  sampleValues: FormValues;
  validate?: (values: FormValues) => string | null;
  buildPrompts: (values: FormValues) => GeneratedPromptBlock[];
}

export interface SavedPromptItem {
  id: string;
  moduleId: string;
  moduleName: string;
  title: string;
  subject: string;
  level: string;
  createdAt: number;
  prompts: GeneratedPromptBlock[];
  formSnapshot?: FormValues;
}

export interface AIWebTarget {
  id: string;
  name: string;
  url: string;
  kind: 'chat' | 'image' | 'video';
  note: string;
}
