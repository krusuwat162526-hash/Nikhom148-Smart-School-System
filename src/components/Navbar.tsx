import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Filter,
  Shield,
  Sparkles,
  Lock,
  UserPlus,
  Home,
  LayoutGrid,
  Menu,
  X,
  Sun,
  Moon,
  Settings,
  FolderKanban,
  ChevronDown,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { AppView, SystemSettings, UserProfile } from '../types';
import { ObecLogo } from './ObecLogo';

interface NavbarProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  totalSystems: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  systemSettings: SystemSettings;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onOpenRegister: () => void;
  onSignOut: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  totalSystems,
  theme,
  onToggleTheme,
  systemSettings,
  currentUser,
  onOpenAuth,
  onOpenRegister,
  onSignOut,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const categories = [
    { id: 'all', label: `ทั้งหมด (${totalSystems} ระบบ)` },
    { id: 'saraban', label: 'สารบรรณ' },
    { id: 'qa_planning', label: 'ประกันคุณภาพ & แผน' },
    { id: 'portfolio', label: 'วิทยฐานะ & PA' },
    { id: 'finance', label: 'งบประมาณ' },
    { id: 'academic', label: 'วิชาการ & LMS' },
    { id: 'healthcare', label: 'ห้องพยาบาล' },
    { id: 'hr', label: 'งานบุคคล (HR)' },
    { id: 'student_affairs', label: 'ดูแลช่วยเหลือนักเรียน' },
  ];

  const navButtons: { id: AppView; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    { id: 'landing', label: 'Landing Page', shortLabel: 'Landing', icon: <Home className="w-3.5 h-3.5" /> },
    {
      id: 'systems',
      label: `ระบบงาน (${totalSystems})`,
      shortLabel: `ระบบงาน (${totalSystems})`,
      icon: <LayoutGrid className="w-3.5 h-3.5" />,
    },
    {
      id: 'manage-systems',
      label: 'จัดการระบบ',
      shortLabel: 'จัดการระบบ',
      icon: <FolderKanban className="w-3.5 h-3.5" />,
    },
    {
      id: 'settings',
      label: 'การตั้งค่าระบบ',
      shortLabel: 'ตั้งค่าระบบ',
      icon: <Settings className="w-3.5 h-3.5" />,
    },
  ];

  const roleBadgeText =
    currentUser?.role === 'DIRECTOR'
      ? 'ผู้บริหาร'
      : currentUser?.role === 'ADMIN'
      ? 'ผู้ดูแลระบบ'
      : 'ครู/บุคลากร';

  return (
    <header className="relative z-30 mb-6">
      <div className="glass-panel-glow rounded-3xl px-4 sm:px-6 py-3.5 shadow-2xl border border-sky-400/30">
        {/* Main Navbar Row */}
        <div className="flex items-center justify-between gap-3">
          {/* Left: Brand & Emblem */}
          <div
            onClick={() => setCurrentView('landing')}
            className="flex items-center gap-3 cursor-pointer group min-w-0"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-sky-400 to-indigo-600 p-0.5 shadow-lg shadow-sky-500/30 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[14px] p-1 flex items-center justify-center">
                <ObecLogo size={32} src={systemSettings.obecLogoUrl} />
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight truncate">
                  {systemSettings.platformSubtitle}
                </h1>
                <span className="hidden xl:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.62rem] font-bold bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-700/80 shrink-0">
                  <Sparkles className="w-2.5 h-2.5 text-sky-500 dark:text-sky-400" />
                  Smart School
                </span>
              </div>
              <p className="text-[0.68rem] text-slate-600 dark:text-slate-200 font-sarabun leading-tight truncate hidden sm:block">
                {systemSettings.platformTitle} • {systemSettings.schoolName}
              </p>
            </div>
          </div>

          {/* Center: Main View Navigation Switcher */}
          <nav className="hidden xl:flex items-center gap-1 bg-slate-100/90 dark:bg-slate-900/90 p-1 rounded-2xl border border-slate-200 dark:border-slate-700 shrink-0">
            {navButtons.map((btn) => {
              const isActive = currentView === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setCurrentView(btn.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                      : 'text-slate-600 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800'
                  }`}
                >
                  {btn.icon}
                  <span>{btn.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Theme Toggle, Auth/User & Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 sm:px-3 sm:py-2 min-h-[40px] min-w-[40px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-300 border border-slate-200 dark:border-slate-600 hover:border-sky-400 text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
              title={theme === 'dark' ? 'เปลี่ยนเป็นโหมดสว่าง (Light Mode)' : 'เปลี่ยนเป็นโหมดมืด (Dark Mode)'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-300" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
              <span className="hidden md:inline text-slate-700 dark:text-white">
                {theme === 'dark' ? 'Light' : 'Dark'}
              </span>
            </button>

            {currentUser ? (
              /* Logged-in User Profile Dropdown */
              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 min-h-[40px] rounded-xl bg-purple-50 dark:bg-purple-950/70 hover:bg-purple-100 dark:hover:bg-purple-900/80 border border-purple-200 dark:border-purple-500/50 text-purple-900 dark:text-purple-100 text-xs font-bold transition cursor-pointer"
                >
                  <div className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                    {currentUser.role === 'DIRECTOR'
                      ? 'ผอ'
                      : currentUser.role === 'ADMIN'
                      ? 'AD'
                      : 'ครู'}
                  </div>
                  <span className="max-w-[90px] sm:max-w-[140px] truncate hidden sm:inline">
                    {currentUser.name}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      userMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-2rem)] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 py-2 text-slate-800 dark:text-slate-200 z-50 text-xs animate-in fade-in">
                    <div className="px-4 py-3 bg-gradient-to-r from-purple-50 to-sky-50 dark:from-purple-950/60 dark:to-slate-800/60 border-b border-slate-100 dark:border-slate-800">
                      <div className="font-bold text-slate-900 dark:text-white text-sm truncate">
                        {currentUser.name}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200">
                          {roleBadgeText}
                        </span>
                        <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                          @{currentUser.username}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                        {currentUser.roleTitle}
                      </div>
                    </div>

                    <div className="py-1">
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          setCurrentView('manage-systems');
                        }}
                        className="w-full px-4 py-2.5 text-left flex items-center gap-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer font-semibold"
                      >
                        <FolderKanban className="w-4 h-4 text-sky-500" />
                        <span>การจัดการระบบ ({totalSystems} ระบบ)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          setCurrentView('settings');
                        }}
                        className="w-full px-4 py-2.5 text-left flex items-center gap-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer font-semibold"
                      >
                        <Settings className="w-4 h-4 text-purple-500" />
                        <span>การตั้งค่าระบบ (System Settings)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          onOpenAuth();
                        }}
                        className="w-full px-4 py-2.5 text-left flex items-center gap-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer font-semibold"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-500" />
                        <span>สลับผู้ใช้งาน</span>
                      </button>
                    </div>

                    <div className="border-t border-slate-100 dark:border-slate-800 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          onSignOut();
                        }}
                        className="w-full px-4 py-2.5 text-left flex items-center gap-2.5 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition cursor-pointer font-bold"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>ออกจากระบบ</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="px-3 sm:px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-purple-600/25 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>เข้าสู่ระบบ</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="hidden sm:flex px-3.5 py-2 rounded-xl glow-cyan-btn text-white text-xs font-bold items-center gap-1.5 shadow-md transition-all flex-shrink-0 cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>สมัครสมาชิก</span>
                </button>
              </>
            )}

            {/* Mobile Menu Trigger (phones only; tablets show full horizontal tab bar below) */}
            <button
              type="button"
              aria-label="เปิดเมนูนำทาง"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 min-h-[40px] min-w-[40px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-600 md:hidden flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Dedicated Tablet Navigation Bar (md to lg screens, 768px - 1279px) */}
        <nav className="hidden md:flex xl:hidden items-center gap-1.5 mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 overflow-x-auto no-scrollbar">
          {navButtons.map((btn) => {
            const isActive = currentView === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setCurrentView(btn.id)}
                className={`px-4 py-2 min-h-[40px] rounded-xl text-xs font-bold flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                    : 'bg-slate-100/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600'
                }`}
              >
                {btn.icon}
                <span>{btn.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile Dropdown Menu (phones < 768px) */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-3.5 mt-3 border-t border-slate-200 dark:border-slate-700 space-y-2 animate-in fade-in">
            <div className="grid grid-cols-2 gap-2">
              {navButtons.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => {
                    setCurrentView(btn.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`p-2.5 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    currentView === btn.id
                      ? 'bg-sky-500 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600'
                  }`}
                >
                  {btn.icon}
                  <span>{btn.shortLabel}</span>
                </button>
              ))}
            </div>
            {!currentUser && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRegister();
                }}
                className="w-full py-2.5 min-h-[44px] rounded-xl glow-cyan-btn text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>สมัครสมาชิกใหม่</span>
              </button>
            )}
          </div>
        )}

        {/* Search & Category Filter Sub-Bar (Shown when on Systems view) */}
        {currentView === 'systems' && (
          <div className="mt-4 pt-3.5 border-t border-slate-200 dark:border-slate-700 space-y-3 animate-in fade-in">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              {/* Search input */}
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 dark:text-slate-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหาระบบงาน, ว.PA, สารบรรณ..."
                  className="w-full pl-9 pr-8 py-2.5 sm:py-2 rounded-xl bg-slate-50 dark:bg-slate-800/95 text-base sm:text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-300 border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 shadow-inner"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Status Badge */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-600 text-xs text-slate-700 dark:text-slate-100 font-medium">
                <Shield className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                <span>สพฐ. & สมศ. Verified Standard</span>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs">
              <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1 text-[0.68rem] uppercase tracking-wider font-bold mr-1 flex-shrink-0">
                <Filter className="w-3 h-3 text-sky-500 dark:text-sky-400" />
                หมวดหมู่:
              </span>
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 min-h-[34px] rounded-xl transition-all font-semibold flex-shrink-0 text-xs cursor-pointer ${
                      isSelected
                        ? 'bg-sky-500 text-white shadow-sm shadow-sky-500/30'
                        : 'bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-600'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
