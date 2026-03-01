
import React, { useState } from 'react';
import VideoCard from '../components/VideoCard';
import ImageCard from '../components/ImageCard';
import { Video, GalleryImage } from '../types';

interface Props {
  videos: Video[];
  images: GalleryImage[];
}

const GalleryPage: React.FC<Props> = ({ videos, images }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'video' | 'photo'>('all');

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-cinzel font-bold text-white mb-4">Aetheric Records</h1>
        <p className="text-gray-400 max-w-2xl mx-auto mb-10">
          A visual history of our triumphs across the Abyss. From coordinated sieges 
          to the breathtaking landscapes of Atreia.
        </p>

        <div className="flex justify-center gap-4">
          {(['all', 'video', 'photo'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all border uppercase tracking-widest ${
                activeTab === tab 
                  ? 'bg-gold text-black border-gold' 
                  : 'text-gray-400 border-white/10 hover:border-gold/50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {(activeTab === 'all' || activeTab === 'video') && 
          videos.map(video => <VideoCard key={video.id} video={video} />)
        }
        {(activeTab === 'all' || activeTab === 'photo') && 
          images.map(img => <ImageCard key={img.id} image={img} />)
        }
      </div>
    </div>
  );
};

export default GalleryPage;
