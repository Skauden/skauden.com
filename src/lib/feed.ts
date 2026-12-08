import { linkHref } from './links';
// "Scrolling cards": a column of cards that drift up (or down) on their own, pause on hover and
// can then be scrolled with the mouse wheel. The list loops forever, and cards grow in the
// middle of the column and shrink / fade toward the edges (like the right-hand column of the
// original front page). Used by the Builder (live preview) and by Hero.astro (the real page).

export type FeedCard = {
  title: string;
  /** Small grey line under the title (e.g. "Web app"). */
  tag?: string;
  text?: string;
  /** Pill on the right. "Live", "Beta" and "New" get their own colours. */
  badge?: string;
  /** Bold line under the text (e.g. "120K downloads"). */
  stat?: string;
  /** Small chips at the bottom, separated by "·". */
  meta?: string;
  /** App icon (a path in public/, e.g. /icons/inpense.webp). Without it the tile shows initials. */
  icon?: string;
  /** Colour of the icon tile (0–360 on the colour wheel). */
  hue?: number;
  /** Optional link: the whole card opens it. */
  href?: string;
};

export type FeedData = {
  /** Title above the cards (empty = no title row). */
  text?: string;
  cards?: FeedCard[];
  /** Pixels per second (0 = still). */
  speed?: number;
  dir?: 'down';
  /** Keep moving when the mouse is over it. */
  hoverGo?: boolean;
  /** Size of the middle card and of the cards at the edges (1 = normal). */
  focus?: number;
  edge?: number;
  /** How many cards show at once: 3, 5 or 7 (default 5). */
  shown?: number;
  cardStyle?: 'solid' | 'outline';
  /** Hide the "hover to pause" hint. */
  noHint?: boolean;
  /** Space between cards, card corners and padding, in px. */
  gap?: number;
  cardRadius?: number;
  pad?: number;
  /** Size of everything inside the cards (1 = normal). */
  textScale?: number;
  cardBg?: string;
  cardBorder?: string;
  titleColor?: string;
  noIcon?: boolean;
  iconRound?: boolean;
  noText?: boolean;
  noStat?: boolean;
  noMeta?: boolean;
  noFade?: boolean;
};

export const FEED_DEFAULT_CARDS: FeedCard[] = [
  { title: 'Aurora', tag: 'Web app', text: 'A calm planner for your week, with focus timers built in.', badge: 'Live', stat: '2.4K users', meta: 'v1.4 · Astro · Web', hue: 220 },
  { title: 'Pixel Run', tag: 'Game', text: 'One-thumb arcade runner with daily challenges.', badge: 'Beta', stat: '18K plays', meta: 'v0.9 · Godot · Android', hue: 280 },
  { title: 'Ledger', tag: 'Android app', text: 'Offline budget tracker. No sign-up, no ads.', badge: 'Live', stat: '50K+ downloads · ★ 4.7', meta: 'v3.0 · Kotlin', hue: 150 },
  { title: 'Statusly', tag: 'SaaS', text: 'Uptime checks with clean public status pages.', badge: 'New', stat: '300 sites', meta: 'v1.1 · Go · Redis', hue: 30 },
  { title: 'Orbit', tag: 'Web game', text: 'Endless runner around tiny planets, right in the browser.', badge: 'Live', stat: '40K plays', meta: 'v1.0 · Phaser', hue: 190 },
];

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
const badgeClass = (b: string) => (/^live$/i.test(b) ? 'live' : /^beta$/i.test(b) ? 'beta' : /^new$/i.test(b) ? 'new' : '');

const safeHref = (h: string) => {
  const v = linkHref(h);
  return /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(v) ? v : '#';
};

function cardHtml(c: FeedCard) {
  const meta = (c.meta ?? '').split('·').map((m) => m.trim()).filter(Boolean);
  const open = c.href ? `<li><a class="fc fc-link" href="${esc(safeHref(c.href))}">` : `<li class="fc">`;
  const close = c.href ? `</a></li>` : `</li>`;
  return (
    open +
    `<div class="fc-top"><span class="fc-icon${c.icon ? ' has-img' : ''}" style="--h:${Number(c.hue ?? 220) || 0}" aria-hidden="true">${c.icon ? `<img src="${esc(c.icon)}" alt="" width="40" height="40" decoding="async">` : esc(initials(c.title || '?'))}</span>` +
    `<div class="fc-title"><h3>${esc(c.title || 'Untitled')}</h3>${c.tag ? `<span>${esc(c.tag)}</span>` : ''}</div>` +
    (c.badge ? `<span class="fc-badge ${badgeClass(c.badge)}">${esc(c.badge)}</span>` : '') +
    `</div>` +
    (c.text ? `<p class="fc-text">${esc(c.text)}</p>` : '') +
    (c.stat ? `<div class="fc-stat">${esc(c.stat)}</div>` : '') +
    (meta.length ? `<div class="fc-meta">${meta.map((m) => `<span>${esc(m)}</span>`).join('')}</div>` : '') +
    close
  );
}

