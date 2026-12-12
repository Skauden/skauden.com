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
const badgeClass = (b: string) => (/^(live|shipped)$/i.test(b) ? 'live' : /^beta$/i.test(b) ? 'beta' : /^new$/i.test(b) ? 'new' : '');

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
type Feed = { view: HTMLElement; box: HTMLElement; pos: number; paused: boolean; hover: boolean };
const feeds: Feed[] = [];
let running = false;
/** After the mouse wheel stops, the cards wait this long, then scroll by themselves again. */
const WHEEL_RESUME_MS = 1000;
const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
// Phone layout (one column, under 1024px): no movement at all. The cards stand still and only
// move when scrolled by finger; the depth effect is redrawn on that scroll instead of every frame.
const phone = typeof matchMedia !== 'undefined' ? matchMedia('(max-width: 1023.98px)') : null;
const isPhone = () => !!phone?.matches;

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
    const f: Feed = { view, box, pos: view.scrollTop, paused: false, hover: false };
    view.addEventListener('mouseenter', () => {
      // Hovering keeps them moving (in hover-only mode, see setFeedsHoverOnly, it's what starts them).
      f.hover = true;
      startLoop();
    });
    view.addEventListener('mouseleave', () => {
      f.hover = false;
      f.pos = view.scrollTop;
      f.paused = false;
    });
    // Scrolling them with the mouse wheel stops the automatic movement straight away; the wheel
    // moves them by hand, and once the wheel has been still for WHEEL_RESUME_MS they carry on
    // scrolling by themselves from where they are.
    // The wait restarts with every wheel step and every bit of the (smooth) scroll that follows,
    // so it counts from when the cards have actually stopped moving.
    let resume = 0;
    let reshapeRaf = 0;
    const waitThenResume = () => {
      clearTimeout(resume);
      resume = window.setTimeout(() => {
        f.pos = view.scrollTop;
        f.paused = false;
      }, WHEEL_RESUME_MS);
    };
    view.addEventListener(
      'wheel',
      () => {
        f.paused = true;
        waitThenResume();
      },
      { passive: true },
    );
    // While paused, the wheel scrolls it by hand; keep the loop endless.
    view.addEventListener(
      'scroll',
      () => {
        const still = isPhone();
        if (!f.paused && !still) return;
        if (!still) waitThenResume();
        const h = loopH();
        if (h > 0) {
          if (view.scrollTop >= 2 * h) view.scrollTop -= h;
          else if (view.scrollTop < h) view.scrollTop += h;
        }
        if (still && !reshapeRaf) reshapeRaf = requestAnimationFrame(() => { reshapeRaf = 0; shape(f); });
      },
      { passive: true },
    );
    (f as Feed & { loopH: () => number }).loopH = loopH;
    feeds.push(f);
  });
  startLoop();
  reshapeFeeds();
}

phone?.addEventListener('change', () => {
  feeds.forEach((f) => {
    f.pos = f.view.scrollTop;
  });
  startLoop();
  reshapeFeeds();
});

// While the visitor is idle (see idle.ts) the cards stand still and the loop stops completely,
// so the page stops redrawing and the graphics card can rest.
let idle = false;
export function setFeedsIdle(v: boolean) {
  idle = v;
  if (!v) startLoop();
}

// Hover-only mode: the cards stand still and only move while the mouse is on them (they keep
// moving then even if the visitor is otherwise idle).
let hoverOnly = false;
export function setFeedsHoverOnly(v: boolean) {
  hoverOnly = v;
  feeds.forEach((f) => {
    f.paused = false;
    f.pos = f.view.scrollTop;
  });
  startLoop();
}

/** Should the loop run? While a feed is hovered, or (normal mode) while the visitor is active. */
const wanted = () => !isPhone() && (feeds.some((f) => f.hover) || (!idle && !hoverOnly));

function startLoop() {
  if (running || !feeds.length || !wanted()) return;
  running = true;
  {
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
          const moving = !hoverOnly || f.hover;
          if (moving && !reduce && speed > 0) f.pos += speed * dt * (f.box.dataset.dir === 'down' ? -1 : 1);
          // Stay on the middle copy of the list (also when standing still, or after a rebuild).
          if (Math.abs(f.view.scrollTop - f.pos) > 2 && (reduce || speed <= 0)) f.pos = f.view.scrollTop;
          while (f.pos < h) f.pos += h;
          while (f.pos >= 2 * h) f.pos -= h;
          if (Math.abs(f.view.scrollTop - f.pos) > 0.5) f.view.scrollTop = f.pos;
        }
        shape(f);
      }
      if (feeds.length && wanted()) requestAnimationFrame(tick);
      else running = false;
    };
    requestAnimationFrame(tick);
  }
}

