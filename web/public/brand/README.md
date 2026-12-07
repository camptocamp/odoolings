# Odoolings brand assets

These files are rendered from the same mixed Geist Pixel wordmark and color tokens used
by the website. Regenerate the full set from `web/` with:

```bash
npm run brand:export
```

## Files

| File | Size | Intended use |
| --- | ---: | --- |
| `odoolings-wordmark-on-paper.png` | 2400×720 | Full wordmark on the white canvas |
| `odoolings-wordmark-on-ink.png` | 2400×720 | Full wordmark on the charcoal canvas |
| `odoolings-wordmark-ink-transparent.png` | 2400×720 | Transparent asset for light backgrounds |
| `odoolings-wordmark-paper-transparent.png` | 2400×720 | Transparent asset for dark backgrounds |
| `odoolings-social-card-paper.png` | 1200×630 | Light Open Graph/social post card |
| `odoolings-social-card-ink.png` | 1200×630 | Dark Open Graph/social post card |
| `odoolings-avatar-paper.png` | 1024×1024 | Light square profile/project mark |
| `odoolings-avatar-ink.png` | 1024×1024 | Dark square profile/project mark |

## Core colors

- Brand orange: `#ff680a` (PMS Orange 21 C), the `lings` letters on both canvases
- Brand grey: `#7a7f82` (PMS 431 C), the hue the site's grey surfaces are tinted from
- Paper: `#ffffff`
- Ink: `#15181a`

On the site, orange *text* on a light background uses the deeper `#b04300`, because the
brand orange is only 2.9:1 on white. The wordmark is a logotype, so it keeps the brand
orange. `npm run test:contrast` checks the site's colour pairs.

Use the transparent variants when placing the identity over another design. Keep clear
space around the wordmark and do not recolor individual glyphs: the neutral `Odoo` and
orange `lings` split is part of the identity.
