import React, { useState, useEffect } from 'react';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  Building2,
  ArrowRight,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Sun,
  Moon,
  Users,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { ObecLogo } from './ObecLogo';
import { UserProfile, UserRole, SystemSettings, DirectoryUser } from '../types';
import { authService } from '../services/authService';

interface AuthPageProps {
  onLogin: (role: UserRole, userProfile: UserProfile) => void;
  systemSettings: SystemSettings;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onBackToLanding?: () => void;
  onSwitchToRegister?: () => void;
  directors?: DirectoryUser[];
  teachers?: DirectoryUser[];
}

export const AuthPage: React.FC<AuthPageProps> = ({
  onLogin,
  systemSettings,
  theme,
  onToggleTheme,
  onBackToLanding,
  onSwitchToRegister,
  directors = [],
  teachers = [],
}) => {
  const [username, setUsername] = useState(() => authService.getRememberedUsername());
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successInfo, setSuccessInfo] = useState<string | null>(null);
  const [showDirectoryHelper, setShowDirectoryHelper] = useState(false);

  useEffect(() => {
    const saved = authService.getRememberedUsername();
    if (saved) setUsername(saved);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setErrorMsg('กรุณากรอกชื่อผู้ใช้ (ครู/บุคลากร จาก teacher-nikhom หรือ ผู้บริหาร จาก director)');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setSuccessInfo(null);

    try {
      // Connect to real Supabase database:
      // - Director from 'director' table
      // - Teacher / Admin from 'teacher-nikhom' table
      const res = await authService.authenticateUser(username, password);

      if (res.success) {
        if (rememberMe) {
          authService.saveRememberedUsername(res.user.username || username.trim());
        } else {
          authService.saveRememberedUsername(null);
        }
        setSuccessInfo(`เข้าสู่ระบบสำเร็จ: ${res.user.name} (${res.user.roleTitle})`);
        setTimeout(() => {
          onLogin(res.role, res.user);
        }, 500);
      } else {
        setErrorMsg(res.message || 'ไม่พบบัญชีผู้ใช้งานในระบบ กรุณาลองใหม่อีกครั้ง');
      }
    } catch (err: any) {
      console.error('Authentication error:', err);
      setErrorMsg(err.message || 'เกิดข้อผิดพลาดในการเชื่อมต่อฐานข้อมูล');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh w-full flex flex-col items-center justify-center px-3.5 sm:px-4 py-8 sm:py-12 relative bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-x-hidden selection:bg-blue-600 selection:text-white transition-colors duration-300">
      {/* Top-Right Theme Toggle */}
      <button
        type="button"
        onClick={onToggleTheme}
        className="fixed top-4 right-4 z-30 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-amber-300 hover:border-purple-400 dark:hover:border-purple-500 shadow-lg backdrop-blur-md transition cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
        title={theme === 'dark' ? 'เปลี่ยนเป็นโหมดสว่าง' : 'เปลี่ยนเป็นโหมดมืด'}
      >
        {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-purple-600" />}
        <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
      </button>

      {/* Background Ambient Glows (matching Classroom Management System) */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/15 dark:bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-600/15 dark:bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Branding Section */}
      <div className="text-center space-y-2.5 mb-6 relative z-10 max-w-xl px-2">
        {/* Squircle OBEC Emblem Container */}
        <div className="w-16 h-16 rounded-2xl bg-white/90 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-500/30 backdrop-blur-md flex items-center justify-center shadow-2xl p-2 mx-auto">
          <ObecLogo size={46} src={systemSettings.obecLogoUrl} />
        </div>

        {/* System Title */}
        <h1 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          {systemSettings.platformSubtitle}
        </h1>
        <p className="text-xs sm:text-sm text-purple-700 dark:text-purple-200/85 font-semibold">
          {systemSettings.platformTitle}
        </p>

        {/* School Name with Building Icon */}
        <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-purple-600 dark:text-purple-400">
          <Building2 className="w-4 h-4 text-purple-500 dark:text-purple-400 shrink-0" />
          <span>{systemSettings.schoolName}</span>
        </div>
      </div>

      {/* Login Card (matching Classroom Management System AuthPage) */}
      <div className="w-full max-w-md bg-white dark:bg-[#131e36] border border-slate-200 dark:border-slate-600/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-2xl relative overflow-hidden z-10 text-left space-y-5 transition-colors duration-300">
        {/* Top Glowing Gradient Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 via-amber-400 to-indigo-500 rounded-t-3xl absolute top-0 left-0" />

        {/* Form Header */}
        <div className="pt-2">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">เข้าสู่ระบบใช้งาน</h2>
          <p className="text-xs text-slate-500 dark:text-slate-300 mt-1">
            กรุณากรอกชื่อผู้ใช้จากตาราง <span className="font-mono font-bold text-purple-600 dark:text-purple-300">teacher-nikhom</span> หรือ{' '}
            <span className="font-mono font-bold text-purple-600 dark:text-purple-300">director</span> (ผู้บริหาร) พร้อมรหัสผ่านเพื่อเข้าสู่ระบบ
          </p>
        </div>

        {/* Feedback Alerts */}
        {errorMsg && (
          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs font-medium flex items-center gap-2.5 animate-in fade-in">
            <AlertCircle className="w-4 h-4 text-rose-500 dark:text-rose-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successInfo && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-medium flex items-center gap-2.5 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" />
            <span>{successInfo}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
              <span>ชื่อผู้ใช้ (ครู/บุคลากร หรือ ผู้บริหาร)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <User className="w-4 h-4 text-slate-400" />
              </div>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setErrorMsg('');
                }}
                placeholder="เช่น director01, suwat162526, teacher61..."
                required
                disabled={loading}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#e8f0fe] text-slate-900 font-semibold text-base sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-inner disabled:opacity-70"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              <span>รหัสผ่าน</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <Lock className="w-4 h-4 text-slate-400" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="ป้อนรหัสผ่าน..."
                required
                disabled={loading}
                className="w-full pl-10 pr-12 py-3 rounded-xl bg-[#e8f0fe] text-slate-900 font-semibold text-base sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-inner disabled:opacity-70"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 px-3.5 flex items-center text-slate-500 hover:text-slate-800 transition cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember Me Checkbox */}
          <div className="pt-1 flex items-center justify-between gap-2">
            <label
              onClick={() => setRememberMe(!rememberMe)}
              className="inline-flex items-center gap-2 cursor-pointer select-none text-xs text-slate-600 dark:text-slate-300 font-medium"
            >
              <div
                className={`w-4 h-4 rounded-full border flex items-center justify-center transition ${
                  rememberMe
                    ? 'border-blue-500 bg-blue-600/20 dark:bg-blue-600/30'
                    : 'border-slate-400 dark:border-slate-600 bg-transparent'
                }`}
              >
                {rememberMe && <div className="w-2 h-2 rounded-full bg-blue-500 dark:bg-blue-400" />}
              </div>
              <span>จดจำชื่อผู้ใช้ของฉัน</span>
            </label>

            {onSwitchToRegister && (
              <button
                type="button"
                onClick={onSwitchToRegister}
                className="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline cursor-pointer"
              >
                สมัครสมาชิกใหม่
              </button>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 sm:py-2.5 min-h-[44px] rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white font-extrabold text-sm shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50 transition duration-200 transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>กำลังตรวจสอบข้อมูลกับฐานข้อมูล...</span>
              </>
            ) : (
              <>
                <span>เข้าสู่ระบบ (Sign In)</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Collapsible Directory Quick-Select (director & teacher-nikhom) */}
        {(directors.length > 0 || teachers.length > 0) && (
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowDirectoryHelper(!showDirectoryHelper)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:border-purple-400 dark:hover:border-purple-500/60 transition cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-purple-500 dark:text-purple-400" />
                <span>เลือกชื่อผู้ใช้จากตาราง director ({directors.length}) & teacher-nikhom ({teachers.length})</span>
              </span>
              {showDirectoryHelper ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            {showDirectoryHelper && (
              <div className="mt-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 max-h-48 overflow-y-auto space-y-2 text-[11px]">
                {directors.length > 0 && (
                  <div>
                    <div className="font-bold text-purple-600 dark:text-purple-400 px-1 mb-1">
                      ผู้บริหาร (ตาราง director)
                    </div>
                    <div className="space-y-1">
                      {directors.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => {
                            setUsername(d.username);
                            if (!password) setPassword('123456');
                            setShowDirectoryHelper(false);
                            setErrorMsg('');
                          }}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-purple-100/70 dark:hover:bg-purple-950/60 flex items-center justify-between gap-2 transition cursor-pointer"
                        >
                          <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                            {d.name}
                          </span>
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 shrink-0">
                            {d.username}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {teachers.length > 0 && (
                  <div>
                    <div className="font-bold text-amber-600 dark:text-amber-400 px-1 mb-1">
                      ครูและบุคลากร (ตาราง teacher-nikhom)
                    </div>
                    <div className="space-y-1">
                      {teachers.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setUsername(t.username);
                            if (!password) setPassword('123456');
                            setShowDirectoryHelper(false);
                            setErrorMsg('');
                          }}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-amber-100/60 dark:hover:bg-slate-800/80 flex items-center justify-between gap-2 transition cursor-pointer"
                        >
                          <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                            {t.name}
                          </span>
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 shrink-0">
                            {t.username}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* School Security Footer */}
        <div className="pt-2 text-[11px] text-slate-500 dark:text-slate-300 flex items-center justify-center gap-1.5 border-t border-slate-200 dark:border-slate-700 text-center">
          <ShieldCheck className="w-3.5 h-3.5 text-purple-500 dark:text-purple-400 shrink-0" />
          <span>{systemSettings.schoolName} • {systemSettings.district}</span>
        </div>
      </div>

      {/* Return to Landing Page */}
      {onBackToLanding && (
        <button
          type="button"
          onClick={onBackToLanding}
          className="mt-6 text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 transition duration-150 cursor-pointer flex items-center gap-1.5 relative z-10"
        >
          <span>← กลับสู่หน้าหลักและข้อมูลระบบ (Landing Page)</span>
        </button>
      )}
    </div>
  );
};
