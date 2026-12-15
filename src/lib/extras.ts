// Small page parts added in the Builder: a status badge ("Available for hire"), a row of social
// links and an email line with a copy button. Shared by the Builder and the website (Hero.astro).
import { linkHref } from './links';
import { modeHtml, type ModeStyle } from './mode';
export { modeHtml };
import { ICONS, iconSvg } from './icons';

export type SocialLink = { icon: string; href?: string; label?: string };

export type ExtrasData = {
  text?: string;
  /** Badge: no pulsing dot / plain text without the pill. */
  noPulse?: boolean;
  badgeStyle?: 'pill' | 'plain';
  /** Social links. */
  socials?: SocialLink[];
  soStyle?: 'circle' | 'square' | 'plain';
  /** Light / dark switch: a round icon button, a sliding switch, or an icon with the mode's name. */
  modeStyle?: ModeStyle;
  soLabels?: boolean;
  soGap?: number;
  /** Email: no envelope icon / no copy button. */
  emNoIcon?: boolean;
  emNoCopy?: boolean;
};

export const DEFAULT_SOCIALS: SocialLink[] = [{ icon: 'github' }, { icon: 'discord' }];

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const safeHref = (h?: string) => {
  const v = linkHref(h);
  return /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(v) ? v : '#';
};

export function badgeHtml(a: ExtrasData) {
  return `<i class="bd-dot" aria-hidden="true"></i><span class="bd-text">${esc(a.text ?? '')}</span>`;
}

export function socialsHtml(a: ExtrasData) {
  return (a.socials ?? DEFAULT_SOCIALS)
    .map((s) => {
      const name = s.label || ICONS[s.icon]?.label || 'Link';
      const href = safeHref(s.href);
      const ext = /^https?:/i.test(href) ? ' target="_blank" rel="noopener"' : '';
      return `<a class="so-link" href="${esc(href)}"${ext} aria-label="${esc(name)}" title="${esc(name)}">${iconSvg(s.icon)}<span class="so-label">${esc(name)}</span></a>`;
    })
    .join('');
}

const COPY_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/></svg>';

export function emailHtml(a: ExtrasData) {
  const addr = (a.text ?? '').trim();
  return (
    `<a class="em-link" href="mailto:${esc(addr)}">${iconSvg('mail')}<span class="em-text">${esc(addr)}</span></a>` +
    `<button type="button" class="em-copy" data-copy-email="${esc(addr)}" aria-label="Copy the email address" title="Copy">${COPY_SVG}<span class="em-done">Copied</span></button>`
  );
}

/** Classes for the options (put on the item next to `add add-<type>`). */
export function extrasClasses(type: string, a: ExtrasData): string[] {
  if (type === 'badge') return [a.badgeStyle === 'plain' ? 'bd-plain' : '', a.noPulse ? 'bd-still' : ''].filter(Boolean);
  if (type === 'socials') return [`so-${a.soStyle ?? 'circle'}`, a.soLabels ? 'so-labels' : ''].filter(Boolean);
  if (type === 'mode') return [`md-${a.modeStyle ?? 'icon'}`];
  if (type === 'email') return [a.emNoIcon ? 'em-no-icon' : '', a.emNoCopy ? 'em-no-copy' : ''].filter(Boolean);
  return [];
}

/** Image edge fades, % of its width / height that fades out on each side. */
export type Fades = { fadeL?: number; fadeR?: number; fadeT?: number; fadeB?: number };

/** CSS mask that fades an image's edges (for cut-off photos), or '' for none. */
export function fadeMask(a: Fades) {
  const [l, r, t, b] = [a.fadeL, a.fadeR, a.fadeT, a.fadeB].map((v) => Math.max(0, Math.min(60, v ?? 0)));
  if (!l && !r && !t && !b) return '';
  // Eased fades (several stops), so there's no visible line where the fade starts.
  const ease = (from: 'left' | 'top', a0: number, a1: number) => {
    const s = (p: number, o: number) => `rgba(0,0,0,${o}) ${p}%`;
    const head = a0 ? [s(0, 0), s(a0 * 0.35, 0.35), s(a0 * 0.7, 0.8), s(a0, 1)] : [s(0, 1)];
    const tail = a1 ? [s(100 - a1, 1), s(100 - a1 * 0.7, 0.8), s(100 - a1 * 0.35, 0.35), s(100, 0)] : [s(100, 1)];
    return `linear-gradient(to ${from === 'left' ? 'right' : 'bottom'}, ${[...head, ...tail].join(', ')})`;
  };
  return `${ease('left', l, r)}, ${ease('top', t, b)}`;
}

/** Copy buttons on email lines (one listener for the whole page). */
let copyBound = false;
export function runExtras() {
  if (copyBound || typeof document === 'undefined') return;
  copyBound = true;
  document.addEventListener('click', async (e) => {
    // Light / dark switch on the live website (the Builder handles its own, in Preview).
    const m = (e.target as Element).closest<HTMLElement>('[data-mode-toggle]');
    if (m && !m.closest('.editing')) {
      const root = document.documentElement;
      const now = root.dataset.theme ?? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
      const next = now === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch { /* Private browsing can block saving */ }
      return;
    }
    const b = (e.target as Element).closest<HTMLElement>('[data-copy-email]');
    if (!b) return;
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(b.dataset.copyEmail ?? '');
    } catch {
      return;
    }
    b.classList.add('done');
    setTimeout(() => b.classList.remove('done'), 1400);
  });
}
