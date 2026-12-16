// What Skauden can build for clients: shown on the Services page (src/pages/services.astro) and offered as the
// "Project type" choices on the contact form (src/pages/contact.astro, worker/index.js).
// id = the value sent by the form. example = a real project as proof (a link on this site and
// the project's icon in public/icons).
export const services = [
  {
    id: 'android',
    title: 'Android apps',
    text: 'Have an idea for an app? I design the screens, build it in Flutter and Kotlin and get it ready for Google Play. It can work offline and use the phone’s camera, files and notifications.',
    example: { label: 'Chatspromo', href: '/apps#chatspromo', icon: '/icons/chatspromo.webp' },
  },
  {
    id: 'web',
    title: 'Web apps & tools',
    text: 'A tool your customers or your team open in the browser, with nothing to install: an editor, a dashboard, a converter or a complete web app. Fast, private and simple to use.',
    example: { label: 'Scanimation', href: '/apps#scanimation', icon: '/icons/scanimation.svg' },
  },
  {
    id: 'games',
    title: 'Games',
    text: 'A game for Android or the browser. Start with a playable prototype to test the idea, then grow it into a finished release.',
    example: { label: 'Sheru Bhai Simulator', href: '/games#sheru-bhai-simulator', icon: '/icons/sheru.webp' },
  },
  {
    id: 'automation',
    title: 'Automation',
    text: 'Repetitive work slowing you down? I build tools that save contacts, send messages, sort data and turn spreadsheets into reports, so it gets done on its own.',
    example: { label: 'Autosave Contact', href: '/apps#autosave-contact', icon: '/icons/autosave.webp' },
  },
  {
    id: 'fixes',
    title: 'Fixes & updates',
    text: 'An app that is broken, slow or unfinished, even one built with AI. I find the problem, fix it, test it and keep it updated after launch.',
  },
];
