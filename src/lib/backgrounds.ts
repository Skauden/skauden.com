// Page backgrounds from the theme lab: a pattern or a soft light behind everything on the page
// (grid lines, dots, aurora…). Drawn by a `.site-bg` layer at the back of the page; the colours
// come from the theme (--text / --accent), so they suit light and dark sites.

export type BgKind = 'none' | 'grid' | 'dots' | 'diagonal' | 'spotlight' | 'aurora' | 'mesh' | 'grain';

export type SiteBg = {
  kind: BgKind;
  /** How strong, 0–100. */
  amount?: number;
  /** Cell size of grid lines / dots / diagonal lines, in px. */
  size?: number;
  /** Fades the pattern out toward the edges (none, round the middle, from the top, from the bottom). */
  fade?: 'none' | 'center' | 'top' | 'bottom';
  /** Use the accent colour instead of the text colour. */
  accent?: boolean;
  /** Moves slowly. */
  move?: boolean;
  /** Lights up around the mouse (grid lines, dots, diagonal lines). */
  glow?: boolean;
};

export const BACKGROUNDS: { id: BgKind; label: string; note: string }[] = [
  { id: 'none', label: 'None', note: 'Plain colour' },
  { id: 'grid', label: 'Grid lines', note: 'Fine graph-paper lines' },
  { id: 'dots', label: 'Dots', note: 'A dotted grid' },
  { id: 'diagonal', label: 'Diagonal', note: 'Thin slanted lines' },
  { id: 'spotlight', label: 'Spotlight', note: 'Light from the top' },
  { id: 'aurora', label: 'Aurora', note: 'Soft colour clouds' },
  { id: 'mesh', label: 'Mesh', note: 'Gradient in the corners' },
  { id: 'grain', label: 'Grain', note: 'Film-like texture' },
];

/** Shown for each kind until the person changes it. */
export const BG_DEFAULTS: Record<BgKind, Omit<SiteBg, 'kind'>> = {
  none: {},
  grid: { amount: 50, size: 36, fade: 'center' },
  dots: { amount: 55, size: 22, fade: 'center' },
  diagonal: { amount: 40, size: 16, fade: 'center' },
  spotlight: { amount: 55, fade: 'none', accent: true },
  aurora: { amount: 55, fade: 'none', accent: true, move: true },
  mesh: { amount: 50, fade: 'none', accent: true },
  grain: { amount: 45, fade: 'none' },
};

export const PATTERNED: BgKind[] = ['grid', 'dots', 'diagonal'];

/** Put a background on a `.site-bg` layer; null / none hides it. */
export function applyBg(el: HTMLElement | null | undefined, bg: SiteBg | null | undefined) {
  if (!el) return;
  const kind = bg?.kind ?? 'none';
  const d = BG_DEFAULTS[kind] ?? {};
  const v = { ...d, ...bg };
  el.dataset.bg = kind;
  el.style.setProperty('--bgx-a', String(Math.max(0, Math.min(100, v.amount ?? 50)) / 100));
  el.style.setProperty('--bgx-size', `${Math.max(8, Math.min(160, v.size ?? 36))}px`);
  el.dataset.bgFade = v.fade ?? 'none';
  el.toggleAttribute('data-bg-accent', !!v.accent);
  el.toggleAttribute('data-bg-move', !!v.move);
  el.toggleAttribute('data-bg-glow', !!v.glow && PATTERNED.includes(kind));
}

/** HTML attributes for a `.site-bg` rendered on the server (the real website). */
export function bgAttrs(bg: SiteBg | null | undefined): Record<string, string> {
  const kind = bg?.kind ?? 'none';
  const v = { ...(BG_DEFAULTS[kind] ?? {}), ...bg };
  const out: Record<string, string> = {
    'data-bg': kind,
    'data-bg-fade': v.fade ?? 'none',
    style: `--bgx-a: ${Math.max(0, Math.min(100, v.amount ?? 50)) / 100}; --bgx-size: ${Math.max(8, Math.min(160, v.size ?? 36))}px`,
  };
  if (v.accent) out['data-bg-accent'] = '';
  if (v.move) out['data-bg-move'] = '';
  if (v.glow && PATTERNED.includes(kind)) out['data-bg-glow'] = '';
  return out;
}

// Film grain: an SVG noise texture (grey speckles), tiled.
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

// The line / dot pattern at a given strength (used twice: the pattern, and its lit-up copy near the mouse).
const pat = (pct: string) => ({
  grid: `background-image: linear-gradient(to right, color-mix(in srgb, var(--bgx-c) ${pct}, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--bgx-c) ${pct}, transparent) 1px, transparent 1px); background-size: var(--bgx-size) var(--bgx-size);`,
  dots: `background-image: radial-gradient(circle, color-mix(in srgb, var(--bgx-c) ${pct}, transparent) 1.1px, transparent 1.7px); background-size: var(--bgx-size) var(--bgx-size);`,
  diagonal: `background-image: repeating-linear-gradient(45deg, color-mix(in srgb, var(--bgx-c) ${pct}, transparent) 0 1px, transparent 1px var(--bgx-size));`,
});
// Light pages: dark lines on white stand out much more than light lines on black, so they are
// drawn at about half the strength there (--is-light is 1 on a light page).
const base = pat('calc(var(--bgx-a) * 26% * (1 - var(--is-light, 0) * 0.55))');
const lit = pat('calc((50% + var(--bgx-a) * 45%) * (1 - var(--is-light, 0) * 0.45))');

