import React, { useState } from 'react';
import {
  ArrowRight,
  Menu,
  ShieldCheck,
  X,
  Sun,
  Moon,
  Sparkles,
} from 'lucide-react';
import { ObecLogo } from '../ObecLogo';
import { SystemSettings, UserProfile } from '../../types';

interface LandingNavbarProps {
  systemSettings: SystemSettings;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  currentUser: UserProfile | null;
  onEnterPortal: () => void;
  onOpenAuth: () => void;
  onScrollTo: (sectionId: string) => void;
}

export const LandingNavbar: React.FC<LandingNavbarProps> = ({
  systemSettings,
  theme,
  onToggleTheme,
  currentUser,
  onEnterPortal,
  onOpenAuth,
  onScrollTo,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'systems-preview', label: '12 ระบบงาน' },
    { id: 'workflow', label: 'ขั้นตอนการทำงาน' },
    { id: 'roi', label: 'คำนวณความคุ้มค่า' },
    { id: 'features', label: 'ความสามารถหลัก' },
    { id: 'faq', label: 'คำถามที่พบบ่อย' },
  ];

  const handleMobileScroll = (sectionId: string) => {
    setMobileMenuOpen(false);
    onScrollTo(sectionId);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/92 dark:bg-[#111c34]/95 backdrop-blur-xl border-b border-slate-200/90 dark:border-slate-700/90 shadow-sm transition-colors duration-300 safe-area-top">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[64px] py-1.5 gap-2 sm:gap-4">
          {/* Left: School & Platform Brand */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 text-left cursor-pointer group min-w-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-sky-400 to-indigo-600 p-0.5 shadow-md shadow-sky-500/20 shrink-0 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[10px] p-1 flex items-center justify-center">
                <ObecLogo size={26} src={systemSettings.obecLogoUrl} />
              </div>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs sm:text-sm font-black text-slate-900 dark:text-white leading-tight truncate">
                  {systemSettings.platformSubtitle}
                </span>
                <span className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 dark:bg-sky-900/80 text-sky-700 dark:text-sky-200 border border-sky-200 dark:border-sky-600 shrink-0">
                  <Sparkles className="w-2.5 h-2.5" />
                  Smart School
                </span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-300 hidden sm:block leading-tight mt-0.5 truncate font-sarabun">
                {systemSettings.platformTitle} • {systemSettings.schoolName}
              </div>
            </div>
          </button>

          {/* Center: Clean Anchor Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-200 shrink-0">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onScrollTo(link.id)}
                className="px-3 py-1.5 rounded-xl hover:text-sky-600 dark:hover:text-sky-300 hover:bg-sky-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right: Theme Toggle, Auth, Open Portal & Mobile Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 sm:px-2.5 sm:py-1.5 min-h-[40px] min-w-[40px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-300 border border-slate-200 dark:border-slate-600 transition cursor-pointer flex items-center justify-center gap-1.5 text-xs font-bold"
              title={theme === 'dark' ? 'เปลี่ยนเป็นโหมดสว่าง' : 'เปลี่ยนเป็นโหมดมืด'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-300" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
              <span className="hidden xl:inline text-slate-700 dark:text-white">
                {theme === 'dark' ? 'Light' : 'Dark'}
              </span>
            </button>

            {/* Sign In Button */}
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-2.5 sm:px-3.5 py-2 sm:py-1.5 min-h-[40px] rounded-xl text-xs font-bold text-purple-700 dark:text-purple-200 bg-purple-50 dark:bg-purple-900/60 hover:bg-purple-100 dark:hover:bg-purple-800/80 border border-purple-200 dark:border-purple-500/60 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span className="max-w-[84px] sm:max-w-none truncate">{currentUser ? currentUser.username : 'เข้าสู่ระบบ'}</span>
            </button>

            {/* Enter Portal CTA */}
            <button
              type="button"
              onClick={onEnterPortal}
              className="hidden sm:flex px-4 py-1.5 min-h-[40px] rounded-xl text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 shadow-md shadow-purple-600/25 transition-all active:scale-95 cursor-pointer items-center gap-1.5"
            >
              <span>{currentUser ? 'เข้าสู่พอร์ทัล' : 'เปิดใช้งานระบบ'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label="เปิดเมนูนำทาง"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Tablet Quick Anchor Strip (md to lg, 768px - 1023px) */}
        <div className="hidden md:flex lg:hidden items-center gap-1.5 py-2 border-t border-slate-200/80 dark:border-slate-700/80 overflow-x-auto no-scrollbar text-xs font-semibold text-slate-600 dark:text-slate-200">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onScrollTo(link.id)}
              className="px-3 py-1.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 hover:text-sky-600 dark:hover:text-sky-300 whitespace-nowrap transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Tablet Quick-Scroll Navigation Strip (768px - 1023px) */}
        <div className="hidden md:flex lg:hidden items-center gap-1.5 py-2 border-t border-slate-200/80 dark:border-slate-700/80 overflow-x-auto no-scrollbar">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onScrollTo(link.id)}
              className="px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100/80 dark:bg-slate-800/80 hover:text-sky-600 dark:hover:text-sky-300 hover:bg-sky-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1 animate-in fade-in">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleMobileScroll(link.id)}
                className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-300 hover:bg-sky-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onEnterPortal();
                }}
                className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>เปิดใช้งานระบบ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
