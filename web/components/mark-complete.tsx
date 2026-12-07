'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { cn } from '@/lib/cn';
import { chapterIdFromUrl, toggleDone, useProgress } from '@/lib/progress';

// Once the chapter is marked done the next step becomes the one clear action,
// instead of leaving the reader to spot the stock "next" card below.
export function MarkComplete({ next }: { next: { url: string; title: string } | null }) {
  const pathname = usePathname();
  const progress = useProgress();
  const chapter = chapterIdFromUrl(pathname);
  if (!chapter || !progress) return null;

  const done = !!progress.done[chapter];
  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => toggleDone(chapter)}
        aria-pressed={done}
        className={cn(
          'flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors cursor-pointer',
          done
            ? 'border-green-500 bg-green-500/10 text-green-600 dark:text-green-400'
            : 'hover:border-fd-primary hover:bg-fd-accent',
        )}
      >
        {done ? <CheckCircle2 className="size-4" /> : <Circle className="size-4" />}
        {done ? 'Chapter complete' : 'Mark chapter complete'}
      </button>
      {done && next ? (
        <Link
          href={next.url}
          className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-4 py-2 text-sm font-semibold text-fd-primary-foreground transition-colors hover:bg-fd-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring motion-reduce:transition-none"
        >
          Next: {next.title.replace(/^\d+\.\s*/, '')}
          <ArrowRight className="size-4" />
        </Link>
      ) : null}
    </div>
  );
}