/** The inside of a scrolling-cards item. */
/** Default size of the outermost cards. */
export const FEED_EDGE = 0.6;

export function feedHtml(a: FeedData) {
  const cards = a.cards?.length ? a.cards : FEED_DEFAULT_CARDS;
  const list = cards.map(cardHtml).join('');
  const head =
    a.text || !a.noHint
      ? `<div class="feed-head"><span>${esc(a.text ?? '')}</span>${a.noHint || a.hoverGo ? '' : '<span class="feed-hint">hover to pause · scroll</span>'}</div>`
      : '';
  return (
    head +
    `<div class="feed-view" data-feed-auto tabindex="0">` +
    `<ul class="feed-list">${list}</ul><ul class="feed-list" aria-hidden="true">${list}</ul><ul class="feed-list" aria-hidden="true">${list}</ul>` +
    `</div>`
  );
}

/** Look settings as CSS variables (null = not set). */
export function feedStyleVars(a: FeedData): [string, string | null][] {
  return [
    ['--f-focus', String(a.focus ?? 1.08)],
    ['--f-edge', String(a.edge ?? FEED_EDGE)],
    ['--f-shown', String(a.shown ?? 5)],
    ['--f-gap', a.gap != null ? `${a.gap}px` : null],
    ['--f-radius', a.cardRadius != null ? `${a.cardRadius}px` : null],
    ['--f-pad', a.pad != null ? `${a.pad}px` : null],
    ['--f-zoom', a.textScale != null ? String(a.textScale) : null],
    ['--f-bg', a.cardBg ?? null],
    ['--f-border', a.cardBorder ?? null],
    ['--f-title', a.titleColor ?? null],
  ];
}
/** Look settings as classes on the box. */
export function feedClasses(a: FeedData): [string, boolean][] {
  return [
    ['fc-solid', a.cardStyle === 'solid'],
    ['fc-outline', a.cardStyle === 'outline'],
    ['fc-no-icon', !!a.noIcon],
    ['fc-icon-round', !!a.iconRound],
    ['fc-no-text', !!a.noText],
    ['fc-no-stat', !!a.noStat],
    ['fc-no-meta', !!a.noMeta],
    ['fc-no-fade', !!a.noFade],
  ];
}

/** Settings the animation reads on every frame (so they change without rebuilding). */
export function feedVars(el: HTMLElement, a: FeedData) {
  el.dataset.speed = String(a.speed ?? 28);
  el.dataset.dir = a.dir ?? 'up';
  el.dataset.hoverGo = a.hoverGo ? '1' : '';
  for (const [k, v] of feedStyleVars(a)) v == null ? el.style.removeProperty(k) : el.style.setProperty(k, v);
  for (const [c, on] of feedClasses(a)) el.classList.toggle(c, on);
}

// ---------- animation: one loop for every scrolling-cards item on the page ----------
type Feed = { view: HTMLElement; box: HTMLElement; pos: number; paused: boolean };
const feeds: Feed[] = [];
let running = false;
const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Start every scrolling-cards item inside `root` that isn't moving yet. Safe to call often. */
export function runFeeds(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-feed-auto]').forEach((view) => {
    if (view.dataset.feedOn) return;
    view.dataset.feedOn = '1';
    const box = view.closest<HTMLElement>('.add-feed') ?? view;
    const loopH = () => {
      const l = view.querySelectorAll<HTMLElement>('.feed-list');
      return l.length > 1 ? l[1].offsetTop - l[0].offsetTop : 0;
    };
    // The list is there three times; the view stays on the middle copy, so there are always cards
    // above and below the middle one.
    const start = loopH();
    if (start > 0 && view.scrollTop < start) view.scrollTop += start;
    const f: Feed = { view, box, pos: view.scrollTop, paused: false };
    view.addEventListener('mouseenter', () => box.dataset.hoverGo || (f.paused = true));
    view.addEventListener('mouseleave', () => ((f.pos = view.scrollTop), (f.paused = false)));
    // While paused, the wheel scrolls it by hand; keep the loop endless.
    view.addEventListener(
      'scroll',
      () => {
        if (!f.paused) return;
        const h = loopH();
        if (h <= 0) return;
        if (view.scrollTop >= 2 * h) view.scrollTop -= h;
        else if (view.scrollTop < h) view.scrollTop += h;
      },
      { passive: true },
    );
    (f as Feed & { loopH: () => number }).loopH = loopH;
    feeds.push(f);
  });
  if (!running && feeds.length) {
    running = true;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;
      for (let i = feeds.length - 1; i >= 0; i--) {
        const f = feeds[i] as Feed & { loopH: () => number };
        if (!f.view.isConnected) {
          feeds.splice(i, 1);
          continue;
        }
        const speed = Number(f.box.dataset.speed ?? 28) || 0;
        const h = f.loopH();
        if (!f.paused && h > 0) {
          if (!reduce && speed > 0) f.pos += speed * dt * (f.box.dataset.dir === 'down' ? -1 : 1);
          // Stay on the middle copy of the list (also when standing still, or after a rebuild).
          if (Math.abs(f.view.scrollTop - f.pos) > 2 && (reduce || speed <= 0)) f.pos = f.view.scrollTop;
          while (f.pos < h) f.pos += h;
          while (f.pos >= 2 * h) f.pos -= h;
          if (Math.abs(f.view.scrollTop - f.pos) > 0.5) f.view.scrollTop = f.pos;
        }
        shape(f);
      }
      if (feeds.length) requestAnimationFrame(tick);
      else running = false;
    };
    requestAnimationFrame(tick);
  }
}

