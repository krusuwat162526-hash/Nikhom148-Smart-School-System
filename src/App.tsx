import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { HolographicGrid } from './components/HolographicGrid';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage/LandingPage';
import { SystemCard } from './components/SystemCard';
import { CommunitySidebar } from './components/CommunitySidebar';
import { SupabaseDataFlow } from './components/SupabaseDataFlow';
import { Footer } from './components/Footer';
import { LiveDemoModal } from './components/LiveDemoModal';
import { GitHubModal } from './components/GitHubModal';
import { AuthPage } from './components/AuthPage';
import { RegistrationPortal } from './components/RegistrationPortal';
import { SystemSettingsPage } from './components/SystemSettingsPage';
import { SystemManagementPage } from './components/SystemManagementPage';
import { MobileBottomNav } from './components/MobileBottomNav';
import { SYSTEMS_DATA } from './data/systems';
import {
  AppView,
  SystemCardData,
  SystemSettings,
  DEFAULT_SYSTEM_SETTINGS,
  UserProfile,
  UserRole,
  DirectoryUser,
} from './types';
import {
  authService,
  FALLBACK_DIRECTORS,
  FALLBACK_TEACHERS,
} from './services/authService';
import { Sparkles, LayoutGrid, UserCheck, FolderKanban, Settings } from 'lucide-react';

const STORAGE_KEYS = {
  THEME: 'nikhom148_theme',
  SETTINGS: 'nikhom148_system_settings',
  SYSTEMS: 'nikhom148_systems_list',
};

