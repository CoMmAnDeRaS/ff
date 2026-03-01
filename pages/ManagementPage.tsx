
import React, { useState } from 'react';
import { Announcement, Video, GalleryImage } from '../types';

interface Props {
  data: {
    legionName: string;
    tagline: string;
    announcements: Announcement[];
    videos: Video[];
    galleryImages: GalleryImage[];
  };
  onUpdate: (newData: any) => void;
}

const ManagementPage: React.FC<Props> = ({ data, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<'info' | 'news' | 'media'>('info');

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all data to defaults? This cannot be undone.')) {
      localStorage.removeItem('dejavu_legion_data');
      window.location.reload();
    }
  };

  const addNews = () => {
    const newItem: Announcement = {
      id: Date.now().toString(),
      title: 'New Announcement',
      content: 'Click edit to change this text...',
      date: new Date().toISOString().split('T')[0],
      author: 'Legion HQ',
      category: 'Social'
    };
    onUpdate({ announcements: [newItem, ...data.announcements] });
  };

  return (
    <div className="pt-32 pb-20 max-w-5xl mx-auto px-6">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-5xl font-cinzel font-bold text-white">Legion Sanctum</h1>
        <button 
          onClick={handleReset}
          className="text-red-400 border border-red-500/20 px-4 py-2 rounded text-xs uppercase tracking-widest hover:bg-red-500/10"
        >
          Reset to Defaults
        </button>
      </div>

      <div className="flex gap-4 mb-8 border-b border-white/10 pb-4">
        {['info', 'news', 'media'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`text-sm uppercase tracking-widest font-bold px-4 py-2 transition-all ${
              activeTab === tab ? 'text-gold border-b-2 border-gold' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="glass-panel p-8 rounded-2xl">
        {activeTab === 'info' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div>
              <label className="block text-gold text-xs uppercase tracking-widest mb-2 font-bold">Legion Name</label>
              <input 
                value={data.legionName}
                onChange={(e) => onUpdate({ legionName: e.target.value })}
                className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-gold outline-none text-xl font-cinzel"
              />
            </div>
            <div>
              <label className="block text-gold text-xs uppercase tracking-widest mb-2 font-bold">Hero Tagline</label>
              <textarea 
                rows={3}
                value={data.tagline}
                onChange={(e) => onUpdate({ tagline: e.target.value })}
                className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-gold outline-none leading-relaxed"
              />
            </div>
          </div>
        )}

        {activeTab === 'news' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <button 
              onClick={addNews}
              className="w-full border-2 border-dashed border-white/10 p-4 rounded-xl text-gray-500 hover:text-gold hover:border-gold/50 transition-all font-bold"
            >
              + Add New Announcement
            </button>
            <div className="space-y-4">
              {data.announcements.map((ann, idx) => (
                <div key={ann.id} className="p-4 bg-white/5 rounded-xl border border-white/10 flex flex-col gap-4">
                  <div className="flex gap-4">
                    <input 
                      value={ann.title}
                      onChange={(e) => {
                        const next = [...data.announcements];
                        next[idx].title = e.target.value;
                        onUpdate({ announcements: next });
                      }}
                      className="flex-1 bg-black/20 border border-white/10 rounded p-2 text-white font-bold"
                      placeholder="Title"
                    />
                    <select
                      value={ann.category}
                      onChange={(e) => {
                        const next = [...data.announcements];
                        next[idx].category = e.target.value as any;
                        onUpdate({ announcements: next });
                      }}
                      className="bg-black/20 border border-white/10 rounded p-2 text-gold text-sm"
                    >
                      <option>War</option>
                      <option>Siege</option>
                      <option>Social</option>
                      <option>Recruitment</option>
                      <option>Patch</option>
                      <option>Lore</option>
                    </select>
                  </div>
                  <textarea 
                    value={ann.content}
                    onChange={(e) => {
                      const next = [...data.announcements];
                      next[idx].content = e.target.value;
                      onUpdate({ announcements: next });
                    }}
                    className="bg-black/20 border border-white/10 rounded p-2 text-gray-400 text-sm"
                    rows={2}
                    placeholder="Content..."
                  />
                  <div className="flex justify-between items-center">
                    <input 
                      type="date"
                      value={ann.date}
                      onChange={(e) => {
                        const next = [...data.announcements];
                        next[idx].date = e.target.value;
                        onUpdate({ announcements: next });
                      }}
                      className="bg-transparent text-gray-500 text-xs outline-none"
                    />
                    <button 
                      onClick={() => onUpdate({ announcements: data.announcements.filter(a => a.id !== ann.id) })}
                      className="text-red-500 text-xs hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'media' && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div>
              <h3 className="text-gold font-cinzel mb-4">Videos (YouTube IDs)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.videos.map((vid, idx) => (
                  <div key={vid.id} className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-2">
                    <input 
                      value={vid.title}
                      onChange={(e) => {
                        const next = [...data.videos];
                        next[idx].title = e.target.value;
                        onUpdate({ videos: next });
                      }}
                      className="w-full bg-black/20 border border-white/10 rounded p-2 text-sm text-white font-bold"
                      placeholder="Video Title"
                    />
                    <input 
                      value={vid.youtubeId}
                      onChange={(e) => {
                        const next = [...data.videos];
                        next[idx].youtubeId = e.target.value;
                        onUpdate({ videos: next });
                      }}
                      className="w-full bg-black/20 border border-white/10 rounded p-2 text-xs text-gold"
                      placeholder="YouTube ID (e.g., dQw4w9WgXcQ)"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-gold font-cinzel mb-4">Gallery Images (Image URLs)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.galleryImages.map((img, idx) => (
                  <div key={img.id} className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-2">
                    <input 
                      value={img.title}
                      onChange={(e) => {
                        const next = [...data.galleryImages];
                        next[idx].title = e.target.value;
                        onUpdate({ galleryImages: next });
                      }}
                      className="w-full bg-black/20 border border-white/10 rounded p-2 text-sm text-white font-bold"
                      placeholder="Image Title"
                    />
                    <input 
                      value={img.url}
                      onChange={(e) => {
                        const next = [...data.galleryImages];
                        next[idx].url = e.target.value;
                        onUpdate({ galleryImages: next });
                      }}
                      className="w-full bg-black/20 border border-white/10 rounded p-2 text-xs text-blue-400"
                      placeholder="Image URL"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 p-4 bg-gold/10 border border-gold/20 rounded-xl text-center">
        <p className="text-gold text-sm italic">Changes are automatically saved to your browser's local storage.</p>
      </div>
    </div>
  );
};

export default ManagementPage;
