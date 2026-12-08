// What a link typed in the Builder really points to, so people can type it the easy way:
//   hello@skauden.com  → mailto:hello@skauden.com  (opens the email app)
//   +44 20 1234 5678   → tel:+442012345678         (calls on a phone)
//   github.com/me      → https://github.com/me      (another website)
// Anything that already says what it is (https:, mailto:, /page, #section) stays as it is.
export function linkHref(raw?: string | null): string {
  const h = (raw ?? '').trim();
  if (!h) return '#';
  // "https://hello@site.com" is an email typed after the https:// that was already in the box.
  const mail = h.match(/^(?:https?:\/\/|mailto:\/\/)?([^\s@/:]+@[^\s@/:]+\.[^\s@/:]+)\/?$/i);
  if (mail && !/^mailto:/i.test(h)) return `mailto:${mail[1]}`;
  if (/^[a-z][a-z0-9+.-]*:/i.test(h) || /^[/#?]/.test(h)) return h;
  if (/^[^\s@/:]+@[^\s@/:]+\.[^\s@/:]+$/.test(h)) return `mailto:${h}`;
  if (/^\+?[\d\s().-]{6,}$/.test(h) && /\d{3}/.test(h.replace(/\D/g, ''))) return `tel:${h.replace(/[^\d+]/g, '')}`;
  if (/^[\w-]+(\.[\w-]+)+(:\d+)?([/?#].*)?$/.test(h)) return `https://${h}`;
  return h;
}

/** What kind of link it is, for the hint under a link box. */
export function linkKind(raw?: string | null): string {
  const h = linkHref(raw);
  if (h === '#') return '';
  if (h.startsWith('mailto:')) return `Opens an email to ${h.slice(7).split('?')[0]}`;
  if (h.startsWith('tel:')) return `Calls ${h.slice(4)}`;
  if (h.startsWith('#')) return 'Jumps to a section of this page';
  if (h.startsWith('/')) return 'Another page of your website';
  if (/^https?:/i.test(h)) return `Opens ${h.replace(/^https?:\/\//i, '').replace(/\/$/, '')}`;
  return '';
}
