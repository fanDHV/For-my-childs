import { SubjectAccentColor } from '../types/quiz';

export interface SubjectStyleTokens {
  surfaceTint: string;
  accentText: string;
  accentBg: string;
  accentBgHover: string;
  accentBorder: string;
  ringColor: string;
}

export function getSubjectStyles(
  accentColor: SubjectAccentColor = 'emerald'
): SubjectStyleTokens {
  switch (accentColor) {
    case 'cobalt':
      return {
        surfaceTint: 'bg-blue-50/70',
        accentText: 'text-blue-700',
        accentBg: 'bg-blue-600',
        accentBgHover: 'hover:bg-blue-700',
        accentBorder: 'border-blue-200',
        ringColor: 'focus-visible:ring-blue-500',
      };
    case 'amber':
      return {
        surfaceTint: 'bg-amber-50/70',
        accentText: 'text-amber-700',
        accentBg: 'bg-amber-600',
        accentBgHover: 'hover:bg-amber-700',
        accentBorder: 'border-amber-200',
        ringColor: 'focus-visible:ring-amber-500',
      };
    case 'emerald':
      return {
        surfaceTint: 'bg-emerald-50/70',
        accentText: 'text-emerald-700',
        accentBg: 'bg-emerald-600',
        accentBgHover: 'hover:bg-emerald-700',
        accentBorder: 'border-emerald-200',
        ringColor: 'focus-visible:ring-emerald-500',
      };
    case 'terracotta':
      return {
        surfaceTint: 'bg-orange-50/70',
        accentText: 'text-orange-700',
        accentBg: 'bg-orange-600',
        accentBgHover: 'hover:bg-orange-700',
        accentBorder: 'border-orange-200',
        ringColor: 'focus-visible:ring-orange-500',
      };
    case 'violet':
      return {
        surfaceTint: 'bg-violet-50/70',
        accentText: 'text-violet-700',
        accentBg: 'bg-violet-600',
        accentBgHover: 'hover:bg-violet-700',
        accentBorder: 'border-violet-200',
        ringColor: 'focus-visible:ring-violet-500',
      };
    case 'rose':
      return {
        surfaceTint: 'bg-rose-50/70',
        accentText: 'text-rose-700',
        accentBg: 'bg-rose-600',
        accentBgHover: 'hover:bg-rose-700',
        accentBorder: 'border-rose-200',
        ringColor: 'focus-visible:ring-rose-500',
      };
  }
}
