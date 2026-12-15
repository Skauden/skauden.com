// What Skauden builds: shown on the Services page (src/pages/services.astro) and offered as the
// "Project type" choices on the contact form (src/pages/contact.astro, worker/index.js).
// id = the value sent by the form. example = a real project as proof (a link on this site and
// the project's icon in public/icons).
export const services = [
  {
    id: 'android',
    title: 'Android apps',
    text: 'Apps built in Flutter and Kotlin, from the first screen to the Google Play listing. Offline storage, native Android features and clean, simple design.',
    example: { label: 'Chatspromo', href: '/apps#chatspromo', icon: '/icons/chatspromo.webp' },
  },
  {
    id: 'web',
    title: 'Web apps & tools',
    text: 'Tools that run in the browser with nothing to install. Fast, private by default and built to keep working for years.',
    example: { label: 'Scanimation', href: '/apps#scanimation', icon: '/icons/scanimation.svg' },
  },
  {
    id: 'games',
    title: 'Games',
    text: 'Android and browser games, from a playable prototype to a finished release. Unity, Three.js, 3D art and everything in between.',
    example: { label: 'Sheru Bhai Simulator', href: '/games#sheru-bhai-simulator', icon: '/icons/sheru.webp' },
  },
  {
    id: 'automation',
    title: 'Automation',
    text: 'Small tools that take repetitive work off your hands: saving contacts, sending messages, turning spreadsheets into reports.',
    example: { label: 'Autosave Contact', href: '/apps#autosave-contact', icon: '/icons/autosave.webp' },
  },
  {
    id: 'fixes',
    title: 'Fixes & updates',
    text: 'An app that is broken, slow or unfinished. I find the problem, fix it and keep it running after launch.',
  },
];
