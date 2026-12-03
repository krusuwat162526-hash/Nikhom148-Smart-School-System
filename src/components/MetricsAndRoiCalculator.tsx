import React, { useState, useMemo } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Users, 
  FileSpreadsheet, 
  DollarSign, 
  Sparkles, 
  CheckCircle2, 
  Calculator,
  Leaf,
  SmilePlus
} from 'lucide-react';

export const MetricsAndRoiCalculator: React.FC = () => {
  // Calculator States
  const [teachersCount, setTeachersCount] = useState<number>(24);
  const [monthlyDocs, setMonthlyDocs] = useState<number>(380);
  const [tierLevel, setTierLevel] = useState<'core' | 'standard' | 'full'>('full');

  // Performance Comparison Metrics
  const metrics = [
    {
      title: 'ลดภาระงานเอกสารซ้ำซ้อน',
      value: '85%',
      subtext: 'จาก 12 ชม./สัปดาห์ เหลือเพียง 1.8 ชม./สัปดาห์',
      progress: 85,
      color: 'from-sky-400 to-cyan-500'
    },
    {
      title: 'ความเร็วในการเกษียณหนังสือ',
      value: '10x',
      subtext: 'จากเดิม 3-5 วัน เหลือเฉลี่ย 15 นาที',
      progress: 92,
      color: 'from-indigo-400 to-sky-500'
    },
    {
      title: 'ความแม่นยำ AI SDQ & Allergy',
      value: '99.8%',
      subtext: 'ความถูกต้องตามเกณฑ์ สพฐ. และกรมอนามัย',
      progress: 99,
      color: 'from-emerald-400 to-teal-500'
    },
    {
      title: 'ความพร้อมรับการตรวจ สมศ.',
      value: '100%',
      subtext: 'รวบรวมหลักฐานและเล่ม SAR อัตโนมัติ',
      progress: 100,
      color: 'from-amber-400 to-amber-500'
    }
  ];

  // Dynamic Calculation Logic
  const calculationResults = useMemo(() => {
    // Multipliers based on tier
    const tierMultiplier = tierLevel === 'core' ? 0.6 : tierLevel === 'standard' ? 0.85 : 1.0;
    
    // Average hours spent per doc manually = 0.5 hr (30 mins)
    // Saved ratio with system = 75%
    const totalDocsYear = monthlyDocs * 12;
    const hoursSavedPerYear = Math.round(totalDocsYear * 0.42 * tierMultiplier + teachersCount * 45 * tierMultiplier);
    
    // Average hourly cost of staff time = ~180 THB/hr
    const costSavedTHB = Math.round(hoursSavedPerYear * 180);
    
    // Paper saved (average 4 sheets per doc)
    const paperSavedSheets = Math.round(totalDocsYear * 3.8 * tierMultiplier);
    
    // Quality time back to teaching per teacher (hours/week)
    const teachingHoursBack = ((hoursSavedPerYear / teachersCount) / 40).toFixed(1);

    return {
      hoursSavedPerYear,
      costSavedTHB,
      paperSavedSheets,
      teachingHoursBack
    };
  }, [teachersCount, monthlyDocs, tierLevel]);

  return (
    <section className="py-16 sm:py-20 relative">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-300 dark:border-sky-400/30 text-sky-700 dark:text-sky-400 text-xs font-semibold mb-3">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>PERFORMANCE METRICS & ROI CALCULATOR</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            สถิติประสิทธิภาพ & คำนวณผลลัพธ์คืนเวลาแก่สถานศึกษา
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-sarabun mt-3">
            พิสูจน์ด้วยข้อมูลเชิงประจักษ์: ลดภาระงานธุรการ คืนครูสู่ห้องเรียน และเพิ่มความโปร่งใสในทุกขั้นตอน
          </p>
        </div>

        {/* 1. Performance Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {metrics.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel-dark rounded-2xl p-5 border border-sky-500/20 glass-card-hover relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{item.title}</span>
                <TrendingUp className="w-4 h-4 text-sky-500 dark:text-sky-400" />
              </div>

              <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
                {item.value}
              </div>

              {/* Progress visual bar */}
              <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-2.5">
                <div 
                  className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000`} 
                  style={{ width: `${item.progress}%` }}
                />
              </div>

              <p className="text-[0.72rem] text-slate-500 dark:text-slate-400 font-sarabun leading-tight">
                {item.subtext}
              </p>
            </div>
          ))}
        </div>

        {/* 2. Interactive ROI / Time-Saved Calculator */}
        <div className="glass-panel-glow rounded-3xl p-6 sm:p-10 border border-sky-400/30 shadow-2xl">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider mb-1">
                <Calculator className="w-4 h-4" />
                <span>INTERACTIVE ROI SIMULATOR</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                คำนวณเวลาและงบประมาณที่ประหยัดได้สำหรับโรงเรียนของคุณ
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              ⚡ Real-time Dynamic Calculator
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-center">
            
            {/* Left Inputs Controls */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Slider 1: Staff count */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <label className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                    <Users className="w-4 h-4 text-sky-500 dark:text-sky-400" />
                    <span>จำนวนครูและบุคลากรในโรงเรียน:</span>
                  </label>
                  <span className="font-mono font-black text-sky-700 dark:text-sky-300 text-base bg-sky-100 dark:bg-sky-950/80 px-3 py-0.5 rounded-lg border border-sky-200 dark:border-sky-800">
                    {teachersCount} คน
                  </span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="120"
                  value={teachersCount}
                  onChange={(e) => setTeachersCount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
                />
                <div className="flex justify-between text-[0.68rem] text-slate-500 font-mono">
                  <span>3 คน (ร.ร. ขนาดเล็ก)</span>
                  <span>50 คน</span>
                  <span>120 คน (ร.ร. ขนาดใหญ่)</span>
                </div>
              </div>

              {/* Slider 2: Monthly Docs Volume */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <label className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-sky-500 dark:text-sky-400" />
                    <span>ปริมาณเอกสาร / ภาระงานประเมินต่อเดือน:</span>
                  </label>
                  <span className="font-mono font-black text-sky-700 dark:text-sky-300 text-base bg-sky-100 dark:bg-sky-950/80 px-3 py-0.5 rounded-lg border border-sky-200 dark:border-sky-800">
                    {monthlyDocs} รายการ
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1500"
                  step="10"
                  value={monthlyDocs}
                  onChange={(e) => setMonthlyDocs(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
                />
                <div className="flex justify-between text-[0.68rem] text-slate-500 font-mono">
                  <span>50 ฉบับ</span>
                  <span>750 ฉบับ</span>
                  <span>1,500 ฉบับ/เดือน</span>
                </div>
              </div>

              {/* Tier Selection */}
              <div className="space-y-2">
                <label className="block font-bold text-slate-800 dark:text-slate-200 text-xs uppercase tracking-wider">
                  ระดับการใช้งานระบบดิจิทัล:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setTierLevel('core')}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      tierLevel === 'core'
                        ? 'bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-500/25'
                        : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-sky-300 dark:hover:border-slate-700'
                    }`}
                  >
                    Core (4 ระบบ)
                  </button>
                  <button
                    onClick={() => setTierLevel('standard')}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      tierLevel === 'standard'
                        ? 'bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-500/25'
                        : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-sky-300 dark:hover:border-slate-700'
                    }`}
                  >
                    Standard (8 ระบบ)
                  </button>
                  <button
                    onClick={() => setTierLevel('full')}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      tierLevel === 'full'
                        ? 'bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-500/25'
                        : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-sky-300 dark:hover:border-slate-700'
                    }`}
                  >
                    Full Hub (12 ระบบ)
                  </button>
                </div>
              </div>

            </div>

            {/* Right Output Statistics Display */}
            <div className="lg:col-span-6 bg-slate-50/95 dark:bg-slate-900/95 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 space-y-5">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
                <span className="text-xs font-mono text-slate-600 dark:text-slate-200 font-semibold">ผลการประเมินประโยชน์ที่ได้รับต่อปี</span>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  High Impact
                </span>
              </div>

              {/* Big Result Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                
                <div className="p-4 rounded-xl bg-white dark:bg-slate-800/95 border border-slate-200 dark:border-slate-600 space-y-1 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-200">
                    <Clock className="w-4 h-4 text-sky-500 dark:text-sky-400" />
                    <span>เวลาที่ประหยัดได้/ปี</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono">
                    {calculationResults.hoursSavedPerYear.toLocaleString()} <span className="text-xs text-sky-600 dark:text-sky-300 font-sans">ชม.</span>
                  </div>
                  <p className="text-[0.68rem] text-emerald-600 dark:text-emerald-300">ลดเวลาเอกสารได้จริง</p>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-800/95 border border-slate-200 dark:border-slate-600 space-y-1 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-200">
                    <DollarSign className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                    <span>มูลค่าเวลาและงบประมาณ</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-300 font-mono">
                    ฿{calculationResults.costSavedTHB.toLocaleString()}
                  </div>
                  <p className="text-[0.68rem] text-slate-500 dark:text-slate-300">คำนวณจากฐานเงินเดือนเฉลี่ย</p>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-800/95 border border-slate-200 dark:border-slate-600 space-y-1 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-200">
                    <Leaf className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                    <span>ลดการใช้กระดาษ</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-300 font-mono">
                    {calculationResults.paperSavedSheets.toLocaleString()} <span className="text-xs text-slate-500 dark:text-slate-300 font-sans">แผ่น</span>
                  </div>
                  <p className="text-[0.68rem] text-slate-500 dark:text-slate-300">Paperless Green School</p>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-800/95 border border-slate-200 dark:border-slate-600 space-y-1 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-200">
                    <SmilePlus className="w-4 h-4 text-rose-500 dark:text-rose-400" />
                    <span>คืนเวลาสอนต่อครู 1 ท่าน</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-rose-600 dark:text-rose-300 font-mono">
                    +{calculationResults.teachingHoursBack} <span className="text-xs text-slate-500 dark:text-slate-300 font-sans">ชม./สัปดาห์</span>
                  </div>
                  <p className="text-[0.68rem] text-emerald-600 dark:text-emerald-300">เพิ่มสมาธิในการพัฒนานักเรียน</p>
                </div>

              </div>

              <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>พร้อมยกระดับโรงเรียนของคุณทันที:</span>
                <span className="font-bold text-sky-700 dark:text-sky-300">Nikhom148 Smart School System</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
