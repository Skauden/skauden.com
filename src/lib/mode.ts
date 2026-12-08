// Light / dark switch for visitors, used on its own (Add > Light / dark) and inside the header.
export type ModeStyle = 'icon' | 'switch' | 'label';

const SUN_SVG =
  '<svg class="md-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON_SVG =
  '<svg class="md-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>';

/** Light / dark switch for visitors. Which icon shows follows the page's mode (CSS `--is-light`). */
export function modeHtml(a: { modeStyle?: ModeStyle }) {
  const icons = `<span class="md-ico">${SUN_SVG}${MOON_SVG}</span>`;
  const inner =
    a.modeStyle === 'switch'
      ? `<span class="md-track"><span class="md-knob">${icons}</span></span>`
      : a.modeStyle === 'label'
        ? `${icons}<span class="md-say"><span class="md-say-d">Dark</span><span class="md-say-l">Light</span></span>`
        : icons;
  return `<button type="button" class="md-btn" data-mode-toggle aria-label="Switch between light and dark mode" title="Light / dark mode">${inner}</button>`;
}

