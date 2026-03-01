
export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  category: 'War' | 'Siege' | 'Social' | 'Recruitment' | 'Patch' | 'Lore';
}

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  youtubeId: string;
  tags: string[];
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  location: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
