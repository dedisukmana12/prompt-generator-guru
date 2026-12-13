import {
  BookHeart,
  BookMarked,
  BookOpen,
  Clapperboard,
  ClipboardCheck,
  Compass,
  Feather,
  FileSpreadsheet,
  FileText,
  Gamepad2,
  Image,
  Laptop,
  MonitorPlay,
  Presentation,
  SearchCheck,
  Sun,
  Table2,
  Zap,
} from 'lucide-react';

const ICONS = {
  FileText,
  Compass,
  ClipboardCheck,
  FileSpreadsheet,
  BookOpen,
  Sun,
  MonitorPlay,
  Clapperboard,
  Image,
  Presentation,
  Gamepad2,
  BookHeart,
  Feather,
  Zap,
  Laptop,
  SearchCheck,
  Table2,
  BookMarked,
} as const;

export function ModuleIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name as keyof typeof ICONS] ?? FileText;
  return <Icon className={className} aria-hidden="true" />;
}
