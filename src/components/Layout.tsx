import React from 'react';
import { HelpCircle, User } from 'lucide-react';

interface HeaderProps {
  userName?: string;
  userAvatar?: string;
}

export const Header: React.FC<HeaderProps> = ({ userName, userAvatar }) => {
  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant h-16 px-8 flex items-center justify-between">
      <div className="flex items-center gap-2 text-primary">
        <HelpCircle size={24} />
        <span className="font-display font-semibold text-xl">Care Voice</span>
      </div>
      <div className="h-10 w-10 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center overflow-hidden">
        {userAvatar ? (
          <img src={userAvatar} alt={userName} className="w-full h-full object-cover" />
        ) : (
          <User className="text-on-surface-variant" size={20} />
        )}
      </div>
    </header>
  );
};
