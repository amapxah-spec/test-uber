
import React from 'react';
import { Home, ClipboardList, User } from 'lucide-react';
import { AppScreen } from '../types';
import { MONGOLIAN_TRANSLATIONS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: AppScreen;
  onScreenChange: (screen: AppScreen) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentScreen, onScreenChange }) => {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-xl relative overflow-hidden">
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 flex items-center justify-around px-4 z-50">
        <button 
          onClick={() => onScreenChange(AppScreen.HOME)}
          className={`flex flex-col items-center gap-1 transition-colors ${currentScreen === AppScreen.HOME ? 'text-black' : 'text-gray-400'}`}
        >
          <Home size={24} />
          <span className="text-xs font-medium">{MONGOLIAN_TRANSLATIONS.home}</span>
        </button>
        <button 
          onClick={() => onScreenChange(AppScreen.ACTIVITY)}
          className={`flex flex-col items-center gap-1 transition-colors ${currentScreen === AppScreen.ACTIVITY ? 'text-black' : 'text-gray-400'}`}
        >
          <ClipboardList size={24} />
          <span className="text-xs font-medium">{MONGOLIAN_TRANSLATIONS.activity}</span>
        </button>
        <button 
          onClick={() => onScreenChange(AppScreen.ACCOUNT)}
          className={`flex flex-col items-center gap-1 transition-colors ${currentScreen === AppScreen.ACCOUNT ? 'text-black' : 'text-gray-400'}`}
        >
          <User size={24} />
          <span className="text-xs font-medium">{MONGOLIAN_TRANSLATIONS.account}</span>
        </button>
      </nav>
    </div>
  );
};

export default Layout;