/** Redraw the depth now (after a setting changed), without waiting for the next frame. */
export function reshapeFeeds() {
  feeds.forEach((f) => f.view.isConnected && shape(f));
}

// Depth, like a carousel. With 5 shown: the middle card is big, the cards right above and below
// it are smaller and faded, the outermost two are very small and very faded. The cards are
// stacked again from the middle out using their real (scaled) heights, so every gap is the same
// and the middle card sits exactly on the vertical centre of the box.
function shape(f: Feed) {
  const css = getComputedStyle(f.box);
  const focus = parseFloat(css.getPropertyValue('--f-focus')) || 1.08;
  const edge = Math.min(focus, parseFloat(css.getPropertyValue('--f-edge')) || FEED_EDGE);
  const shown = parseFloat(css.getPropertyValue('--f-shown')) || 5;
  const zoom = parseFloat(css.getPropertyValue('--f-zoom')) || 1;
  const gap = parseFloat(css.getPropertyValue('--f-gap')) || 12;
  const n = Math.max(1, (shown - 1) / 2); // steps from the middle to the outermost card
  const view = f.view;
  if (!view.clientHeight) return;
  const cards = [...view.querySelectorAll<HTMLElement>('.fc')];
  if (!cards.length) return;
  // Natural positions inside the scroll box (offsetTop / offsetHeight ignore the transforms below).
  const tops = cards.map((c) => (c.offsetParent === view ? c.offsetTop : c.offsetTop + (c.parentElement?.offsetTop ?? 0)));
  const hs = cards.map((c) => c.offsetHeight * zoom);
  const centres = tops.map((t, i) => t + hs[i] / 2);
  const mid = view.scrollTop + view.clientHeight / 2;
  // Which card is in the middle: k, plus how far (0–1) the middle has moved on to card k + 1.
  let k = 0;
  while (k < cards.length - 2 && centres[k + 1] <= mid) k++;
  const span = centres[k + 1] != null ? centres[k + 1] - centres[k] : hs[k] + gap;
  const frac = Math.max(0, Math.min(1, (mid - centres[k]) / span));
  const pos = k + frac; // the middle, in cards

  // Size and fade at u steps from the middle.
  const size = (u: number) => (u <= n ? focus - ((focus - edge) * u) / n : Math.max(edge * 0.7, edge - edge * 0.3 * (u - n)));
  const fade = (u: number) => (u <= n ? 1 - 0.8 * Math.pow(u / n, 1.1) : Math.max(0, 0.2 * (1 - (u - n) / 0.6)));

  // Stack outward from card k: y[i] is the centre of card i, relative to card k's centre.
  const scale = cards.map((_, i) => size(Math.abs(i - pos)));
  const y = new Array<number>(cards.length).fill(0);
  for (let i = k + 1; i < cards.length; i++) y[i] = y[i - 1] + (hs[i - 1] * scale[i - 1]) / 2 + gap + (hs[i] * scale[i]) / 2;
  for (let i = k - 1; i >= 0; i--) y[i] = y[i + 1] - (hs[i + 1] * scale[i + 1]) / 2 - gap - (hs[i] * scale[i]) / 2;
  const shift = k + 1 < cards.length ? frac * y[k + 1] : 0; // slide smoothly toward the next card

  // Shrink everything together if the 5 cards would not fit in the box. Worked out from the
  // average card height, so it stays the same while the cards move (no pulsing).
  const avg = hs.reduce((s, h) => s + h, 0) / hs.length;
  let extent = (avg * focus) / 2;
  for (let u = 1; u <= Math.floor(n); u++) extent += gap + avg * size(u);
  const fit = Math.min(1, (view.clientHeight / 2 - 8) / (extent * 1.06));

  cards.forEach((card, i) => {
    const t = i - pos;
    const u = Math.abs(t);
    if (u > n + 1) {
      if (card.style.visibility !== 'hidden') card.style.visibility = 'hidden';
      return;
    }
    const opacity = fade(u);
    // Where the card should be (centre on the middle line + its stacked offset) minus where it is.
    const dy = mid + (y[i] - shift) * fit - centres[i];
    const blur = Math.max(0, u / n - 0.45) * 2.4;
    card.style.visibility = opacity < 0.01 ? 'hidden' : '';
    card.style.transform = `translateY(${(dy / zoom).toFixed(1)}px) scale(${(scale[i] * fit).toFixed(3)})`;
    card.style.opacity = opacity.toFixed(3);
    card.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : '';
    card.style.zIndex = String(100 - Math.round(u * 10));
  });
}
