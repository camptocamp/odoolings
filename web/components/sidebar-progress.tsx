'use client';
import { Flame } from 'lucide-react';
import { isJourneyChapter } from '@/lib/chapter-id';
import { streak, useProgress } from '@/lib/progress';
import { TOTAL_CHAPTERS } from '@/lib/shared';

// The floating pill is hidden below `sm`, so on a phone the progress sits at the top of the menu.
export function SidebarProgress() {
  const progress = useProgress();
  if (!progress) return null;

  const done = Object.keys(progress.done).filter(isJourneyChapter).length;
  const s = streak(progress.days);
  const pct = Math.round((done / TOTAL_CHAPTERS) * 100);

  return (
    <div className="flex items-center gap-3 rounded-lg border bg-fd-background px-3 py-2 text-xs font-medium sm:hidden">
      <span
        className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-fd-muted"
        role="progressbar"
        aria-label="Chapters completed"
        aria-valuemin={0}
        aria-valuemax={TOTAL_CHAPTERS}
        aria-valuenow={done}
      >
        <span
          className="absolute inset-y-0 left-0 rounded-full bg-brand"
          style={{ width: `${pct}%` }}
        />
      </span>
      {done}/{TOTAL_CHAPTERS} chapters
      {s > 1 && (
        <span className="flex items-center gap-0.5 text-fd-primary">
          <Flame className="size-3.5" />
          {s}
        </span>
      )}
    </div>
  );
}
