
import { Announcement, Video, GalleryImage } from './types';

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: '1',
    title: 'The Great Aetheric Shift',
    content: 'Mysterious rifts have begun appearing across Heiron and Beluslan. High Daevas report a thinning of the veil between dimensions. Legion members are advised to carry additional Rebirth Chalices and stay in groups of four or more.',
    date: '2024-05-20',
    author: 'Sage Kasir',
    category: 'Patch'
  },
  {
    id: '2',
    title: 'Gelkmaros Siege Success!',
    content: 'Fantastic job last night everyone. We managed to hold the fortress against two full alliances. Rewards have been distributed via mail.',
    date: '2024-05-15',
    author: 'Commander Vaelen',
    category: 'War'
  },
  {
    id: '3',
    title: 'Recruitment Open for Healers',
    content: 'We are currently looking for experienced Clerics and Chanters for our core PvP group. Please contact a Centurion in-game for an interview.',
    date: '2024-05-12',
    author: 'Deja Vu HQ',
    category: 'Recruitment'
  },
  {
    id: '4',
    title: 'Tiamat\'s Gaze: A New Threat',
    content: 'Scouts in Sarpan have detected a surge in Balaur activity near the Eye of Tiamat. We suspect a major offensive is brewing. Prepare your fire-resistance gear and sharpen your weapons. Deja Vu will be first at the frontline.',
    date: '2024-05-08',
    author: 'Tactician Lyra',
    category: 'Lore'
  },
  {
    id: '5',
    title: 'Manastone Synthesis Breakthrough',
    content: 'The Pandaemonium Sages have discovered a method to synthesize ancient Manastones with 15% higher efficiency. Visit the legion warehouse to trade in your fragments for the new composite stones.',
    date: '2024-05-05',
    author: 'Alchemist Oro',
    category: 'Patch'
  }
];

export const VIDEOS: Video[] = [
  {
    id: 'v1',
    title: 'Deja Vu vs The World - Abyss PvP',
    description: 'High stakes 24v24 skirmish in the Upper Abyss. Watch our coordinated strikes.',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200',
    youtubeId: 'dQw4w9WgXcQ',
    tags: ['PvP', 'Abyss', 'Massive']
  },
  {
    id: 'v2',
    title: 'Ganking in Inggison',
    description: 'A highlight reel of our small-scale roaming squad taking down high-rank targets.',
    thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1200',
    youtubeId: 'dQw4w9WgXcQ',
    tags: ['Roaming', 'Elite', 'Gank']
  },
  {
    id: 'v3',
    title: 'Legion Duel Tournament Finals',
    description: 'The final match between Vaelen and Kyros. Masterful class knowledge on display.',
    thumbnail: 'https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&q=80&w=1200',
    youtubeId: 'dQw4w9WgXcQ',
    tags: ['Tournament', '1v1', 'Skilled']
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'img1',
    url: 'https://images.unsplash.com/photo-1605142859862-978be7eba909?auto=format&fit=crop&q=80&w=1200',
    title: 'Sunset over Elysea',
    location: 'Verteron Observatory'
  },
  {
    id: 'img2',
    url: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&q=80&w=1200',
    title: 'Abyss Siege Formation',
    location: 'Upper Abyss Core'
  },
  {
    id: 'img3',
    url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&q=80&w=1200',
    title: 'Pandaemonium Cathedral',
    location: 'Asmodae Central'
  },
  {
    id: 'img4',
    url: 'https://images.unsplash.com/photo-1519074063912-ad2fe3f51b3d?auto=format&fit=crop&q=80&w=1200',
    title: 'Rifting in Eltnen',
    location: 'Desert Rifts'
  },
  {
    id: 'img5',
    url: 'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?auto=format&fit=crop&q=80&w=1200',
    title: 'Storming the Fortress',
    location: 'Krotan Refuge'
  },
  {
    id: 'img6',
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200',
    title: 'Ethereal Forest',
    location: 'Oriel Housing District'
  }
];