/** Redraw the depth now (after a setting changed), without waiting for the next frame. */
export function reshapeFeeds() {
  feeds.forEach((f) => f.view.isConnected && shape(f));
}

// Depth, like a carousel: the middle card is full size; each step away from it is smaller and
// fainter (with 5 shown: middle, two "little smaller", two "very small"). The cards are also
// pulled together, so the smaller ones don't leave gaps and more of them fit in the box.
function shape(f: Feed) {
  const css = getComputedStyle(f.box);
  const focus = parseFloat(css.getPropertyValue('--f-focus')) || 1.08;
  const edge = Math.min(focus, parseFloat(css.getPropertyValue('--f-edge')) || FEED_EDGE);
  const shown = parseFloat(css.getPropertyValue('--f-shown')) || 5;
  const zoom = parseFloat(css.getPropertyValue('--f-zoom')) || 1;
  const n = Math.max(1, (shown - 1) / 2); // steps from the middle to the outermost card
  const view = f.view;
  if (!view.clientHeight) return;
  const cards = [...view.querySelectorAll<HTMLElement>('.fc')];
  if (!cards.length) return;
  // Positions inside the scroll box (offsetTop is not affected by the transforms set below;
  // the box is the cards' offsetParent).
  const tops = cards.map((c) => (c.offsetParent === view ? c.offsetTop : c.offsetTop + (c.parentElement?.offsetTop ?? 0)));
  const pitch = cards.length > 1 ? (tops[tops.length - 1] - tops[0]) / (cards.length - 1) : cards[0].offsetHeight;
  if (!(pitch > 0)) return;
  const mid = view.scrollTop + view.clientHeight / 2;
  // Size at u steps from the middle, and how far (in steps of full-size cards) a card u steps
  // away sits from the middle once everything is pulled together (the sum of the sizes on the way).
  const size = (u: number) =>
    u <= n ? focus - ((focus - edge) * u) / n : Math.max(edge * 0.75, edge - edge * 0.25 * (u - n));
  const reach = (u: number) => {
    if (u <= n) return focus * u - ((focus - edge) * u * u) / (2 * n);
    const v = Math.min(u - n, 1);
    return (n * (focus + edge)) / 2 + edge * v - (edge * 0.25 * v * v) / 2 + edge * 0.75 * Math.max(0, u - n - 1);
  };
  const half = view.clientHeight / 2;
  const fit = Math.min(1, Math.max(0.3, (half - (edge * pitch) / 2) / (reach(n) * pitch)));
  cards.forEach((card, i) => {
    const next = tops[i + 1] ?? tops[i] + pitch;
    const t = (tops[i] + (next - tops[i]) / 2 - mid) / pitch; // steps from the middle, signed
    const u = Math.abs(t);
    if (u > n + 2.5) {
      if (card.style.visibility !== 'hidden') card.style.visibility = 'hidden';
      return;
    }
    const scale = size(u);
    const opacity = u <= n ? 1 - 0.72 * Math.pow(u / n, 1.25) : Math.max(0, 0.28 * (1 - (u - n) / 0.8));
    const dy = (Math.sign(t) * reach(u) * fit - t) * pitch;
    const blur = Math.max(0, u / n - 0.6) * 2.5;
    card.style.visibility = opacity < 0.01 ? 'hidden' : '';
    card.style.transform = `translateY(${(dy / zoom).toFixed(1)}px) scale(${scale.toFixed(3)})`;
    card.style.opacity = opacity.toFixed(3);
    card.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : '';
    card.style.zIndex = String(100 - Math.round(u * 10));
  });
}
