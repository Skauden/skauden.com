// The menu that opens from the homepage's "See my projects" button: Games and SaaS, and on hover
// a panel next to each with the projects on that page. Keep in step with src/pages/games.astro
// and src/pages/saas.astro (the links jump to each project's section there).

type Item = { title: string; sub: string; href: string; icon?: string };
type Group = { label?: string; href?: string; items: Item[] };
type Entry = { title: string; sub: string; href: string; groups: Group[] };

export const PROJECTS_MENU: Entry[] = [
  {
    title: 'Games',
    sub: 'Android and browser games',
    href: '/games',
    groups: [
      {
        items: [
          { title: 'Sheru Bhai Simulator', sub: 'Android game', href: '/games#sheru-bhai-simulator', icon: '/icons/sheru.webp' },
          { title: 'Sheru Bhai Fighting', sub: 'Android game', href: '/games#sheru-bhai-fighting', icon: '/icons/fighting.webp' },
          { title: 'You Alone', sub: 'Browser game', href: '/games#you-alone', icon: '/icons/youalone-moon.webp' },
          { title: 'Descend The Truth', sub: 'Browser game', href: '/games#descend-the-truth' },
        ],
      },
    ],
  },
  {
    title: 'SaaS',
    sub: 'Android apps and web apps',
    href: '/saas',
    groups: [
      {
        label: 'Android Apps',
        href: '/saas#android-apps',
        items: [
          { title: 'Inpense', sub: 'Income and expense tracker', href: '/saas#inpense', icon: '/icons/inpense.webp' },
          { title: 'Chatspromo', sub: 'WhatsApp group tools', href: '/saas#chatspromo', icon: '/icons/chatspromo.webp' },
          { title: 'Nulanote', sub: 'Note-taking app', href: '/saas#nulanote', icon: '/icons/nulanote.webp' },
          { title: 'Autosave Contact', sub: 'Saves WhatsApp numbers', href: '/saas#autosave-contact', icon: '/icons/autosave.webp' },
        ],
      },
      {
        label: 'Web Apps',
        href: '/saas#web-apps',
        items: [
          { title: 'PTFL-Builder', sub: 'Portfolio website builder', href: '/saas#ptfl-builder', icon: '/icons/ptfl.svg' },
          { title: 'Scanimation', sub: '3D animation viewer', href: '/saas#scanimation', icon: '/icons/scanimation.svg' },
        ],
      },
    ],
  },
];

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const initials = (t: string) => t.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
const arrow = '<svg class="pm-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

const itemHtml = (i: Item) =>
  `<li><a class="pm-item" href="${esc(i.href)}">` +
  `<span class="pm-icon">${i.icon ? `<img src="${esc(i.icon)}" alt="" width="32" height="32" decoding="async">` : esc(initials(i.title))}</span>` +
  `<span class="pm-text"><strong>${esc(i.title)}</strong><small>${esc(i.sub)}</small></span></a></li>`;

/** The inside of the menu (a list of Games / SaaS, each with its hover panel). */
export function projectsMenuHtml() {
  return (
    '<ul class="pm-list" role="list">' +
    PROJECTS_MENU.map(
      (e) =>
        `<li class="pm-entry"><a class="pm-main" href="${esc(e.href)}">` +
        `<span class="pm-text"><strong>${esc(e.title)}</strong><small>${esc(e.sub)}</small></span>${arrow}</a>` +
        // More than one group (SaaS: Android Apps, Web Apps): side by side.
        `<div class="pm-sub${e.groups.length > 1 ? ' pm-wide' : ''}"><div class="pm-cols">` +
        e.groups
          .map(
            (g) =>
              '<div class="pm-col">' +
              (g.label ? `<a class="pm-group" href="${esc(g.href ?? e.href)}">${esc(g.label)}</a>` : '') +
              `<ul role="list">${g.items.map(itemHtml).join('')}</ul></div>`,
          )
          .join('') +
        '</div>' +
        `<a class="pm-all" href="${esc(e.href)}">See all ${esc(e.title === 'SaaS' ? 'apps' : e.title.toLowerCase())}</a>` +
        `</div></li>`,
    ).join('') +
    '</ul>'
  );
}