export const BG_CSS = `
.site-bg { position: absolute; inset: 0; z-index: -1; pointer-events: none; overflow: hidden; --bgx-c: var(--text, #fff); }
.site-bg[data-bg="spotlight"], .site-bg[data-bg="aurora"], .site-bg[data-bg="mesh"], .site-bg[data-bg="grain"] { opacity: calc(1 - var(--is-light, 0) * 0.35); }
.site-bg[data-bg="none"], .site-bg:not([data-bg]) { display: none; }
.site-bg[data-bg-accent] { --bgx-c: var(--accent, #6c8cff); }
.site-bg::before, .site-bg::after { content: ''; position: absolute; inset: 0; background-position: center; }
.site-bg::after { display: none; }
.site-bg[data-bg-fade="center"] { -webkit-mask-image: radial-gradient(ellipse 75% 70% at 50% 50%, #000 35%, transparent 100%); mask-image: radial-gradient(ellipse 75% 70% at 50% 50%, #000 35%, transparent 100%); }
.site-bg[data-bg-fade="top"] { -webkit-mask-image: linear-gradient(to bottom, #000 10%, transparent 90%); mask-image: linear-gradient(to bottom, #000 10%, transparent 90%); }
.site-bg[data-bg-fade="bottom"] { -webkit-mask-image: linear-gradient(to top, #000 10%, transparent 90%); mask-image: linear-gradient(to top, #000 10%, transparent 90%); }

.site-bg[data-bg="grid"]::before { ${base.grid} }
.site-bg[data-bg="dots"]::before { ${base.dots} }
.site-bg[data-bg="diagonal"]::before { ${base.diagonal} }
/* Lit-up copy of the pattern, only round the mouse. A small round window (.bgx-spot) moves with
   the mouse, and the full-size lit pattern inside it (.bgx-spot-in) moves the other way, so it
   stays lined up with the page's pattern. Both only move (no redraw), which keeps the graphics
   card quiet; repainting a full-screen masked layer on every mouse move was very heavy. */
.bgx-spot { display: none; position: absolute; left: 0; top: 0; width: 380px; height: 380px; overflow: hidden; will-change: transform; transform: translate(-9999px, -9999px);
  -webkit-mask-image: radial-gradient(circle 190px at 50% 50%, #000, transparent 100%); mask-image: radial-gradient(circle 190px at 50% 50%, #000, transparent 100%); }
.site-bg[data-bg-glow] .bgx-spot { display: block; opacity: 0; transition: opacity .5s ease; }
.site-bg[data-bg-glow] .bgx-spot.on { opacity: 1; transition-duration: .2s; }
.bgx-spot-in { position: absolute; left: 0; top: 0; background-position: center; will-change: transform; }
.site-bg[data-bg="grid"] .bgx-spot-in { ${lit.grid} }
.site-bg[data-bg="dots"] .bgx-spot-in { ${lit.dots} }
.site-bg[data-bg="diagonal"] .bgx-spot-in { ${lit.diagonal} }
.site-bg[data-bg-move][data-bg="grid"]::before, .site-bg[data-bg-move][data-bg="grid"]::after,
.site-bg[data-bg-move][data-bg="dots"]::before, .site-bg[data-bg-move][data-bg="dots"]::after { animation: bgx-pan 7s linear infinite; }
.site-bg[data-bg-move][data-bg="diagonal"]::before, .site-bg[data-bg-move][data-bg="diagonal"]::after { animation: bgx-pan-d 5s linear infinite; background-size: calc(var(--bgx-size) * 1.41421) calc(var(--bgx-size) * 1.41421); }
@keyframes bgx-pan { to { background-position: calc(50% + var(--bgx-size)) calc(50% + var(--bgx-size)); } }
@keyframes bgx-pan-d { to { background-position: calc(50% + var(--bgx-size) * 1.41421) 50%; } }

.site-bg[data-bg="spotlight"]::before { background: radial-gradient(ellipse 65% 60% at 50% -8%, color-mix(in srgb, var(--bgx-c) calc(var(--bgx-a) * 48%), transparent), transparent 72%); }
.site-bg[data-bg="spotlight"]::after { display: block; background: radial-gradient(ellipse 28% 40% at 50% -6%, color-mix(in srgb, var(--bgx-c) calc(var(--bgx-a) * 30%), transparent), transparent 70%); }
.site-bg[data-bg-move][data-bg="spotlight"]::before { animation: bgx-breathe 6s ease-in-out infinite alternate; }
@keyframes bgx-breathe { from { opacity: 0.75; } to { opacity: 1; } }

.site-bg[data-bg="aurora"]::before { inset: -20%; filter: blur(60px); opacity: calc(0.25 + var(--bgx-a) * 0.75);
  background:
    radial-gradient(38% 42% at 22% 28%, color-mix(in srgb, var(--bgx-c) 55%, transparent), transparent 70%),
    radial-gradient(34% 40% at 78% 22%, color-mix(in srgb, var(--bgx-c) 35%, #a855f7 20%), transparent 70%),
    radial-gradient(40% 44% at 60% 82%, color-mix(in srgb, var(--bgx-c) 30%, #22d3ee 22%), transparent 70%); }
.site-bg[data-bg-move][data-bg="aurora"]::before { animation: bgx-drift 22s ease-in-out infinite alternate; }
@keyframes bgx-drift { 0% { transform: translate(0, 0) rotate(0deg) scale(1); } 50% { transform: translate(4%, -3%) rotate(8deg) scale(1.08); } 100% { transform: translate(-4%, 3%) rotate(-6deg) scale(1); } }

.site-bg[data-bg="mesh"]::before { opacity: calc(0.3 + var(--bgx-a) * 0.7);
  background:
    radial-gradient(60% 55% at 0% 0%, color-mix(in srgb, var(--bgx-c) 38%, transparent), transparent 70%),
    radial-gradient(55% 50% at 100% 100%, color-mix(in srgb, var(--bgx-c) 30%, transparent), transparent 70%),
    radial-gradient(45% 40% at 100% 0%, color-mix(in srgb, var(--text, #fff) 10%, transparent), transparent 70%); }
.site-bg[data-bg-move][data-bg="mesh"]::before { animation: bgx-breathe 8s ease-in-out infinite alternate; }

.site-bg[data-bg="grain"]::before { background-image: ${GRAIN}; background-size: 180px; opacity: calc(var(--bgx-a) * 0.32); }
.site-bg[data-bg="grain"][data-bg-accent]::before { background-color: color-mix(in srgb, var(--bgx-c) calc(var(--bgx-a) * 12%), transparent); }
.site-bg[data-bg-move][data-bg="grain"]::before { inset: -50%; animation: bgx-grain 1.2s steps(6) infinite; }
@keyframes bgx-grain { 0% { transform: translate(0, 0); } 20% { transform: translate(-6%, 4%); } 40% { transform: translate(5%, -7%); } 60% { transform: translate(-3%, 8%); } 80% { transform: translate(7%, 2%); } 100% { transform: translate(0, 0); } }

@media (prefers-reduced-motion: reduce) { .site-bg::before, .site-bg::after { animation: none !important; } }
`;

