import type { ReactNode } from 'react';
import type { ProjectStatus } from '@/lib/types';

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'rose' | 'ink' }) {
  const tones = {
    neutral: 'bg-powder/50 text-ink',
    rose: 'bg-rose/15 text-rose',
    ink: 'bg-ink text-bg',
  };
  return <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${tones[tone]}`}>{children}</span>;
}

export const statusLabel: Record<ProjectStatus, string> = {
  completed: 'Terminé',
  in_progress: 'En cours',
  experimental: 'Expérimental',
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const tone = status === 'completed' ? 'ink' : status === 'in_progress' ? 'rose' : 'neutral';
  return <Badge tone={tone}>{statusLabel[status]}</Badge>;
}