export const App: React.FC = () => {
  // Navigation & View States (Starts on standalone Landing Page)
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Theme State (Dark / Light Mode)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  // System Settings State
  const [systemSettings, setSystemSettings] = useState<SystemSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return saved ? { ...DEFAULT_SYSTEM_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SYSTEM_SETTINGS;
    } catch {
      return DEFAULT_SYSTEM_SETTINGS;
    }
  });

  // Managed 12+ Digital Systems State (CRUD persisted)
  const [systems, setSystems] = useState<SystemCardData[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SYSTEMS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return SYSTEMS_DATA;
  });

  // Auth & Live Supabase Directory State (director & teacher-nikhom)
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() =>
    authService.getCurrentUser()
  );
  const [directors, setDirectors] = useState<DirectoryUser[]>(FALLBACK_DIRECTORS);
  const [teachers, setTeachers] = useState<DirectoryUser[]>(FALLBACK_TEACHERS);
  const [liveConnected, setLiveConnected] = useState(false);

  // Modals
  const [demoSystem, setDemoSystem] = useState<SystemCardData | null>(null);
  const [githubSystem, setGithubSystem] = useState<SystemCardData | null>(null);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);

  // Sync Theme class on <html>
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {}
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Sync Document Title with System Settings
  useEffect(() => {
    document.title = `${systemSettings.platformTitle} ${systemSettings.platformSubtitle}`;
  }, [systemSettings.platformTitle, systemSettings.platformSubtitle]);

  // Load live directory from Supabase ('director' & 'teacher-nikhom')
  const loadDirectory = useCallback(async () => {
    const res = await authService.fetchDirectory();
    setDirectors(res.directors);
    setTeachers(res.teachers);
    setLiveConnected(res.liveConnected);
  }, []);

  useEffect(() => {
    loadDirectory();
  }, [loadDirectory]);

  // Persist systems helper
  const persistSystems = (next: SystemCardData[]) => {
    setSystems(next);
    try {
      localStorage.setItem(STORAGE_KEYS.SYSTEMS, JSON.stringify(next));
    } catch {}
  };

  const handleAddSystem = (newSys: SystemCardData) => {
    persistSystems([...systems, newSys]);
  };

  const handleUpdateSystem = (updatedSys: SystemCardData) => {
    persistSystems(systems.map((s) => (s.id === updatedSys.id ? updatedSys : s)));
  };

  const handleDeleteSystem = (id: string) => {
    persistSystems(systems.filter((s) => s.id !== id));
  };

  const handleResetDefaultSystems = () => {
    persistSystems(SYSTEMS_DATA);
  };

  const handleSaveSettings = (newSettings: SystemSettings) => {
    setSystemSettings(newSettings);
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(newSettings));
    } catch {}
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenAuth = () => {
    setCurrentView('auth');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnterPortal = () => {
    if (!currentUser) {
      setCurrentView('auth');
    } else {
      setCurrentView('systems');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreSystems = () => {
    setCurrentView('systems');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (_role: UserRole, userProfile: UserProfile) => {
    setCurrentUser(userProfile);
    setCurrentView('systems');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignOut = () => {
    authService.clearSession();
    setCurrentUser(null);
    setCurrentView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter systems by search query and category
  const filteredSystems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return systems.filter((sys) => {
      const matchesSearch =
        !q ||
        sys.name.toLowerCase().includes(q) ||
        sys.thName.toLowerCase().includes(q) ||
        sys.description.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === 'all' || sys.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [systems, searchQuery, selectedCategory]);

  // 1. STANDALONE LANDING PAGE VIEW
  if (currentView === 'landing') {
    return (
      <>
        <LandingPage
          systems={systems}
          systemSettings={systemSettings}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          currentUser={currentUser}
          directorsCount={directors.length}
          teachersCount={teachers.length}
          onEnterPortal={handleEnterPortal}
          onExploreSystems={handleExploreSystems}
          onOpenAuth={handleOpenAuth}
          onOpenRegister={() => setRegisterModalOpen(true)}
          onOpenDemo={(sys) => setDemoSystem(sys)}
        />

        <LiveDemoModal system={demoSystem} onClose={() => setDemoSystem(null)} />

        {registerModalOpen && (
          <RegistrationPortal
            onClose={() => setRegisterModalOpen(false)}
            onSwitchToAuth={() => {
              setRegisterModalOpen(false);
              handleOpenAuth();
            }}
          />
        )}
      </>
    );
  }

  // 2. FULL-PAGE AUTH VIEW (Classroom Management System Style)
  if (currentView === 'auth') {
    return (
      <>
        <AuthPage
          onLogin={handleLoginSuccess}
          systemSettings={systemSettings}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          directors={directors}
          teachers={teachers}
          onBackToLanding={() => {
            setCurrentView('landing');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSwitchToRegister={() => {
            setCurrentView('landing');
            setRegisterModalOpen(true);
          }}
        />
        {registerModalOpen && (
          <RegistrationPortal
            onClose={() => setRegisterModalOpen(false)}
            onSwitchToAuth={() => {
              setRegisterModalOpen(false);
              setCurrentView('auth');
            }}
          />
        )}
      </>
    );
  }

  // 3. INTERNAL SMART SCHOOL PORTAL VIEWS (Systems Hub / Manage Systems / System Settings)
  return (
    <div className="relative min-h-dvh flex flex-col justify-between p-3 pb-24 sm:p-5 sm:pb-24 md:p-6 md:pb-8 lg:p-8 text-slate-900 dark:text-slate-100 selection:bg-sky-400 selection:text-slate-900 transition-colors duration-300">
      {/* Background Holographic Matrix & Floating Particle Canvas */}
      {systemSettings.enableHolographicGrid && <HolographicGrid theme={theme} />}

      {/* Main App Container */}
      <div className="relative z-10 max-w-[1600px] w-full mx-auto flex-1 flex flex-col">
        {/* Top Floating Portal Navbar */}
        <Navbar
          currentView={currentView}
          setCurrentView={(view) => {
            setCurrentView(view);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          searchQuery={searchQuery}
          setSearchQuery={(q) => {
            setSearchQuery(q);
            if (q.trim()) setCurrentView('systems');
          }}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          totalSystems={systems.length}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          systemSettings={systemSettings}
          currentUser={currentUser}
          onOpenAuth={handleOpenAuth}
          onOpenRegister={() => setRegisterModalOpen(true)}
          onSignOut={handleSignOut}
        />

        {/* User Session Banner (if logged in & notifications enabled) */}
        {currentUser && systemSettings.enableNotifications && (
          <div className="mb-6 p-3 sm:p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-500/40 text-xs text-emerald-800 dark:text-emerald-200 flex flex-wrap items-center justify-between gap-3 shadow-md animate-in fade-in">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping shrink-0" />
              <UserCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>
                เข้าสู่ระบบแล้ว:{' '}
                <strong className="text-slate-900 dark:text-white">{currentUser.name}</strong>{' '}
                <span className="font-mono opacity-80">(@{currentUser.username})</span> •{' '}
                {currentUser.roleTitle}{' '}
                {currentUser.sourceTable && (
                  <span className="ml-1 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/70 font-mono text-[10px]">
                    {currentUser.sourceTable}
                  </span>
                )}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentView('manage-systems')}
                className="px-3 py-1 rounded-lg bg-white/80 dark:bg-emerald-900/60 hover:bg-white dark:hover:bg-emerald-900 text-emerald-700 dark:text-emerald-200 text-[0.7rem] font-bold border border-emerald-200 dark:border-emerald-700/60 transition-colors cursor-pointer"
              >
                จัดการระบบ
              </button>
              <button
                type="button"
                onClick={() => setCurrentView('settings')}
                className="px-3 py-1 rounded-lg bg-white/80 dark:bg-emerald-900/60 hover:bg-white dark:hover:bg-emerald-900 text-emerald-700 dark:text-emerald-200 text-[0.7rem] font-bold border border-emerald-200 dark:border-emerald-700/60 transition-colors cursor-pointer"
              >
                ตั้งค่าระบบ
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="px-3 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 text-[0.7rem] font-bold border border-rose-200 dark:border-rose-800/60 transition-colors cursor-pointer"
              >
                ออกจากระบบ
              </button>
            </div>
          </div>
        )}

        {/* PORTAL VIEW 1: Digital Systems Hub */}
        {currentView === 'systems' && (
          <div className="animate-in fade-in duration-300 space-y-6">
            <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-sky-400/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider mb-1">
                  <LayoutGrid className="w-4 h-4" />
                  <span>DIGITAL SYSTEMS HUB</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  {systems.length} ระบบเทคโนโลยีดิจิทัลสถานศึกษา ({systemSettings.platformSubtitle})
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-200 font-sarabun mt-1">
                  {systemSettings.platformTitle} • {systemSettings.schoolName}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/90 px-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-600 text-xs font-mono text-sky-700 dark:text-sky-200">
                  <Sparkles className="w-4 h-4 text-sky-500 dark:text-sky-400" />
                  <span>
                    แสดง {filteredSystems.length} จาก {systems.length} ระบบ
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCurrentView('manage-systems')}
                  className="px-4 py-2 rounded-2xl glow-cyan-btn text-white text-xs font-bold flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <FolderKanban className="w-3.5 h-3.5" />
                  <span>จัดการระบบ</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentView('settings')}
                  className="px-3.5 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-white border border-slate-200 dark:border-slate-600 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>ตั้งค่า</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 items-start">
              <CommunitySidebar />

              <main className="flex-1 w-full">
                {filteredSystems.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {filteredSystems.map((system, index) => (
                      <SystemCard
                        key={system.id}
                        system={system}
                        index={index}
                        onOpenDemo={(sys) => setDemoSystem(sys)}
                        onOpenGithub={(sys) => setGithubSystem(sys)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="glass-panel-dark rounded-3xl p-12 text-center text-slate-600 dark:text-slate-200 my-8 border border-slate-200 dark:border-slate-700">
                    <Sparkles className="w-10 h-10 text-sky-500 dark:text-sky-400 mx-auto mb-3" />
                    <p className="text-base font-bold text-slate-900 dark:text-white">
                      ไม่พบระบบที่ตรงกับคำค้นหา "{searchQuery}"
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('all');
                      }}
                      className="mt-4 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold shadow-md transition-all cursor-pointer"
                    >
                      ล้างตัวกรองทั้งหมด
                    </button>
                  </div>
                )}
              </main>
            </div>
          </div>
        )}

        {/* PORTAL VIEW 2: System Management (Add / Edit / Delete 12 Systems) */}
        {currentView === 'manage-systems' && (
          <SystemManagementPage
            systems={systems}
            onAddSystem={handleAddSystem}
            onUpdateSystem={handleUpdateSystem}
            onDeleteSystem={handleDeleteSystem}
            onResetDefaults={handleResetDefaultSystems}
            onOpenDemo={(sys) => setDemoSystem(sys)}
          />
        )}

        {/* PORTAL VIEW 3: System Settings Page */}
        {currentView === 'settings' && (
          <SystemSettingsPage
            settings={systemSettings}
            onSaveSettings={handleSaveSettings}
            theme={theme}
            onSetTheme={setTheme}
            directors={directors}
            teachers={teachers}
            totalSystems={systems.length}
            liveConnected={liveConnected}
            onRefreshDirectory={loadDirectory}
          />
        )}

        {/* Bottom Realtime Supabase Data Flow Panel */}
        <div className="mt-12">
          <SupabaseDataFlow />
        </div>

        {/* Official Platform Footer */}
        <Footer systemSettings={systemSettings} />
      </div>

      {/* Fixed Mobile Bottom Navigation Bar (phones < 768px) */}
      <MobileBottomNav
        currentView={currentView}
        setCurrentView={setCurrentView}
        totalSystems={systems.length}
      />

      {/* Modals */}
      <LiveDemoModal system={demoSystem} onClose={() => setDemoSystem(null)} />
      <GitHubModal system={githubSystem} onClose={() => setGithubSystem(null)} />
      {registerModalOpen && (
        <RegistrationPortal
          onClose={() => setRegisterModalOpen(false)}
          onSwitchToAuth={() => {
            setRegisterModalOpen(false);
            handleOpenAuth();
          }}
        />
      )}
    </div>
  );
};
