import { PrompterModule } from '../../types/prompter';
import { PART1_PLANNING_MODULES } from './part1Planning';
import { PART2_MEDIA_CREATIVE_MODULES } from './part2MediaCreative';
import { PART3_CBT_LK6_MODULES } from './part3CbtAndLk6';

// Ordered cleanly to showcase core teaching workflows first while keeping all 18 modules accessible
const byId = new Map<string, PrompterModule>(
  [...PART1_PLANNING_MODULES, ...PART2_MEDIA_CREATIVE_MODULES, ...PART3_CBT_LK6_MODULES].map((m) => [
    m.id,
    m,
  ]),
);

const DISPLAY_ORDER = [
  'mpi',
  'rpp',
  'video',
  'poster',
  'asesmen',
  'lkpd',
  'deck',
  'bahan-ajar',
  'rpp-asesmen',
  'game',
  'cerita',
  'sastra',
  'ice-breaking',
  'paud-ceria',
  'cbt',
  'konteks',
  'matriks',
  'bahan-ajar-lk6',
];

export const ALL_MODULES: PrompterModule[] = DISPLAY_ORDER.map((id) => byId.get(id)!).filter(Boolean);

export function getModuleById(id: string): PrompterModule | undefined {
  return byId.get(id);
}
