import type { CSSProperties } from 'react';
import { cn } from '@/lib/cn';

const COMMAND = '$ python odoolings.py check ch09';
const CHECKS = [
  { ok: true, text: 'model librefleet.vehicle exists' },
  { ok: true, text: 'field mileage is Float' },
  { ok: false, text: 'smart button shows service count' },
] as const;

/**
 * The checker as the hero's one visual. Pure CSS motion: the prompt types
 * itself and the results follow, and all of it is plain text from the first
 * paint. The stage is dark in both colour modes, so no dark: variants here.
 */
export function HeroTerminal() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 font-mono text-[13px] leading-7">
      <p className="hero-type text-(--hero-muted)" style={{ '--chars': COMMAND.length } as CSSProperties}>
        {COMMAND}
      </p>
      {CHECKS.map((c, i) => (
        <p
          key={c.text}
          className={cn('hero-line', c.ok ? 'text-green-400' : 'text-red-400')}
          style={{ '--i': i } as CSSProperties}
        >
          {c.ok ? '✔' : '✘'} {c.text}
        </p>
      ))}
      <p className="hero-line pl-4 text-(--hero-muted)" style={{ '--i': CHECKS.length } as CSSProperties}>
        hint: a computed Integer + a button of type &quot;object&quot;…
        <span aria-hidden className="hero-caret" />
      </p>
    </div>
  );
}
