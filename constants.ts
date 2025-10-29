import { TriageLevel } from './types';

export const TRIAGE_LEVEL_CONFIG: Record<TriageLevel, { label: string; color: string; bgColor: string; textColor: string }> = {
  [TriageLevel.EMERGENCY]: {
    label: 'Emergency',
    color: 'border-red-500',
    bgColor: 'bg-red-500/10',
    textColor: 'text-red-400',
  },
  [TriageLevel.URGENT]: {
    label: 'Urgent',
    color: 'border-amber-500',
    bgColor: 'bg-amber-500/10',
    textColor: 'text-amber-400',
  },
  [TriageLevel.NON_URGENT]: {
    label: 'Non-Urgent',
    color: 'border-sky-500',
    bgColor: 'bg-sky-500/10',
    textColor: 'text-sky-400',
  },
};