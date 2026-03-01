
import React from 'react';
import AnnouncementCard from '../components/AnnouncementCard';
import { Announcement } from '../types';

interface Props {
  announcements: Announcement[];
}

const NewsPage: React.FC<Props> = ({ announcements }) => {
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-cinzel font-bold text-white mb-4">Legion Chronicles</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Stay updated with the latest movements in the Abyss, patch notes from the Sages, 
          and your legion's path to dominance.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {announcements.map(ann => (
          <AnnouncementCard key={ann.id} announcement={ann} />
        ))}
      </div>
    </div>
  );
};

export default NewsPage;
