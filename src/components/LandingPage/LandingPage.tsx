import React from 'react';
import {
  ArrowRight,
  Layers,
  ShieldCheck,
  Users,
  Database,
  Sparkles,
  Play,
  Briefcase,
  GraduationCap,
  UserCog,
} from 'lucide-react';
import { LandingNavbar } from './LandingNavbar';
import { HolographicGrid } from '../HolographicGrid';
import { HeroLanding } from '../HeroLanding';
import { WorkflowTimeline } from '../WorkflowTimeline';
import { MetricsAndRoiCalculator } from '../MetricsAndRoiCalculator';
import { BentoGridFeatures } from '../BentoGridFeatures';
import { SocialProofAndFaq } from '../SocialProofAndFaq';
import { SupabaseDataFlow } from '../SupabaseDataFlow';
import { Footer } from '../Footer';
import {
  SystemCardData,
  SystemSettings,
  UserProfile,
  SYSTEM_CATEGORY_LABELS,
} from '../../types';

interface LandingPageProps {
  systems: SystemCardData[];
  systemSettings: SystemSettings;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  currentUser: UserProfile | null;
  directorsCount: number;
  teachersCount: number;
  onEnterPortal: () => void;
  onExploreSystems: () => void;
  onOpenAuth: (role?: string) => void;
  onOpenRegister: () => void;
  onOpenDemo: (system: SystemCardData) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  systems,
  systemSettings,
  theme,
  onToggleTheme,
  currentUser,
  directorsCount,
  teachersCount,
  onEnterPortal,
  onExploreSystems,
  onOpenAuth,
  onOpenRegister,
  onOpenDemo,
}) => {
  const handleScrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const highlights = [
    {
      icon: Layers,
      value: `${systems.length} ระบบงาน`,
      label: 'ศูนย์รวมดิจิทัลสถานศึกษา',
      desc: 'ครอบคลุมงานสารบรรณ วิชาการ งบประมาณ บุคคล พัสดุ และดูแลนักเรียนครบวงจร',
      accent: 'bg-sky-100 dark:bg-sky-900/70 text-sky-600 dark:text-sky-300 border-sky-200 dark:border-sky-600',
    },
    {
      icon: ShieldCheck,
      value: '2 ตารางหลัก',
      label: 'ยืนยันตัวตน Supabase',
      desc: `เชื่อมต่อบัญชีจริงจากตาราง director (${directorsCount} ท่าน) และ teacher-nikhom (${teachersCount} ท่าน)`,
      accent: 'bg-purple-100 dark:bg-purple-900/70 text-purple-600 dark:text-purple-300 border-purple-200 dark:border-purple-600',
    },
    {
      icon: Database,
      value: 'Real-time',
      label: 'ฐานข้อมูลคลาวด์ RLS',
      desc: 'ซิงค์ข้อมูลอัตโนมัติความเร็วสูง แยกสิทธิ์ปลอดภัยตามมาตรฐาน PDPA',
      accent: 'bg-emerald-100 dark:bg-emerald-900/70 text-emerald-600 dark:text-emerald-300 border-emerald-200 dark:border-emerald-600',
    },
    {
      icon: Users,
      value: 'CRUD & Settings',
      label: 'จัดการระบบยืดหยุ่น',
      desc: 'เพิ่ม ลบ แก้ไข ระบบงานทั้ง 12 ระบบ และตั้งค่าสถานศึกษาได้ด้วยตนเอง',
      accent: 'bg-amber-100 dark:bg-amber-900/70 text-amber-600 dark:text-amber-300 border-amber-200 dark:border-amber-600',
    },
  ];

  const roleCards = [
    {
      icon: Briefcase,
      title: 'ผู้บริหารสถานศึกษา (Director)',
      table: 'director',
      color: 'text-purple-600 dark:text-purple-300',
      badge: 'bg-purple-100 dark:bg-purple-900/70 text-purple-700 dark:text-purple-200 border-purple-200 dark:border-purple-600',
      desc: 'ลงนามอนุมัติหนังสือราชการ เกษียณหนังสือ ติดตามแผนกลยุทธ์ CIPP งบประมาณ และสรุปรายงาน SAR ภาพรวมสถานศึกษา',
    },
    {
      icon: GraduationCap,
      title: 'ครูและบุคลากรทางการศึกษา (Teacher)',
      table: 'teacher-nikhom',
      color: 'text-sky-600 dark:text-sky-300',
      badge: 'bg-sky-100 dark:bg-sky-900/70 text-sky-700 dark:text-sky-200 border-sky-200 dark:border-sky-600',
      desc: 'ใช้งานระบบห้องเรียน LMS จัดทำแฟ้ม ว.PA คัดกรองนักเรียน SDQ ยื่นใบลาออนไลน์ และบริหารงานกลุ่มสาระฯ',
    },
    {
      icon: UserCog,
      title: 'ผู้ดูแลระบบ (System Admin)',
      table: 'teacher-nikhom',
      color: 'text-rose-600 dark:text-rose-300',
      badge: 'bg-rose-100 dark:bg-rose-900/70 text-rose-700 dark:text-rose-200 border-rose-200 dark:border-rose-600',
      desc: 'เพิ่ม ลบ แก้ไข รายการระบบงานทั้ง 12 ระบบ ตั้งค่าข้อมูลโรงเรียน ตรวจสอบการเชื่อมต่อ Supabase และดูแลสิทธิ์ผู้ใช้',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col relative text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Background Holographic Grid (if enabled in settings) */}
      {systemSettings.enableHolographicGrid && <HolographicGrid theme={theme} />}

      {/* 1. Dedicated Sticky Landing Navbar */}
      <LandingNavbar
        systemSettings={systemSettings}
        theme={theme}
        onToggleTheme={onToggleTheme}
        currentUser={currentUser}
        onEnterPortal={onEnterPortal}
        onOpenAuth={() => onOpenAuth()}
        onScrollTo={handleScrollTo}
      />

      {/* Main Landing Content */}
      <main className="relative z-10 flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 lg:px-8 pt-6 pb-8">
        {/* 2. Hero Section & Interactive AI Mockup */}
        <HeroLanding
          onExploreSystems={onExploreSystems}
          onOpenAuth={onOpenAuth}
          onOpenRegister={onOpenRegister}
        />

        {/* 3. Key Highlights 4-Card Strip */}
        <section className="max-w-6xl mx-auto px-2 sm:px-4 -mt-4 mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="glass-panel-dark rounded-2xl p-5 border border-slate-200 dark:border-slate-700 glass-card-hover"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-black text-slate-900 dark:text-white">
                      {item.value}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {item.label}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-200 mt-1 leading-relaxed font-sarabun">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. 12 Digital Systems Showcase Preview */}
        <section id="systems-preview" className="py-12 sm:py-16 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-2 sm:px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 dark:bg-sky-900/70 border border-sky-300 dark:border-sky-600 text-sky-700 dark:text-sky-200 text-xs font-bold mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>DIGITAL SCHOOL ECOSYSTEM</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                  ศูนย์รวม {systems.length} ระบบบริหารจัดการสถานศึกษา
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-200 font-sarabun mt-2 max-w-2xl">
                  คลิกทดลองดูตัวอย่างระบบ (Live Demo) หรือเข้าสู่พอร์ทัลเพื่อจัดการและเปิดใช้งานทุกระบบของ {systemSettings.schoolName}
                </p>
              </div>

              <button
                type="button"
                onClick={onExploreSystems}
                className="px-5 py-3 rounded-2xl glow-cyan-btn text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg shrink-0 cursor-pointer"
              >
                <span>เปิดดูศูนย์รวมระบบทั้งหมด</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {systems.map((sys, idx) => (
                <div
                  key={sys.id}
                  onClick={() => onOpenDemo(sys)}
                  className="glass-card-light rounded-2xl p-5 glass-card-hover cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg bg-sky-100 dark:bg-sky-900/80 text-sky-700 dark:text-sky-200 border border-sky-200 dark:border-sky-600">
                        {String(idx + 1).padStart(2, '0')} • {SYSTEM_CATEGORY_LABELS[sys.category] || sys.category}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-300 font-semibold">
                        {sys.version}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <span className="truncate">{sys.name}</span>
                      {sys.isHot && (
                        <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-100 dark:bg-emerald-900/80 text-emerald-700 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-600 shrink-0">
                          HOT
                        </span>
                      )}
                    </h3>
                    <p className="text-xs font-semibold text-sky-700 dark:text-sky-300 mt-0.5 font-sarabun">
                      {sys.thName}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-200 mt-2 line-clamp-2 font-sarabun leading-relaxed">
                      {sys.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80 dark:border-slate-600/80 flex items-center justify-between text-xs">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      ผู้ใช้งาน <strong className="text-slate-900 dark:text-white">{sys.activeUsers}</strong> คน
                    </span>
                    <span className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-300 font-bold">
                      <Play className="w-3 h-3 fill-current" />
                      ดูตัวอย่าง
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Role-Based Access Overview (director & teacher-nikhom) */}
        <section id="roles" className="py-12 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-2 sm:px-4">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 dark:bg-purple-900/70 border border-purple-300 dark:border-purple-600 text-purple-700 dark:text-purple-200 text-xs font-bold mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>ROLE-BASED ACCESS CONTROL</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                รองรับการเข้าสู่ระบบตามบทบาทจริงจากฐานข้อมูลโรงเรียน
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-200 font-sarabun mt-2">
                เชื่อมต่อโดยตรงกับตาราง <span className="font-mono font-bold text-purple-600 dark:text-purple-300">director</span> และ{' '}
                <span className="font-mono font-bold text-sky-600 dark:text-sky-300">teacher-nikhom</span> บน Supabase
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {roleCards.map((rc) => {
                const Icon = rc.icon;
                return (
                  <div
                    key={rc.title}
                    className="glass-panel-dark rounded-3xl p-6 border border-slate-200 dark:border-slate-700 glass-card-hover flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className={`p-2.5 rounded-xl border ${rc.badge}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border ${rc.badge}`}>
                          table: {rc.table}
                        </span>
                      </div>
                      <h3 className={`text-base font-extrabold ${rc.color} mb-2`}>
                        {rc.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-200 font-sarabun leading-relaxed">
                        {rc.desc}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenAuth()}
                      className="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-purple-600 hover:text-white text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-600 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>เข้าสู่ระบบในบทบาทนี้</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Interactive Workflow Timeline */}
        <div id="workflow" className="scroll-mt-20">
          <WorkflowTimeline />
        </div>

        {/* 7. Metrics & ROI Calculator */}
        <div id="roi" className="scroll-mt-20">
          <MetricsAndRoiCalculator />
        </div>

        {/* 8. Bento Grid Features */}
        <div id="features" className="scroll-mt-20">
          <BentoGridFeatures />
        </div>

        {/* 9. Social Proof, Testimonials, FAQ & CTA */}
        <div id="faq" className="scroll-mt-20">
          <SocialProofAndFaq
            onOpenRegister={onOpenRegister}
            onOpenAuth={onOpenAuth}
          />
        </div>

        {/* 10. Realtime Supabase Data Flow */}
        <div className="mt-8">
          <SupabaseDataFlow />
        </div>

        {/* 11. Official Footer */}
        <Footer systemSettings={systemSettings} />
      </main>
    </div>
  );
};
