import React from 'react';
import { Home, LayoutGrid, FolderKanban, Settings } from 'lucide-react';
import { AppView } from '../types';

interface MobileBottomNavProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  totalSystems: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentView,
  setCurrentView,
  totalSystems,
}) => {
  const items: { id: AppView; label: string; icon: React.ReactNode }[] = [
    { id: 'landing', label: 'หน้าหลัก', icon: <Home className="w-5 h-5" /> },
    {
      id: 'systems',
      label: `ระบบ (${totalSystems})`,
      icon: <LayoutGrid className="w-5 h-5" />,
    },
    { id: 'manage-systems', label: 'จัดการระบบ', icon: <FolderKanban className="w-5 h-5" /> },
    { id: 'settings', label: 'ตั้งค่า', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <nav
      aria-label="แถบนำทางมือถือ"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#111c34]/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-700 shadow-[0_-6px_24px_rgba(15,23,42,0.12)] dark:shadow-[0_-6px_24px_rgba(0,0,0,0.45)] safe-area-bottom"
    >
      <div className="grid grid-cols-4 max-w-lg mx-auto px-1.5 pt-1.5 gap-1">
        {items.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCurrentView(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl transition-all active:scale-95 cursor-pointer min-h-[54px] ${
                isActive
                  ? 'text-sky-600 dark:text-sky-300 bg-sky-50 dark:bg-sky-900/60'
                  : 'text-slate-500 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-300'
              }`}
            >
              <span className={isActive ? 'scale-105 transition-transform' : ''}>
                {item.icon}
              </span>
              <span
                className={`text-[10px] leading-tight truncate max-w-full ${
                  isActive ? 'font-bold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
