
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AnnouncementCard from './components/AnnouncementCard';
import VideoCard from './components/VideoCard';
import LegionChat from './components/LegionChat';
import NewsPage from './pages/NewsPage';
import GalleryPage from './pages/GalleryPage';
import ManagementPage from './pages/ManagementPage';
import { INITIAL_ANNOUNCEMENTS, VIDEOS, GALLERY_IMAGES } from './constants';
import { Announcement, Video, GalleryImage } from './types';

// Utility for persistence
const STORAGE_KEY = 'dejavu_legion_data';

const Header: React.FC<{ legionName: string }> = ({ legionName }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel py-4 px-6 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center rotate-45 group-hover:rotate-0 transition-transform duration-500 overflow-hidden">
            <span className="text-black font-bold -rotate-45 group-hover:rotate-0 transition-transform">
              {legionName.substring(0, 2).toUpperCase()}
            </span>
          </div>
          <div>
            <h1 className="text-2xl font-cinzel font-bold text-white tracking-tighter leading-none">{legionName}</h1>
            <p className="text-[10px] text-gold tracking-widest uppercase opacity-80">Aion Legacy Legion</p>
          </div>
        </Link>
        <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-semibold items-center">
          <Link to="/" className="text-white hover:text-gold transition-colors">Home</Link>
          <Link to="/news" className="text-gray-400 hover:text-gold transition-colors">News</Link>
          <Link to="/gallery" className="text-gray-400 hover:text-gold transition-colors">Gallery</Link>
          <Link to="/manage" className="text-gray-500 hover:text-gold transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
            </svg>
          </Link>
          <a href="#recruitment" className="text-gold border border-gold/30 px-4 py-1.5 rounded hover:bg-gold hover:text-black transition-all">Join Us</a>
        </nav>
      </div>
    </header>
  );
};

const Hero: React.FC<{ name: string; tagline: string }> = ({ name, tagline }) => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center opacity-40"></div>
    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/40 to-transparent"></div>
    <div className="relative z-10 text-center px-4 max-w-4xl">
      <h2 className="text-7xl md:text-9xl font-cinzel font-bold text-white mb-6 animate-pulse tracking-[0.2em]">{name}</h2>
      <p className="text-xl md:text-2xl text-gray-300 font-light mb-10 leading-relaxed tracking-wide">
        {tagline}
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/gallery" className="bg-gold text-black px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-2xl">
          Watch PvP Reels
        </Link>
        <button className="glass-panel text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white/10 transition-all border border-white/20">
          Our History
        </button>
      </div>
    </div>
  </section>
);

const Home: React.FC<{ announcements: Announcement[]; videos: Video[]; name: string; tagline: string }> = ({ announcements, videos, name, tagline }) => {
  return (
    <div className="space-y-24 pb-20">
      <Hero name={name} tagline={tagline} />
      
      <section id="announcements" className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-6 flex-1">
            <h2 className="text-3xl font-cinzel font-bold text-white">Featured News</h2>
            <div className="h-[1px] flex-1 bg-white/10"></div>
          </div>
          <Link to="/news" className="text-gold text-sm uppercase tracking-widest hover:underline">View All News</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {announcements.slice(0, 3).map(ann => (
            <AnnouncementCard key={ann.id} announcement={ann} />
          ))}
        </div>
      </section>

      <section id="videos" className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-6 flex-1">
            <h2 className="text-3xl font-cinzel font-bold text-white">Recent Victories</h2>
            <div className="h-[1px] flex-1 bg-white/10"></div>
          </div>
          <Link to="/gallery" className="text-gold text-sm uppercase tracking-widest hover:underline">Full Gallery</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.slice(0, 3).map(video => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-cinzel font-bold text-white mb-6">Consult the Tactician</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Need advice for {name}? Our AI-powered legion tactician has analyzed thousands of battles 
            in the Abyss. Ask about gear optimization, PvP tactics, or our legion's history.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold">✓</div>
              <p className="text-sm text-gray-300">Expert advice on Stigma builds.</p>
            </div>
          </div>
        </div>
        <LegionChat />
      </section>
    </div>
  );
};

const App: React.FC = () => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      legionName: 'DEJA VU',
      tagline: 'We are the echo of the Abyss. We are the memories of your defeat.',
      announcements: INITIAL_ANNOUNCEMENTS,
      videos: VIDEOS,
      galleryImages: GALLERY_IMAGES
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const updateData = (newData: any) => setData(prev => ({ ...prev, ...newData }));

  return (
    <Router>
      <div className="min-h-screen flex flex-col pt-20">
        <Header legionName={data.legionName} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home 
              announcements={data.announcements} 
              videos={data.videos} 
              name={data.legionName}
              tagline={data.tagline}
            />} />
            <Route path="/news" element={<NewsPage announcements={data.announcements} />} />
            <Route path="/gallery" element={<GalleryPage videos={data.videos} images={data.galleryImages} />} />
            <Route path="/manage" element={<ManagementPage data={data} onUpdate={updateData} />} />
          </Routes>
        </main>
        <footer className="py-12 px-6 border-t border-white/10 text-center">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-left">
              <p className="font-cinzel text-lg font-bold text-white">{data.legionName}</p>
              <p className="text-xs text-gray-500">© 2024 Legion Portal. All rights reserved.</p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-white transition-colors">Discord</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">Aion Powerbook</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
