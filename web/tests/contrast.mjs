// node tests/contrast.mjs [path/to/global.css]
//
// The brand orange is too pale to carry text on white (2.9:1), so the tokens in
// app/global.css split it into a vivid fill and a deeper text shade. This checks
// every text and surface pair the UI uses, in both colour modes, against WCAG AA,
// so a retheme cannot quietly drop below it. Token values must be #rrggbb.
import { readFileSync } from 'node:fs';

const css = readFileSync(process.argv[2] ?? 'app/global.css', 'utf8');

function tokens(selector) {
  const block = css.match(new RegExp(`(?:^|\\n)${selector}\\s*\\{([\\s\\S]*?)\\n\\}`))?.[1] ?? '';
  return Object.fromEntries(
    [...block.matchAll(/(--[\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)].map((m) => [m[1], m[2].toLowerCase()]),
  );
}

const root = { ...tokens('@theme static'), ...tokens(':root') };
const modes = { light: root, dark: { ...root, ...tokens('\\.dark') } };

const channel = (hex, i) => {
  const v = parseInt(hex.slice(1 + 2 * i, 3 + 2 * i), 16) / 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex) => 0.2126 * channel(hex, 0) + 0.7152 * channel(hex, 1) + 0.0722 * channel(hex, 2);
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const TEXT = 4.5; // WCAG AA, normal text
const UI = 3; // WCAG AA, UI components and large graphics

const surfaces = [
  '--color-fd-background',
  '--color-fd-card',
  '--color-fd-muted',
  '--tone-sage',
  '--tone-sand',
  '--tone-sky',
  '--tone-violet',
];
const pairs = [
  ...surfaces.flatMap((s) =>
    ['--color-fd-foreground', '--color-fd-muted-foreground', '--color-fd-primary'].map((t) => [t, s, TEXT]),
  ),
  ['--color-fd-card-foreground', '--color-fd-card', TEXT],
  ['--color-fd-popover-foreground', '--color-fd-popover', TEXT],
  ['--color-fd-secondary-foreground', '--color-fd-secondary', TEXT],
  ['--color-fd-accent-foreground', '--color-fd-accent', TEXT],
  ['--color-fd-primary-foreground', '--color-fd-primary', TEXT],
  ['--color-fd-ring', '--color-fd-background', UI],
  ['--color-brand-ink', '--color-brand', TEXT],
  ['--color-brand', '--hero-surface', UI],
  ['--hero-foreground', '--hero-surface', TEXT],
  ['--hero-muted', '--hero-surface', TEXT],
];

const failures = new Set();
let checked = 0;
for (const [mode, t] of Object.entries(modes)) {
  for (const [fg, bg, min] of pairs) {
    const missing = [fg, bg].find((name) => !t[name]);
    if (missing) {
      failures.add(`missing token ${missing} (a #rrggbb value in app/global.css)`);
      continue;
    }
    checked++;
    const ratio = contrast(t[fg], t[bg]);
    if (ratio < min) {
      failures.add(`${mode}: ${fg} ${t[fg]} on ${bg} ${t[bg]} is ${ratio.toFixed(2)}:1, needs ${min}:1`);
    }
  }
}

if (failures.size > 0) {
  console.error(`contrast: ${failures.size} problem(s) in the colour tokens`);
  for (const f of failures) console.error('  ' + f);
  process.exit(1);
}
console.log(`contrast: ${checked} pairs meet WCAG AA in light and dark`);
