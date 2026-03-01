
import React, { useState } from 'react';
import { Video } from '../types';

interface Props {
  video: Video;
}

const VideoCard: React.FC<Props> = ({ video }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="group relative glass-panel rounded-xl overflow-hidden gold-glow">
      <div className="aspect-video relative overflow-hidden">
        {isPlaying ? (
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : (
          <>
            <img 
              src={video.thumbnail} 
              alt={video.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70" 
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all">
              <button 
                onClick={() => setIsPlaying(true)}
                className="w-16 h-16 bg-gold/90 rounded-full flex items-center justify-center text-black hover:scale-110 transition-transform shadow-xl"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
      
      {!isPlaying && (
        <div className="p-5">
          <div className="flex gap-2 mb-3">
            {video.tags.map(tag => (
              <span key={tag} className="text-[10px] uppercase tracking-widest text-gold/80 bg-gold/10 px-2 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
          <h4 className="font-cinzel text-lg text-white mb-2">{video.title}</h4>
          <p className="text-gray-400 text-xs line-clamp-2">{video.description}</p>
        </div>
      )}
    </div>
  );
};

export default VideoCard;
