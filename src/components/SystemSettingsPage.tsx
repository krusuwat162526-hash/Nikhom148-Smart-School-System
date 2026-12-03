import React, { useState, useEffect } from 'react';
import {
  Settings,
  School,
  Database,
  ShieldCheck,
  Palette,
  Save,
  RotateCcw,
  CheckCircle2,
  Server,
  RefreshCw,
  Sun,
  Moon,
  Search,
  Users,
  Sparkles,
  LayoutGrid,
  Bell,
  Sliders,
} from 'lucide-react';
import {
  SystemSettings,
  DEFAULT_SYSTEM_SETTINGS,
  DirectoryUser,
} from '../types';
import { SUPABASE_URL } from '../services/supabase';

interface SystemSettingsPageProps {
  settings: SystemSettings;
  onSaveSettings: (newSettings: SystemSettings) => void;
  theme: 'light' | 'dark';
  onSetTheme: (theme: 'light' | 'dark') => void;
  directors: DirectoryUser[];
  teachers: DirectoryUser[];
  totalSystems: number;
  liveConnected: boolean;
  onRefreshDirectory: () => Promise<void>;
}

export const SystemSettingsPage: React.FC<SystemSettingsPageProps> = ({
  settings,
  onSaveSettings,
  theme,
  onSetTheme,
  directors,
  teachers,
  totalSystems,
  liveConnected,
  onRefreshDirectory,
}) => {
  const [activeTab, setActiveTab] = useState<'GENERAL' | 'APPEARANCE' | 'DATABASE' | 'USERS'>('GENERAL');
  const [formData, setFormData] = useState<SystemSettings>({ ...settings });
  const [saveBanner, setSaveBanner] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [userSearch, setUserSearch] = useState('');
  const [userTableFilter, setUserTableFilter] = useState<'all' | 'director' | 'teacher-nikhom'>('all');

  useEffect(() => {
    setFormData({ ...settings });
  }, [settings]);

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onSaveSettings(formData);
    setSaveBanner('บันทึกการตั้งค่าระบบเรียบร้อยแล้ว การเปลี่ยนแปลงมีผลทันที');
    setTimeout(() => setSaveBanner(null), 3500);
  };

  const handleReset = () => {
    setFormData({ ...DEFAULT_SYSTEM_SETTINGS });
    onSaveSettings({ ...DEFAULT_SYSTEM_SETTINGS });
    setSaveBanner('คืนค่าการตั้งค่าเริ่มต้นเรียบร้อยแล้ว');
    setTimeout(() => setSaveBanner(null), 3500);
  };

  const handleForceRefresh = async () => {
    setIsRefreshing(true);
    try {
      await onRefreshDirectory();
      setSaveBanner('ซิงค์ข้อมูลล่าสุดจากตาราง director และ teacher-nikhom เรียบร้อยแล้ว');
      setTimeout(() => setSaveBanner(null), 3500);
    } finally {
      setIsRefreshing(false);
    }
  };

  const allUsers = [...directors, ...teachers];
  const filteredUsers = allUsers.filter((u) => {
    const matchesTable = userTableFilter === 'all' || u.sourceTable === userTableFilter;
    const q = userSearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.username.toLowerCase().includes(q) ||
      u.position.toLowerCase().includes(q) ||
      u.department.toLowerCase().includes(q);
    return matchesTable && matchesQuery;
  });

  const tabs = [
    { id: 'GENERAL' as const, label: 'ข้อมูลสถานศึกษา & ระบบ', icon: School },
    { id: 'APPEARANCE' as const, label: 'ธีมและการแสดงผล (Dark/Light)', icon: Palette },
    { id: 'DATABASE' as const, label: 'ฐานข้อมูล Supabase', icon: Database },
    { id: 'USERS' as const, label: `ผู้ใช้ (director & teacher-nikhom)`, icon: ShieldCheck },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-sky-400/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-sky-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/25 shrink-0">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider mb-1">
              <Sliders className="w-3.5 h-3.5" />
              <span>SYSTEM CONFIGURATION</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              การตั้งค่าระบบ (System Settings)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sarabun mt-1">
              จัดการข้อมูลสถานศึกษา ธีมสว่าง/มืด การเชื่อมต่อฐานข้อมูล Supabase และตรวจสอบรายชื่อผู้ใช้
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>คืนค่าเริ่มต้น</span>
          </button>
          <button
            type="button"
            onClick={() => handleSave()}
            className="px-5 py-2.5 rounded-xl glow-cyan-btn text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>บันทึกการตั้งค่า</span>
          </button>
        </div>
      </div>

      {/* Save Toast Banner */}
      {saveBanner && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-700/70 text-emerald-800 dark:text-emerald-200 text-xs sm:text-sm font-semibold flex items-center gap-2.5 shadow-md animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 dark:text-emerald-400 shrink-0" />
          <span>{saveBanner}</span>
        </div>
      )}

      {/* Settings Content Container */}
      <div className="glass-panel-dark rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700">
        {/* Tabs Navigation */}
        <div className="flex border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/80 px-3 sm:px-6 gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-3.5 text-xs sm:text-sm font-bold border-b-2 transition whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'border-sky-400 text-sky-600 dark:text-sky-300'
                    : 'border-transparent text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div className="p-5 sm:p-8">
          {/* TAB 1: GENERAL */}
          {activeTab === 'GENERAL' && (
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                    ชื่อระบบหลัก (ภาษาไทย)
                  </label>
                  <input
                    type="text"
                    value={formData.platformTitle}
                    onChange={(e) => setFormData({ ...formData, platformTitle: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/90 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                    ชื่อระบบภาษาอังกฤษ (Platform Brand)
                  </label>
                  <input
                    type="text"
                    value={formData.platformSubtitle}
                    onChange={(e) => setFormData({ ...formData, platformSubtitle: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/90 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                    ชื่อสถานศึกษา
                  </label>
                  <input
                    type="text"
                    value={formData.schoolName}
                    onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/90 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                    สังกัดสำนักงานเขตพื้นที่การศึกษา
                  </label>
                  <input
                    type="text"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/90 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                    รหัสสถานศึกษา (10 หลัก)
                  </label>
                  <input
                    type="text"
                    value={formData.schoolCode}
                    onChange={(e) => setFormData({ ...formData, schoolCode: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/90 text-slate-900 dark:text-white text-sm font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                      ปีการศึกษาปัจจุบัน
                    </label>
                    <select
                      value={formData.academicYear}
                      onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/90 text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
                    >
                      {formData.academicYears.map((yr) => (
                        <option key={yr} value={yr}>
                          ปีการศึกษา {yr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                      ภาคเรียน
                    </label>
                    <select
                      value={formData.semester}
                      onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/90 text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
                    >
                      <option value="1">ภาคเรียนที่ 1</option>
                      <option value="2">ภาคเรียนที่ 2</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 text-xs text-sky-900 dark:text-sky-200 flex items-start gap-3">
                <School className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-sm">การแสดงผลชื่อสถานศึกษาและชื่อแพลตฟอร์ม</div>
                  <p className="mt-1 text-slate-600 dark:text-slate-300 font-sarabun leading-relaxed">
                    ข้อมูลในหน้านี้จะถูกอัปเดตไปยังแถบนำทางด้านบน (Navbar), หน้าเข้าสู่ระบบ (Auth Page), ส่วนท้ายเว็บไซต์ (Footer) และส่วนหัวเอกสารรายงานทั้งหมดโดยอัตโนมัติ
                  </p>
                </div>
              </div>
            </form>
          )}

          {/* TAB 2: APPEARANCE (DARK / LIGHT MODE & UI) */}
          {activeTab === 'APPEARANCE' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                  <Palette className="w-4 h-4 text-sky-500" />
                  <span>โหมดสีของระบบ (Theme Mode)</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => onSetTheme('light')}
                    className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-start gap-4 ${
                      theme === 'light'
                        ? 'border-sky-500 bg-sky-50/80 dark:bg-sky-950/30 shadow-lg shadow-sky-500/15'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-sky-300'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                      <Sun className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 dark:text-white text-sm">
                          โหมดสว่าง (Light Mode)
                        </span>
                        {theme === 'light' && (
                          <span className="px-2 py-0.5 rounded-full bg-sky-500 text-white text-[10px] font-bold">
                            กำลังใช้งาน
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-sarabun">
                        พื้นหลังสีสว่างสะอาดตา เหมาะสำหรับการใช้งานในห้องเรียน เวลากลางวัน และงานเอกสารราชการ
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSetTheme('dark')}
                    className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-start gap-4 ${
                      theme === 'dark'
                        ? 'border-sky-500 bg-slate-900/90 shadow-lg shadow-sky-500/20'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-sky-300'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-indigo-950 text-sky-400 border border-indigo-800 flex items-center justify-center shrink-0">
                      <Moon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 dark:text-white text-sm">
                          โหมดมืด (Dark Mode)
                        </span>
                        {theme === 'dark' && (
                          <span className="px-2 py-0.5 rounded-full bg-sky-500 text-white text-[10px] font-bold">
                            กำลังใช้งาน
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-sarabun">
                        พื้นหลังโทนน้ำเงินเข้ม Holographic Glassmorphism ลดแสงสะท้อนและถนอมสายตา
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <label className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 flex items-center justify-between gap-4 cursor-pointer">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                        พื้นหลัง Holographic Grid & Particles
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        แสดงเส้นตารางและอนุภาคเคลื่อนไหวแบบอินเทอร์แอกทีฟ
                      </div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={formData.enableHolographicGrid}
                    onChange={(e) =>
                      setFormData({ ...formData, enableHolographicGrid: e.target.checked })
                    }
                    className="w-5 h-5 rounded accent-sky-500 cursor-pointer"
                  />
                </label>

                <label className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 flex items-center justify-between gap-4 cursor-pointer">
                  <div className="flex items-start gap-3">
                    <Bell className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                        การแจ้งเตือนสถานะระบบแบบเรียลไทม์
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        แสดงแถบสถานะการเข้าสู่ระบบและเหตุการณ์อัปเดต
                      </div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={formData.enableNotifications}
                    onChange={(e) =>
                      setFormData({ ...formData, enableNotifications: e.target.checked })
                    }
                    className="w-5 h-5 rounded accent-sky-500 cursor-pointer"
                  />
                </label>
              </div>
            </div>
          )}

          {/* TAB 3: DATABASE */}
          {activeTab === 'DATABASE' && (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-3 border border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Server className="w-5 h-5 text-cyan-400" />
                    <span className="font-bold text-sm">
                      การเชื่อมต่อเซิร์ฟเวอร์ Supabase Live
                    </span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 border ${
                      liveConnected
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full animate-pulse ${
                        liveConnected ? 'bg-emerald-400' : 'bg-amber-400'
                      }`}
                    />
                    {liveConnected ? 'ออนไลน์ (Live Supabase)' : 'โหมดสำรอง (Fallback Cache)'}
                  </span>
                </div>
                <div className="font-mono text-xs text-slate-300 break-all bg-slate-950 p-3 rounded-xl border border-slate-800">
                  Endpoint: {SUPABASE_URL}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/90">
                  <div className="text-xs text-slate-500 dark:text-slate-300">ตารางผู้บริหารสถานศึกษา</div>
                  <div className="font-bold font-mono text-purple-600 dark:text-purple-300 text-base mt-1">
                    director
                  </div>
                  <div className="text-xs text-slate-700 dark:text-white font-semibold mt-1">
                    {directors.length} บัญชี (ผู้บริหาร)
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/90">
                  <div className="text-xs text-slate-500 dark:text-slate-300">ตารางครูและบุคลากร</div>
                  <div className="font-bold font-mono text-amber-600 dark:text-amber-300 text-base mt-1">
                    teacher-nikhom
                  </div>
                  <div className="text-xs text-slate-700 dark:text-white font-semibold mt-1">
                    {teachers.length} บัญชี (ครู/บุคลากร/แอดมิน)
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/90">
                  <div className="text-xs text-slate-500 dark:text-slate-300">ระบบงานดิจิทัลทั้งหมด</div>
                  <div className="font-bold font-mono text-sky-600 dark:text-sky-300 text-base mt-1 flex items-center gap-1.5">
                    <LayoutGrid className="w-4 h-4" />
                    <span>{totalSystems} ระบบ</span>
                  </div>
                  <div className="text-xs text-slate-700 dark:text-white font-semibold mt-1">
                    จัดเก็บและซิงค์อัตโนมัติในระบบ
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleForceRefresh}
                  disabled={isRefreshing}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md shadow-purple-600/25 flex items-center gap-2 cursor-pointer disabled:opacity-60 transition"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                  <span>
                    {isRefreshing
                      ? 'กำลังดึงข้อมูลล่าสุดจาก Supabase...'
                      : 'รีเฟรชและซิงค์ข้อมูลจาก teacher-nikhom & director ทันที'}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: USERS DIRECTORY (director & teacher-nikhom) */}
          {activeTab === 'USERS' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="ค้นหาชื่อ, username, ตำแหน่ง หรือกลุ่มงาน..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  {[
                    { id: 'all' as const, label: `ทั้งหมด (${allUsers.length})` },
                    { id: 'director' as const, label: `director (${directors.length})` },
                    { id: 'teacher-nikhom' as const, label: `teacher-nikhom (${teachers.length})` },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setUserTableFilter(f.id)}
                      className={`px-3 py-2 min-h-[36px] rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                        userTableFilter === f.id
                          ? 'bg-sky-500 text-white shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 hover:border-sky-400'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile User Card List (< 768px) */}
              <div className="md:hidden space-y-2.5">
                {filteredUsers.map((u) => (
                  <div
                    key={`mobile-${u.sourceTable}-${u.id}`}
                    className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/90 p-3.5 space-y-2 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 dark:text-white text-sm truncate">
                          {u.name}
                        </div>
                        <div className="font-mono text-xs font-bold text-sky-600 dark:text-sky-300 mt-0.5">
                          @{u.username}
                        </div>
                      </div>
                      {u.role === 'DIRECTOR' && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-200 border border-purple-200 dark:border-purple-700 shrink-0">
                          ผู้บริหาร
                        </span>
                      )}
                      {u.role === 'ADMIN' && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-200 border border-rose-200 dark:border-rose-700 shrink-0">
                          ผู้ดูแลระบบ
                        </span>
                      )}
                      {u.role === 'TEACHER' && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-700 shrink-0">
                          ครู/บุคลากร
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-200">
                      {u.position} • {u.department}
                      {u.homeroomClass ? ` (${u.homeroomClass})` : ''}
                    </div>
                    <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                      <span className="text-slate-500 dark:text-slate-400">ตารางฐานข้อมูล:</span>
                      <span className="px-2 py-0.5 rounded font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600">
                        {u.sourceTable}
                      </span>
                    </div>
                  </div>
                ))}
                {filteredUsers.length === 0 && (
                  <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-300 rounded-2xl border border-slate-200 dark:border-slate-700">
                    ไม่พบรายชื่อผู้ใช้ที่ตรงกับคำค้นหา
                  </div>
                )}
              </div>

              {/* Tablet & Desktop Table (md+) */}
              <div className="hidden md:block rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-white dark:bg-slate-900/90">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-800/95 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-200 uppercase text-[11px]">
                        <th className="p-3.5 font-bold">ชื่อผู้ใช้ (Username)</th>
                        <th className="p-3.5 font-bold">ชื่อ-สกุล</th>
                        <th className="p-3.5 font-bold">ตำแหน่ง / ฝ่ายงาน</th>
                        <th className="p-3.5 font-bold">ตารางอ้างอิง</th>
                        <th className="p-3.5 font-bold">บทบาท</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/80">
                      {filteredUsers.map((u) => (
                        <tr
                          key={`${u.sourceTable}-${u.id}`}
                          className="hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
                        >
                          <td className="p-3.5 font-mono font-bold text-sky-600 dark:text-sky-300">
                            {u.username}
                          </td>
                          <td className="p-3.5 font-bold text-slate-900 dark:text-white">
                            {u.name}
                          </td>
                          <td className="p-3.5 text-slate-600 dark:text-slate-200">
                            <div>{u.position}</div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-300">
                              {u.department}
                              {u.homeroomClass ? ` • ประจำชั้น ${u.homeroomClass}` : ''}
                            </div>
                          </td>
                          <td className="p-3.5">
                            <span className="px-2 py-0.5 rounded-md font-mono text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                              {u.sourceTable}
                            </span>
                          </td>
                          <td className="p-3.5">
                            {u.role === 'DIRECTOR' && (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                                ผู้บริหาร (Director)
                              </span>
                            )}
                            {u.role === 'ADMIN' && (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                                ผู้ดูแลระบบ (Admin)
                              </span>
                            )}
                            {u.role === 'TEACHER' && (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                                ครู / บุคลากร
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                      {filteredUsers.length === 0 && (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-slate-400">
                            <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
                            ไม่พบรายชื่อผู้ใช้ที่ตรงกับคำค้นหา
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
