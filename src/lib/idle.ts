// Pauses the page's background motion when nobody is looking, so the graphics card can rest.
//   - The first 8 seconds after the page opens, everything moves.
//   - After that it moves while the mouse is on the page and in use (moved, scrolled, a key…),
//     for up to IDLE_MS after the last input.
//   - It stops straight away when the mouse leaves the page, the tab is hidden, or the browser
//     window isn't the active window.
// While paused, <html> has the class "is-idle": every CSS animation is paused, and listeners
// (e.g. the scrolling cards) are told so they can stop their own loops.

const IDLE_MS = 8000;

type Listener = (paused: boolean) => void;
const listeners: Listener[] = [];
const openingEnd: (() => void)[] = [];
let opening = true;

/** Run `fn` once the opening seconds are over (straight away if they already are). */
export function onOpeningEnd(fn: () => void) {
  if (opening) openingEnd.push(fn);
  else fn();
}
let paused = false;
let started = false;

export function onPauseChange(fn: Listener) {
  listeners.push(fn);
  fn(paused);
}

function set(v: boolean) {
  if (v === paused) return;
  paused = v;
  document.documentElement.classList.toggle('is-idle', v);
  listeners.forEach((fn) => fn(v));
}

export function watchIdle() {
  if (started) return;
  started = true;
  let timer = 0;
  // Opening grace: the first IDLE_MS everything runs, whatever the mouse or focus is doing.
  let grace = true;
  let lastInput = 0;
  const active = () => document.visibilityState === 'visible' && document.hasFocus();
  const sleepSoon = () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => set(true), IDLE_MS);
  };
  const wake = () => {
    if (grace) {
      lastInput = performance.now();
      return;
    }
    if (!active()) return set(true);
    set(false);
    sleepSoon();
  };
  const opts = { passive: true, capture: true };
  ['pointermove', 'pointerdown', 'wheel', 'keydown', 'touchstart'].forEach((t) =>
    addEventListener(t, wake, opts),
  );
  // Page scroll only: the scrolling cards move themselves, and their own scroll must not count.
  addEventListener('scroll', wake, { passive: true });
  addEventListener('focus', wake);
  document.addEventListener('visibilitychange', wake);
  const stop = () => {
    if (grace) return;
    clearTimeout(timer);
    set(true);
  };
  addEventListener('blur', stop);
  // The mouse left the page (into the browser bar, another window…).
  document.documentElement.addEventListener('pointerleave', (e) => {
    if ((e as PointerEvent).pointerType === 'mouse') stop();
  });

  set(false);
  // "is-opening" on <html> while the opening seconds last (the rings only turn freely then).
  document.documentElement.classList.add('is-opening');
  timer = window.setTimeout(() => {
    grace = false;
    document.documentElement.classList.remove('is-opening');
    opening = false;
    openingEnd.forEach((fn) => fn());
    // After the opening seconds: keep going only if the visitor is here and was using the page
    // just now; then it stops once they leave it alone.
    const left = IDLE_MS - (performance.now() - lastInput);
    if (lastInput && left > 0 && active()) {
      clearTimeout(timer);
      timer = window.setTimeout(() => set(true), left);
    } else set(true);
  }, IDLE_MS);
}
