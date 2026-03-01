
import React from 'react';
import { Announcement } from '../types';

interface Props {
  announcement: Announcement;
}

const AnnouncementCard: React.FC<Props> = ({ announcement }) => {
  const getCategoryColor = (cat: Announcement['category']) => {
    switch (cat) {
      case 'War': return 'bg-red-900/40 text-red-400 border-red-500/30';
      case 'Recruitment': return 'bg-blue-900/40 text-blue-400 border-blue-500/30';
      case 'Social': return 'bg-green-900/40 text-green-400 border-green-500/30';
      case 'Siege': return 'bg-amber-900/40 text-amber-400 border-amber-500/30';
      default: return 'bg-gray-900/40 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="glass-panel p-6 rounded-xl hover:translate-y-[-4px] transition-all duration-300 border-l-4 border-gold group">
      <div className="flex justify-between items-start mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryColor(announcement.category)}`}>
          {announcement.category}
        </span>
        <span className="text-gray-500 text-sm">{announcement.date}</span>
      </div>
      <h3 className="text-xl font-cinzel text-white mb-2 group-hover:text-gold transition-colors">{announcement.title}</h3>
      <p className="text-gray-400 text-sm mb-4 leading-relaxed">{announcement.content}</p>
      <div className="pt-4 border-t border-white/5 text-xs text-gray-500 italic">
        Posted by: {announcement.author}
      </div>
    </div>
  );
};

export default AnnouncementCard;
