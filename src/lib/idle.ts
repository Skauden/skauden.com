// Pauses the page's background motion when nobody is looking, so the graphics card can rest:
//   - idle: no mouse, scroll, wheel, key or touch for IDLE_MS
//   - not active: the tab is hidden, or the browser window isn't the active window
// Any input (or coming back to the window) starts it again straight away.
// While paused, <html> has the class "is-idle": every CSS animation is paused, and listeners
// (e.g. the scrolling cards) are told so they can stop their own loops.

const IDLE_MS = 8000;

type Listener = (paused: boolean) => void;
const listeners: Listener[] = [];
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
  const active = () => document.visibilityState === 'visible' && document.hasFocus();
  const wake = () => {
    if (!active()) return set(true);
    set(false);
    clearTimeout(timer);
    timer = window.setTimeout(() => set(true), IDLE_MS);
  };
  const opts = { passive: true, capture: true };
  ['pointermove', 'pointerdown', 'wheel', 'keydown', 'touchstart'].forEach((t) =>
    addEventListener(t, wake, opts),
  );
  // Page scroll only: the scrolling cards move themselves, and their own scroll must not count.
  addEventListener('scroll', wake, { passive: true });
  addEventListener('focus', wake);
  addEventListener('blur', () => {
    clearTimeout(timer);
    set(true);
  });
  document.addEventListener('visibilitychange', wake);
  wake();
}
