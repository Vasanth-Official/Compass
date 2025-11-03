
import React from 'react';
import { Badge as BadgeType } from '../types';

interface BadgeProps {
  badge: BadgeType;
  isUnlocked: boolean;
}

const Badge: React.FC<BadgeProps> = ({ badge, isUnlocked }) => {
  return (
    <div className={`relative group flex flex-col items-center p-4 rounded-lg transition-all duration-300 ${isUnlocked ? 'bg-gray-700' : 'bg-gray-800 opacity-50'}`}>
      <div className={`p-3 rounded-full ${isUnlocked ? 'bg-gradient-to-br from-brand-primary to-brand-secondary' : 'bg-gray-600'}`}>
        {badge.icon}
      </div>
      <p className={`mt-2 text-sm font-semibold text-center ${isUnlocked ? 'text-white' : 'text-gray-400'}`}>{badge.name}</p>
      
      <div className="absolute bottom-full mb-2 w-max max-w-xs p-2 text-xs text-white bg-gray-900 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none">
        {badge.description}
        <div className="absolute left-1/2 transform -translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-gray-900"></div>
      </div>
    </div>
  );
};

export default Badge;
