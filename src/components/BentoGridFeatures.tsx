import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Bot, 
  QrCode, 
  Database, 
  FileText, 
  Smartphone, 
  Lock, 
  Layers, 
  CheckCircle2,
  RefreshCw,
  Cpu,
  ArrowUpRight
} from 'lucide-react';

export const BentoGridFeatures: React.FC = () => {
  const [ocrActive, setOcrActive] = useState(false);

  return (
    <section className="py-16 sm:py-20 relative">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-300 dark:border-sky-400/30 text-sky-700 dark:text-sky-400 text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>BENTO GRID SYSTEM ARCHITECTURE</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            สถาปัตยกรรมระบบและฟีเจอร์ระดับพรีเมียม
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-sarabun mt-3">
            ผสมผสาน AI อัจฉริยะ ความปลอดภัยระดับ Cloud Enterprise และมาตรฐานระเบียบราชการไทยอย่างไร้รอยต่อ
          </p>
        </div>

        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          
          {/* Bento Card 1: AI Document & OCR Engine (Col 8) */}
          <div className="md:col-span-8 glass-panel-glow rounded-3xl p-6 sm:p-8 border border-sky-400/30 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
              <Bot className="w-48 h-48 text-sky-400" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-2 rounded-xl bg-sky-100 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 border border-sky-200 dark:border-sky-400/30">
                  <Bot className="w-5 h-5" />
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                  AI OCR & Smart Parser
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
                ระบบอ่านและสรุปสาระสำคัญหนังสือราชการอัตโนมัติ
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sarabun max-w-xl leading-relaxed">
                สแกนเอกสาร PDF บันทึกข้อความ หรือหนังสือเวียน สกัดข้อมูลเลขที่หนังสือ วันที่ เรื่อง ชั้นความเร็ว 
                และแนะนำกลุ่มงานที่รับผิดชอบได้แม่นยำ 99.4% ลดเวลาพิมพ์ซ้ำซ้อน
              </p>
            </div>

            {/* Interactive OCR Demo Box */}
            <div className="mt-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 text-xs font-mono space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
                  Live OCR Stream Extraction
                </span>
                <button
                  onClick={() => setOcrActive(!ocrActive)}
                  className="px-3 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[0.7rem] font-bold transition-colors cursor-pointer"
                >
                  {ocrActive ? 'สแกนอีกครั้ง' : 'ทดลองสแกนจำลอง'}
                </button>
              </div>

              <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2 text-[0.72rem]">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 text-slate-500 dark:text-slate-300">
                  <span>เลขที่หนังสือ:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono">ศธ 04152.01/ว2048</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 text-slate-500 dark:text-slate-300">
                  <span className="shrink-0">เรื่อง:</span>
                  <span className="text-sky-700 dark:text-sky-300 font-semibold sm:text-right">แจ้งจัดสรรงบประมาณดำเนินงานโรงเรียนคุณภาพประจำตำบล</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 text-slate-500 dark:text-slate-300">
                  <span>ระดับความเร่งด่วน:</span>
                  <span className="text-rose-600 dark:text-rose-400 font-bold">ด่วนที่สุด (ภายใน 24 ชม.)</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 text-slate-500 dark:text-slate-300">
                  <span>AI แนะนำผู้รับผิดชอบ:</span>
                  <span className="text-amber-600 dark:text-amber-300 font-semibold">กลุ่มบริหารงานงบประมาณ & แผนงาน</span>
                </div>
              </div>
            </div>

          </div>

          {/* Bento Card 2: Row Level Security Multi-Tenant (Col 4) */}
          <div className="md:col-span-4 glass-panel-dark rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800/90 flex flex-col justify-between glass-card-hover">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-400/30">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  Security RLS
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                แยกสิทธิ์รายโรงเรียน ปลอดภัย 100%
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-sarabun leading-relaxed">
                ใช้เทคโนโลยี Multi-Tenant PostgreSQL RLS แยกสิทธิ์รายสถานศึกษา ข้อมูลนักเรียน ข้อมูลสุขภาพ และเงินงบประมาณได้รับการปกป้องตาม พ.ร.บ. PDPA
              </p>
            </div>

            <div className="mt-6 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-600 text-[0.72rem] font-mono text-emerald-700 dark:text-emerald-300 space-y-1">
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-200">
                <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Tenant Isolation Policy: ACTIVE</span>
              </div>
              <p className="text-slate-500 dark:text-slate-300 text-[0.68rem]">
                auth.uid() == user.school_id verified
              </p>
            </div>
          </div>

          {/* Bento Card 3: Real-time Cloud Synchronization (Col 4) */}
          <div className="md:col-span-4 glass-panel-dark rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-700 flex flex-col justify-between glass-card-hover">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-2 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-300 border border-amber-200 dark:border-amber-400/40">
                  <Zap className="w-5 h-5" />
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-900/70 text-amber-700 dark:text-amber-200 border border-amber-200 dark:border-amber-600">
                  Sub-15ms Latency
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                ซิงค์ข้อมูลเรียลไทม์ไม่ต้องรีเฟรช
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-200 font-sarabun leading-relaxed">
                ขับเคลื่อนด้วย Supabase WebSockets & Edge Functions ทุกการลงนาม เกษียณหนังสือ และบันทึกคะแนนสะท้อนผลทันทีทุกหน้าจอ
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-600 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
                <span className="font-mono text-slate-700 dark:text-slate-100 text-[0.75rem]">WebSocket Connected</span>
              </div>
              <span className="font-mono text-emerald-600 dark:text-emerald-300 text-xs font-bold">11.4 ms</span>
            </div>
          </div>

          {/* Bento Card 4: Automated PA 1/ส & CIPP SAR Generator (Col 4) */}
          <div className="md:col-span-4 glass-panel-dark rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-700 flex flex-col justify-between glass-card-hover">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-400/40">
                  <FileText className="w-5 h-5" />
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-900/70 text-indigo-700 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-600">
                  1-Click Export
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                จัดทำเล่ม SAR & ว.PA ในคลิกเดียว
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-200 font-sarabun leading-relaxed">
                คำนวณสถิติ Mean, S.D., CIPP Model และรวบรวมหลักฐานเชิงประจักษ์ 15 ตัวชี้วัด ก.ค.ศ. ออกเป็นเล่มรายงานสมบูรณ์แบบ
              </p>
            </div>

            <div className="mt-6 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-600 text-xs flex items-center justify-between">
              <span className="text-slate-700 dark:text-slate-100 font-sans">พร้อมส่งตรวจ สมศ. & ก.ค.ศ.</span>
              <span className="text-indigo-600 dark:text-indigo-300 font-bold">PDF / Excel / Web</span>
            </div>
          </div>

          {/* Bento Card 5: Mobile & QR Ready (Col 4) */}
          <div className="md:col-span-4 glass-panel-dark rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-700 flex flex-col justify-between glass-card-hover">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-2 rounded-xl bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-400/40">
                  <QrCode className="w-5 h-5" />
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 dark:bg-rose-900/70 text-rose-700 dark:text-rose-200 border border-rose-200 dark:border-rose-600">
                  Smart QR & Mobile
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                สแกนตรวจนับพัสดุ & ยืม-คืนมือถือ
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-200 font-sarabun leading-relaxed">
                สร้างสติกเกอร์ QR Code ติดครุภัณฑ์ สแกนตรวจนับประจำปี เช็คชื่อเข้าเรียน และปักหมุด GPS เยี่ยมบ้านผ่านสมาร์ตโฟนได้ทุกที่
              </p>
            </div>

            <div className="mt-6 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-600 text-xs flex items-center justify-between">
              <span className="text-slate-700 dark:text-slate-100 font-sans">รองรับ iOS / Android / Tablet</span>
              <span className="text-rose-600 dark:text-rose-300 font-bold">PWA Ready</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
