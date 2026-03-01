
import React from 'react';
import { GalleryImage } from '../types';

interface Props {
  image: GalleryImage;
}

const ImageCard: React.FC<Props> = ({ image }) => {
  return (
    <div className="group relative glass-panel rounded-xl overflow-hidden border border-white/10 hover:border-gold/30 transition-all duration-500 shadow-lg cursor-pointer">
      <div className="aspect-[4/3] relative overflow-hidden">
        <img 
          src={image.url} 
          alt={image.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          <span className="text-gold text-[10px] uppercase tracking-widest mb-1">{image.location}</span>
          <h4 className="text-white font-cinzel text-lg">{image.title}</h4>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;
