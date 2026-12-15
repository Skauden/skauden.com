// The games on the Games page (src/pages/games.astro): text, buttons and screenshots.
import simIcon from '../assets/games/simulator/icon.webp';
import sim1 from '../assets/games/simulator/1.webp';
import sim2 from '../assets/games/simulator/2.webp';
import sim3 from '../assets/games/simulator/3.webp';
import sim4 from '../assets/games/simulator/4.webp';
import fightIcon from '../assets/games/fighting/icon.webp';
import fight1 from '../assets/games/fighting/1.webp';
import fight2 from '../assets/games/fighting/2.webp';
import fight3 from '../assets/games/fighting/3.webp';
import aloneIcon from '../assets/games/you-alone/icon-moon.webp';
import alone1 from '../assets/games/you-alone/1.webp';
import alone2 from '../assets/games/you-alone/2.webp';
import alone3 from '../assets/games/you-alone/3.webp';
import alone4 from '../assets/games/you-alone/4.webp';
import alone5 from '../assets/games/you-alone/5.webp';

// The games' WhatsApp channel (the same one for both games).
const WHATSAPP = 'https://whatsapp.com/channel/0029Vb9Z6ObFSAtCOmPzcy1O';

// The games on this page, top to bottom. Screenshots: the first one is the big picture.
// Buttons: play = Google Play link, whatsapp = channel link, web = "Play the game" (browser games).
type Game = {
  id: string; title: string; subtitle: string; genre: string; icon?: ImageMetadata; text: string;
  features: string[]; meta: string[]; play?: string; whatsapp?: string; web?: string;
  shots: { src: ImageMetadata; alt: string }[];
};
export const games: Game[] = [
  {
    id: 'sheru-bhai-simulator',
    title: 'Sheru Bhai Simulator',
    subtitle: 'The White Lion',
    genre: 'Open-world life simulator',
    icon: simIcon,
    text: 'Live the royal life as Sheru Bhai, the white lion trillionaire of a Dubai-style island city. Bid on luxury cars, ride out with your security convoy, take on high-stakes missions and protect your family and your golden mansion.',
    features: [
      'Open world with story missions and free roam',
      'Luxury car auctions: bid and build your collection',
      'Drive with your royal security convoy',
      'Missions against the Cobra gang',
      'Fully offline, no sign-up',
    ],
    meta: ['Android', 'Unity', 'C#', 'Shaders'],
    play: 'https://play.google.com/store/apps/details?id=com.skaudenstudio.sherubhai.richlion.lion3d.whitelion.simulator&pcampaignid=web_share',
    whatsapp: WHATSAPP,
    shots: [
      { src: sim1, alt: 'Sheru Bhai in front of his golden mansion with his bodyguards' },
      { src: sim2, alt: 'Luxury car auction with Sheru Bhai bidding' },
      { src: sim3, alt: 'Mission: taking down the Cobra gang' },
      { src: sim4, alt: 'Driving a golden car with the security convoy' },
    ],
  },
  {
    id: 'sheru-bhai-fighting',
    title: 'Sheru Bhai Fighting',
    subtitle: 'Street boxing',
    genre: '1v1 3D fighting game',
    icon: fightIcon,
    text: 'Offline 1v1 street boxing. Sheru Bhai fights his way up the city’s underground fight club, one fighter at a time, all the way to its owner: Cobra.',
    features: [
      'Story mode: Panther, Camel, Tiger, Buffalo, Dragon, then Cobra',
      'Quick Fight, Training and a Practice Lesson',
      'Modern touch controls you can move and resize',
      'Every fighter has their own special move',
      'Fully offline, play against the computer',
    ],
    meta: ['Android', 'Unity', 'C#'],
    play: 'https://play.google.com/store/apps/details?id=skaudenstudio.sherubhai.sherubhaigame.sheruaura.sherulife.whitelion.fighting.boxing.simulator.lion3d&pcampaignid=web_share',
    whatsapp: WHATSAPP,
    shots: [
      { src: fight1, alt: 'Sheru Bhai boxing Panther in the ring' },
      { src: fight2, alt: 'Sheru Bhai against Dragon' },
      { src: fight3, alt: 'Sheru Bhai landing a punch on Cobra' },
    ],
  },
  {
    id: 'you-alone',
    title: 'You Alone',
    subtitle: 'Zombie Survivor',
    genre: 'First-person zombie survival',
    icon: aloneIcon,
    text: 'Nobody is coming. Hold out in a two-storey house while the dead crawl out of four glowing caves. By day you board up the doors and windows and buy gear; at night you survive the wave. Every night there are more of them, and new kinds.',
    features: [
      'Day and night: prepare by day, survive the night',
      'Board up 2 doors and 10 windows, repair them under attack',
      'Pistol, shotgun and SMG rifle, each with 3 upgrades',
      'Seven kinds of zombie, from runners to bloaters',
      'Co-op for up to 4 players and an online leaderboard',
    ],
    meta: ['Web browser', 'Three.js', 'TypeScript', 'Blender'],
    web: 'https://youalone.skauden.com',
    shots: [
      { src: alone1, alt: 'Day 2: inside the house with a pistol, the stairs and boarded windows ahead' },
      { src: alone2, alt: 'Night 3: a pale zombie with glowing eyes right in front, more coming down the hall' },
      { src: alone3, alt: 'Day 15: outside among dead trees and grey rocks, a glowing cave in the distance' },
      { src: alone4, alt: 'Night 16: a crowd of zombies packed into the room, the SMG rifle raised' },
      { src: alone5, alt: 'The main menu: solo, online multiplayer for up to 4 players and the leaderboard' },
    ],
  },
  {
    // No icon or screenshots yet: the card shows text only, full width.
    id: 'descend-the-truth',
    title: 'Descend The Truth',
    subtitle: 'Chapters I and II',
    genre: 'Third-person dark-fantasy horror',
    text: 'You are Kazzaar: no memory, half his face hidden, the Dagger of Sarika in his hand and something called Macula living inside him. Wake on a chapel altar, walk south through the dead and descend into the black water, as the truth about your past comes back one memory at a time.',
    features: [
      'Two story chapters: The Hollow Graves and The Drowned Choir',
      'Dagger combos, rolls and the dark powers of Macula',
      'Hollow, Shades and the Drowned, plus two bosses',
      'Vigil candles are checkpoints; your progress saves in the browser',
      'Play with keyboard and mouse or a gamepad',
    ],
    meta: ['Web browser', 'Three.js', 'TypeScript', 'Blender'],
    web: 'https://dtt.skauden.com',
    shots: [],
  },
];
