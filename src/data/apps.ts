// Apps page: two tabs, Android Apps and Web Apps. Icons are the apps' own icons (in public/icons).
// link = opened in a new tab by the button at the bottom of the card (no link = no button).
// linkLabel = the button text (default "Open the app"). play = Google Play page ("Get it on Google Play" button).
// Chatspromo and Autosave Contact are client (freelance) work, built and shipped for a client;
// Inpense and Nulanote are personal, open-source projects (not on Google Play, so GitHub links).
type App = {
  id: string; title: string; subtitle: string; genre: string; icon: string; text: string;
  features: string[]; meta: string[]; link?: string; linkLabel?: string; play?: string;
  /** Small green pill next to the name, e.g. "Shipped". */
  badge?: string;
};

const androidApps: App[] = [
  {
    id: 'inpense',
    title: 'Inpense',
    subtitle: 'Income and expense tracker',
    genre: 'Finance · Open source',
    icon: '/icons/inpense.webp',
    text: 'A simple, minimal and fast way to track your income and expenses. Set monthly budgets, keep your receipts and always know where your money went.',
    features: [
      'Income and expenses in one clean list',
      'Monthly budgets',
      'Attach receipts and search everything',
      'Backups so your data is safe',
      'Export to CSV',
    ],
    meta: ['Android', 'Flutter', 'Dart', 'SQLite'],
    link: 'https://github.com/Skauden/Inpense',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'chatspromo',
    title: 'Chatspromo',
    subtitle: 'WhatsApp group tools',
    genre: 'Productivity · Client project',
    icon: '/icons/chatspromo.webp',
    text: 'Tools for growing and running WhatsApp groups: share a group with its invite link and QR code, add contacts and send your saved messages. Built and shipped on Google Play for a client.',
    features: [
      'Grow a group with its invite link and QR code',
      'Add contacts to your groups',
      'Saved messages, ready to send',
      'Safe, randomised delays between messages',
    ],
    meta: ['Android', 'Flutter', 'Dart', 'Kotlin'],
    badge: 'Shipped',
    play: 'https://play.google.com/store/apps/details?id=com.bulksender.bulkmessaging.chatspromo.marketing&pcampaignid=web_share',
  },
  {
    id: 'nulanote',
    title: 'Nulanote',
    subtitle: 'Note-taking app',
    genre: 'Notes · Open source',
    icon: '/icons/nulanote.webp',
    text: 'A minimal note-taking app: open it, write, and find your notes again later. Nothing in the way.',
    features: ['Clean, distraction-free writing', 'Quick to open, quick to save'],
    meta: ['Android', 'Flutter', 'Dart'],
    link: 'https://github.com/Skauden/Nulanote',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'autosave-contact',
    title: 'Autosave Contact',
    subtitle: 'Save WhatsApp numbers automatically',
    genre: 'Productivity · Client project',
    icon: '/icons/autosave.webp',
    text: 'Pulls the members out of a WhatsApp group and saves the numbers you do not have yet straight to your contacts. Built and shipped on Google Play for a client.',
    features: ['Extracts the members of a WhatsApp group', 'Finds numbers not in your contacts yet', 'Saves them to your contacts automatically'],
    meta: ['Android', 'Flutter', 'Dart', 'Kotlin'],
    badge: 'Shipped',
    play: 'https://play.google.com/store/apps/details?id=com.autosavecontact.bulksender.autocontactsaver.contactsaver&pcampaignid=web_share',
  },
];

const webApps: App[] = [
  {
    id: 'ptfl-builder',
    title: 'PTFL-Builder',
    subtitle: 'Portfolio Builder',
    genre: 'Website builder',
    icon: '/icons/ptfl.svg',
    text: 'A drag-and-drop builder for portfolio websites that runs in your browser. Design your portfolio page by page, then export it as a plain website you can host anywhere.',
    features: [
      'Visual editor: drag to move, handles to resize, undo and redo',
      'Home plus any number of pages, with menu links',
      'Theme lab: colours, fonts, backgrounds and hover effects',
      'Preview at desktop, tablet and phone sizes',
      'Export as a ZIP of plain HTML, CSS and JavaScript',
    ],
    meta: ['Web browser', 'Astro', 'TypeScript'],
    link: 'https://ptfl.skauden.com',
  },
  {
    id: 'scanimation',
    title: 'Scanimation',
    subtitle: 'Character animation viewer',
    genre: '3D animation viewer',
    icon: '/icons/scanimation.svg',
    text: 'Drop in your own 3D characters and animations and watch them play. Animations made for a different skeleton are retargeted onto your character automatically. Everything stays in your browser: no account, no uploads.',
    features: [
      'Opens FBX, GLB / glTF, DAE and OBJ files with their textures',
      'Retargets between Mixamo, Unreal, Unity and Blender rigs',
      'Playback controls, skeleton view and blend shape sliders',
      'Export the character with all its animations as one GLB',
      'Local-first: your files never leave your computer',
    ],
    meta: ['Web browser', 'TypeScript', 'Three.js'],
    link: 'https://scanimation.skauden.com',
  },
  {
    id: 'afterimage',
    title: 'Afterimage',
    subtitle: 'Photo editor',
    genre: 'Photo editing · On-device AI',
    icon: '/icons/afterimage.svg',
    text: 'A private photo editor and enhancer that runs entirely in your browser. Adjust, retouch, remove backgrounds and upscale with on-device AI. Your photos never leave your device.',
    features: [
      'Light and colour adjustments, filters, crop and rotate',
      'Healing brush and clone stamp',
      'Background removal and 2× / 4× AI upscaling, on your device',
      'Blank canvases with image layers, shapes and text',
      'Export as JPEG, PNG or WebP, even at a target file size',
    ],
    meta: ['Web browser', 'React', 'TypeScript', 'ONNX Runtime'],
    link: 'https://afterimage.skauden.com',
  },
];

// The tabs, in order. The first one is open when the page loads (unless the address says
// otherwise, e.g. /apps#web-apps or /apps#scanimation).
export const tabs = [
  { id: 'android-apps', label: 'Android Apps', apps: androidApps },
  { id: 'web-apps', label: 'Web Apps', apps: webApps },
];
