import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Bot, 
  FileText, 
  BarChart3, 
  HeartHandshake, 
  CheckCircle2, 
  Lock, 
  Layers, 
  Flame, 
  UserCheck, 
  Activity,
  Cpu
} from 'lucide-react';

interface HeroLandingProps {
  onExploreSystems: () => void;
  onOpenAuth: (role?: string) => void;
  onOpenRegister: () => void;
}

export const HeroLanding: React.FC<HeroLandingProps> = ({
  onExploreSystems,
  onOpenAuth,
  onOpenRegister
}) => {
  const [activeTab, setActiveTab] = useState<'saraban' | 'issqa' | 'pa' | 'health'>('saraban');
  const [simActionState, setSimActionState] = useState<string | null>(null);

  const handleSimTrigger = (type: string) => {
    setSimActionState(`กำลังประมวลผลคำสั่ง ${type} ด้วย AI Engine...`);
    setTimeout(() => {
      if (type === 'saraban') {
        setSimActionState('✅ ออกเลขหนังสืออัตโนมัติสำเร็จ: "ศธ 04152.01/ว2048" พร้อมประทับตรารับ-ส่งอิเล็กทรอนิกส์');
      } else if (type === 'issqa') {
        setSimActionState('📊 คำนวณค่าสัมประสิทธิ์ CIPP 4 ด้าน: Mean = 4.88 (S.D. 0.32) ผ่านเกณฑ์ สมศ. ระดับยอดเยี่ยม 100%');
      } else if (type === 'pa') {
        setSimActionState('🎓 วิเคราะห์หลักฐาน ว.PA 15 ตัวชี้วัด: ครบถ้วนตามเกณฑ์ ก.ค.ศ. พร้อมออกรายงานผลสัมฤทธิ์');
      } else {
        setSimActionState('🩺 SDQ Screening 25 ข้อ: ประมวลผลเสร็จสิ้น 120 คน แยกกลุ่มปกติ/เสี่ยง/มีปัญหา พร้อมพิกัด GPS เยี่ยมบ้าน');
      }
    }, 450);
  };

  return (
    <section className="relative pt-2 pb-16 lg:pb-24 overflow-hidden">
      {/* Background ambient glowing orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-sky-500/15 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[300px] bg-indigo-600/15 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Hero Header Content */}
      <div className="text-center max-w-4xl mx-auto px-4">
        {/* Top Badges */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100/90 dark:bg-sky-950/80 border border-sky-300 dark:border-sky-400/40 text-sky-700 dark:text-sky-300 text-xs sm:text-sm font-semibold mb-6 shadow-lg shadow-sky-500/15 backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-sky-500 dark:text-sky-400 animate-spin" style={{ animationDuration: '8s' }} />
          <span>Nikhom148 Smart School System</span>
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400 animate-ping" />
          <span className="hidden sm:inline text-slate-600 dark:text-slate-400 font-normal">| รร.นิคมสร้างตนเองโคกโพธิ์ มิตรภาพที่ 148</span>
        </div>

        {/* High Conversion Main Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15] sm:leading-[1.18] mb-6">
          ระบบบริหารจัดการการศึกษาอัจฉริยะ
          <br className="hidden sm:inline" />
          <span className="text-gradient-cyan"> Nikhom148 Smart School System</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-200 font-sarabun max-w-3xl mx-auto leading-relaxed mb-8">
          ศูนย์รวม <strong className="text-sky-600 dark:text-sky-300 font-semibold">12 แพลตฟอร์มดิจิทัลอัจฉริยะ</strong> สำหรับผู้บริหาร ครู และบุคลากรทางการศึกษา 
          ขับเคลื่อนงานสารบรรณ ว.PA ประกันคุณภาพ CIPP และระบบดูแลช่วยเหลือนักเรียน 
          ตามมาตรฐาน สพฐ. สมศ. ก.ค.ศ. พร้อมระบบความปลอดภัยระดับสถาบัน
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button
            onClick={onOpenRegister}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl glow-cyan-btn text-white font-bold text-base flex items-center justify-center gap-3 shadow-xl transition-all group cursor-pointer"
          >
            <span>สมัครสมาชิกเพื่อใช้งานระบบ</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => onOpenAuth()}
            className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-base border border-purple-500 shadow-lg shadow-purple-600/25 flex items-center justify-center gap-2.5 transition-all backdrop-blur-md cursor-pointer"
          >
            <Lock className="w-4 h-4 text-purple-100" />
            <span>เข้าสู่ระบบ (teacher-nikhom / director)</span>
          </button>

          <button
            onClick={onExploreSystems}
            className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white/80 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 text-sky-700 dark:text-sky-300 font-semibold text-sm border border-sky-300 dark:border-sky-500/20 hover:border-sky-400/60 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            <span>สำรวจ 12 ระบบงาน</span>
          </button>
        </div>

        {/* Trust Badges Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-600 dark:text-slate-200 font-medium">
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
            <span>มาตรฐาน สพฐ. & สมศ. 100%</span>
          </div>
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-600">
            <Zap className="w-4 h-4 text-amber-500 dark:text-amber-400" />
            <span>Latency &lt; 15ms ผ่าน Supabase</span>
          </div>
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-600">
            <UserCheck className="w-4 h-4 text-sky-500 dark:text-sky-400" />
            <span>สิทธิ์แยกรายโรงเรียน (Multi-Tenant RLS)</span>
          </div>
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-600">
            <Flame className="w-4 h-4 text-rose-500 dark:text-rose-400" />
            <span>ลดเวลาทำเอกสาร 85%</span>
          </div>
        </div>
      </div>

      {/* Simulated Interactive Tech Mockup / Glassmorphism Dashboard */}
      <div className="mt-14 max-w-6xl mx-auto px-2 sm:px-4">
        <div className="glass-panel-glow rounded-3xl p-3 sm:p-6 border border-sky-400/30 overflow-hidden shadow-2xl relative">
          
          {/* Top Bar of the Mockup */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-700/70">
            {/* Window Controls & Title */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400 ml-2">
                Nikhom148-OS v3.5 // Smart School Cloud
              </span>
              <span className="px-2 py-0.5 rounded text-[0.65rem] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80">
                LIVE PRODUCTION
              </span>
            </div>

            {/* Interactive Module Tabs Switcher */}
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-900/80 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800">
              <button
                onClick={() => { setActiveTab('saraban'); setSimActionState(null); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'saraban'
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>สารบรรณ AI</span>
              </button>

              <button
                onClick={() => { setActiveTab('issqa'); setSimActionState(null); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'issqa'
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>ISSQA & SAR CIPP</span>
              </button>

              <button
                onClick={() => { setActiveTab('pa'); setSimActionState(null); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'pa'
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                <Bot className="w-3.5 h-3.5" />
                <span>ว.PA Assistant</span>
              </button>

              <button
                onClick={() => { setActiveTab('health'); setSimActionState(null); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'health'
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>Student Care & SDQ</span>
              </button>
            </div>
          </div>

          {/* Interactive Mockup Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-stretch">
            
            {/* Left Side: Dynamic Interactive Screen */}
            <div className="lg:col-span-8 bg-slate-50/95 dark:bg-slate-900/95 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
              
              {/* Screen Top Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-700 text-xs">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-sky-500 dark:text-sky-400" />
                  <span className="font-mono text-slate-800 dark:text-slate-100 font-bold">
                    {activeTab === 'saraban' && 'e-Sarabun Auto-Routing & Digital Signing'}
                    {activeTab === 'issqa' && 'ISSQA School Strategic Planning & CIPP Engine'}
                    {activeTab === 'pa' && 'Digital Teacher PA Portfolio & Evidence Hub'}
                    {activeTab === 'health' && 'Student Care 5 Steps & Pre-Allergy Guard'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 text-[0.7rem] font-bold">SYNC: 11ms</span>
                </div>
              </div>

              {/* Module Content Preview */}
              <div className="my-5 space-y-4">
                {activeTab === 'saraban' && (
                  <div className="space-y-3 font-sans text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-3 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <span className="text-slate-500 dark:text-slate-400 text-[0.7rem]">หนังสือเข้าวันนี้</span>
                        <div className="text-lg font-black text-slate-900 dark:text-white mt-1">24 ฉบับ</div>
                        <span className="text-[0.65rem] text-emerald-600 dark:text-emerald-400 font-semibold">เกษียณแล้ว 22 ฉบับ</span>
                      </div>
                      <div className="p-3 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <span className="text-slate-500 dark:text-slate-400 text-[0.7rem]">รหัสทะเบียนเขต</span>
                        <div className="text-lg font-black text-sky-600 dark:text-sky-300 mt-1">ศธ 04152</div>
                        <span className="text-[0.65rem] text-slate-500 dark:text-slate-400">สพป.ปัตตานี เขต 2</span>
                      </div>
                      <div className="p-3 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <span className="text-slate-500 dark:text-slate-400 text-[0.7rem]">สถานะความปลอดภัย</span>
                        <div className="text-lg font-black text-emerald-600 dark:text-emerald-400 mt-1">E-Sign Valid</div>
                        <span className="text-[0.65rem] text-slate-500 dark:text-slate-400">Time Stamp SHA-256</span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-sm">
                      <div className="space-y-0.5 min-w-0">
                        <div className="text-slate-900 dark:text-slate-200 font-bold text-xs flex flex-wrap items-center gap-2">
                          <span>หนังสือเวียนเร่งด่วน: แนวทางการเบิกจ่ายเงินปัจจัยพื้นฐานนักเรียนยากจน (CCT)</span>
                          <span className="px-1.5 py-0.5 bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400 text-[0.65rem] rounded border border-rose-200 dark:border-rose-800">ด่วนที่สุด</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-[0.7rem]">ส่งถึง: ทุกโรงเรียนในสังกัด • ผู้รับผิดชอบ: ครูการเงินและธุรการ</p>
                      </div>
                      <span className="text-[0.7rem] font-mono text-sky-600 dark:text-sky-400 shrink-0 sm:ml-2">10:45 น.</span>
                    </div>
                  </div>
                )}

                {activeTab === 'issqa' && (
                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                      <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="text-[0.68rem] text-slate-500 dark:text-slate-400">Context (บริบท)</div>
                        <div className="text-base font-bold text-sky-600 dark:text-sky-300 mt-1">4.85 / 5.0</div>
                        <span className="text-[0.65rem] text-emerald-600 dark:text-emerald-400 font-semibold">ยอดเยี่ยม</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="text-[0.68rem] text-slate-500 dark:text-slate-400">Input (ปัจจัย)</div>
                        <div className="text-base font-bold text-sky-600 dark:text-sky-300 mt-1">4.78 / 5.0</div>
                        <span className="text-[0.65rem] text-emerald-600 dark:text-emerald-400 font-semibold">ยอดเยี่ยม</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="text-[0.68rem] text-slate-500 dark:text-slate-400">Process (กระบวนการ)</div>
                        <div className="text-base font-bold text-sky-600 dark:text-sky-300 mt-1">4.92 / 5.0</div>
                        <span className="text-[0.65rem] text-emerald-600 dark:text-emerald-400 font-semibold">ยอดเยี่ยม</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="text-[0.68rem] text-slate-500 dark:text-slate-400">Product (ผลผลิต)</div>
                        <div className="text-base font-bold text-sky-600 dark:text-sky-300 mt-1">4.89 / 5.0</div>
                        <span className="text-[0.65rem] text-emerald-600 dark:text-emerald-400 font-semibold">ยอดเยี่ยม</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs shadow-sm">
                      <span className="text-slate-700 dark:text-slate-300">ความพร้อมของเล่มรายงาน SAR ประจำปีการศึกษา 2568:</span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">100% พร้อมส่งตรวจ สมศ.</span>
                    </div>
                  </div>
                )}

                {activeTab === 'pa' && (
                  <div className="space-y-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-sm">
                      <div className="space-y-1">
                        <div className="font-bold text-slate-900 dark:text-slate-200">แบบข้อตกลงในการพัฒนางาน (PA 1/ส) - ครูกลุ่มสาระการเรียนรู้</div>
                        <p className="text-[0.7rem] text-slate-500 dark:text-slate-400">วิเคราะห์ตาม 3 ด้าน 15 ตัวชี้วัดของ ก.ค.ศ. + ประเด็นท้าทายเชิงประจักษ์</p>
                      </div>
                      <span className="px-2 py-1 rounded bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/80 text-[0.7rem] font-bold shrink-0">
                        ว 22/2564
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center text-[0.7rem]">
                      <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <span className="text-slate-500 dark:text-slate-400">ชั่วโมงสอนสะสม</span>
                        <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">840 ชม.</p>
                      </div>
                      <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <span className="text-slate-500 dark:text-slate-400">PLC แลกเปลี่ยน</span>
                        <p className="text-sm font-bold text-sky-600 dark:text-sky-300 mt-0.5">52 ชม.</p>
                      </div>
                      <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <span className="text-slate-500 dark:text-slate-400">คะแนนการประเมิน</span>
                        <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">94.8 / 100</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'health' && (
                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-3 gap-2.5 text-center">
                      <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="text-[0.68rem] text-slate-500 dark:text-slate-400">กลุ่มปกติ</div>
                        <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">88.5%</div>
                        <span className="text-[0.62rem] text-slate-500 dark:text-slate-400">185 คน</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="text-[0.68rem] text-slate-500 dark:text-slate-400">กลุ่มเสี่ยง</div>
                        <div className="text-lg font-bold text-amber-600 dark:text-amber-400 mt-0.5">9.2%</div>
                        <span className="text-[0.62rem] text-slate-500 dark:text-slate-400">19 คน (เข้าแผนดูแล)</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="text-[0.68rem] text-slate-500 dark:text-slate-400">กลุ่มมีปัญหา</div>
                        <div className="text-lg font-bold text-rose-600 dark:text-rose-400 mt-0.5">2.3%</div>
                        <span className="text-[0.62rem] text-slate-500 dark:text-slate-400">5 คน (ส่งต่อผู้เชี่ยวชาญ)</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-[0.72rem] shadow-sm">
                      <span className="text-slate-700 dark:text-slate-300">Allergy Guard & Smart Clinic:</span>
                      <span className="text-sky-600 dark:text-sky-300 font-mono font-semibold">PDPA Safe • 0 Medical Error</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Simulation Response Output Panel */}
              <div className="mt-2 pt-3 border-t border-slate-200 dark:border-slate-800/80">
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                  <div className="text-sky-700 dark:text-sky-200">
                    {simActionState ? (
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{simActionState}</span>
                    ) : (
                      <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
                        คลิกปุ่มเพื่อทดสอบระบบจำลองการทำงานจริง (Live Sandbox Trigger)...
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => handleSimTrigger(activeTab)}
                    className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs shadow-lg shadow-sky-500/25 flex items-center justify-center gap-1.5 flex-shrink-0 transition-all cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5 fill-current" />
                    <span>ทดสอบคำสั่ง AI</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Right Side: Key Platform Capabilities & Live Stats */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-4">
              
              <div className="p-5 rounded-2xl bg-slate-50/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Bot className="w-4 h-4 text-sky-500 dark:text-sky-400" />
                    <span>จุดเด่นของระบบ AI</span>
                  </h3>
                  <span className="text-[0.65rem] px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-900/80 text-sky-700 dark:text-sky-200 border border-sky-200 dark:border-sky-600 font-bold">
                    Pro Max Engine
                  </span>
                </div>

                <div className="space-y-3 text-xs text-slate-600 dark:text-slate-200">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span><strong className="text-slate-900 dark:text-white">Real-time Edge Synced:</strong> ฐานข้อมูลซิงค์ตรงทุกโรงเรียน ไม่ต้องลงโปรแกรม</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span><strong className="text-slate-900 dark:text-white">OBEC Rule Compliant:</strong> แม่นยำตามระเบียบสารบรรณและเกณฑ์ ก.ค.ศ. 100%</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span><strong className="text-slate-900 dark:text-white">1-Click Report Export:</strong> จัดทำรายงาน SAR และ ว.PA เสร็จใน 3 นาที</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span><strong className="text-slate-900 dark:text-white">Zero Data Leak:</strong> สิทธิ์แยกรายโรงเรียนด้วย PostgreSQL RLS</span>
                  </div>
                </div>
              </div>

              {/* Fast Role Login Quick Access Box */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-sky-50 to-purple-50 dark:from-slate-800/95 dark:to-sky-950/80 border border-sky-200 dark:border-sky-500/50 text-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-800 dark:text-white font-bold flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>เข้าใช้งานตามบทบาทของคุณ</span>
                  </span>
                  <span className="text-[0.65rem] text-purple-600 dark:text-sky-300 font-mono font-bold">director & teacher</span>
                </div>
                <p className="text-[0.72rem] text-slate-600 dark:text-slate-200 mb-3">
                  เข้าสู่ระบบด้วยบัญชีผู้บริหาร (director) หรือครู/บุคลากร (teacher-nikhom)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onOpenAuth('director')}
                    className="p-2.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-sky-50 dark:hover:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-600 hover:border-sky-400 text-left transition-colors shadow-sm cursor-pointer"
                  >
                    <div className="font-bold text-[0.75rem] text-amber-600 dark:text-amber-300">ผอ. / ผู้บริหาร</div>
                    <div className="text-[0.62rem] text-slate-500 dark:text-slate-300">ตาราง director</div>
                  </button>
                  <button
                    onClick={() => onOpenAuth('teacher')}
                    className="p-2.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-sky-50 dark:hover:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-600 hover:border-sky-400 text-left transition-colors shadow-sm cursor-pointer"
                  >
                    <div className="font-bold text-[0.75rem] text-sky-600 dark:text-sky-300">ครู / บุคลากร</div>
                    <div className="text-[0.62rem] text-slate-500 dark:text-slate-300">ตาราง teacher-nikhom</div>
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