/** "Light up near the mouse": keeps --mx / --my on each glowing background. Safe to call again. */
export function runBackgrounds() {
  const w = window as any;
  if (w.__bgxRun) return;
  w.__bgxRun = true;
  let raf = 0;
  let x = 0;
  let y = 0;
  let hide = 0;
  let lit = false;
  // Fade the glow out after 1 s without mouse movement; it comes back on the next move.
  const show = (on: boolean) => {
    lit = on;
    document.querySelectorAll<HTMLElement>('.site-bg[data-bg-glow] > .bgx-spot').forEach((s) => s.classList.toggle('on', on));
  };
  const tick = () => {
    raf = 0;
    document.querySelectorAll<HTMLElement>('.site-bg[data-bg-glow]').forEach((el) => {
      let spot = el.querySelector<HTMLElement>(':scope > .bgx-spot');
      if (!spot) {
        spot = document.createElement('span');
        spot.className = 'bgx-spot';
        spot.innerHTML = '<span class="bgx-spot-in"></span>';
        el.append(spot);
      }
      const inner = spot.firstElementChild as HTMLElement;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (inner.offsetWidth !== w || inner.offsetHeight !== h) {
        inner.style.width = `${w}px`;
        inner.style.height = `${h}px`;
      }
      const r = el.getBoundingClientRect();
      // The layer may be zoomed (Builder): convert screen px to its own px.
      const k = r.width / (w || r.width || 1) || 1;
      const sx = (x - r.left) / k - 190;
      const sy = (y - r.top) / k - 190;
      spot.style.transform = `translate(${sx}px, ${sy}px)`;
      inner.style.transform = `translate(${-sx}px, ${-sy}px)`;
      spot.classList.toggle('on', lit);
    });
  };
  window.addEventListener('pointermove', (e) => {
    x = e.clientX;
    y = e.clientY;
    if (!raf) raf = requestAnimationFrame(tick);
    if (!lit) show(true);
    clearTimeout(hide);
    hide = window.setTimeout(() => show(false), 1000);
  }, { passive: true });
  document.addEventListener('pointerleave', () => {
    x = y = -9999;
    clearTimeout(hide);
    show(false);
    if (!raf) raf = requestAnimationFrame(tick);
  });
}
