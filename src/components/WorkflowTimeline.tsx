import React, { useState } from 'react';
import { 
  Database, 
  Cpu, 
  BellRing, 
  FileCheck2, 
  ArrowRight, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  Lock, 
  Smartphone,
  Layers,
  ChevronRight
} from 'lucide-react';

export const WorkflowTimeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      id: 1,
      number: '01',
      title: 'เชื่อมต่อข้อมูล & สิทธิ์สถานศึกษา',
      subtitle: 'Single Sign-On & RLS Isolation',
      icon: Database,
      tag: 'Identity & Multi-Tenant',
      description: 'ระบบระบุตัวตนและคัดแยกข้อมูลระดับโรงเรียน (School Data Isolation) ตามเลขรหัสสถานศึกษา 10 หลัก ป้องกันข้อมูลรั่วไหล 100%',
      features: [
        'เชื่อมโยงฐานข้อมูลโรงเรียนในสังกัด สพป.ปัตตานี เขต 2',
        'จำแนก 5 บทบาทสิทธิ์ (Director, Teacher, Admin, Specialist, Supervisor)',
        'Row Level Security (RLS) ตรวจสอบสิทธิ์ทุกคำขอในระดับฐานข้อมูล'
      ],
      payloadSample: {
        school_id: '1094002',
        role: 'TEACHER_PA',
        rls_enforced: true,
        tenant_status: 'VERIFIED'
      }
    },
    {
      id: 2,
      number: '02',
      title: 'ประมวลผลอัจฉริยะด้วย AI Engine',
      subtitle: 'Auto Rule Engine & Edge Processing',
      icon: Cpu,
      tag: 'Edge Computing & AI',
      description: 'วิเคราะห์และตรวจสอบความถูกต้องตามระเบียบ สพฐ., ก.ค.ศ., และมาตรฐานสาธารณสุขโรงเรียนผ่าน Supabase Edge Functions ด้วยความเร็วสูง',
      features: [
        'ออกเลขสารบรรณอัตโนมัติตามพยัญชนะเขต (ศธ 04152)',
        'คำนวณคะแนนสัมประสิทธิ์ประเมินโครงการ CIPP Model 4 ด้าน',
        'Pre-dispensing Allergy Guard คัดกรองยาที่นักเรียนแพ้ก่อนจ่ายยา',
        'วิเคราะห์ความสอดคล้อง 15 ตัวชี้วัดตามข้อตกลง ว.PA'
      ],
      payloadSample: {
        algorithm: 'CIPP_WEIGHTED_MEAN_V3',
        execution_time: '12ms',
        compliance_check: 'PASS_OBEC_2567',
        ai_confidence: '99.8%'
      }
    },
    {
      id: 3,
      number: '03',
      title: 'ติดตามสถานะ & แจ้งเตือนเรียลไทม์',
      subtitle: 'Multi-Channel Push & Line Notify',
      icon: BellRing,
      tag: 'Smart Notifications',
      description: 'แจ้งเตือนผู้บริหาร ครู และผู้เกี่ยวข้องทันทีเมื่อมีหนังสือด่วน, นักเรียนต้องรับการดูแลพิเศษ (SDQ), หรือสถานะงบประมาณมีการเคลื่อนไหว',
      features: [
        'ส่งการแจ้งเตือนหนังสือเข้า/เกษียณหนังสือผ่าน LINE & Telegram',
        'แจ้งเตือนผู้ปกครองและครูประจำชั้นเมื่อนักเรียนเข้าห้องพยาบาล',
        'ระบบแจ้งเตือนกำหนดเวลาส่งผลงาน ว.PA และสรุปงบประมาณประจำไตรมาส',
        'Live Broadcast สื่อสารนโยบายจาก สพป.ปัตตานี เขต 2 สู่ทุกโรงเรียน'
      ],
      payloadSample: {
        channel: 'LINE_OFFICIAL_API',
        target_role: 'SCHOOL_DIRECTOR',
        urgency: 'HIGH_PRIORITY',
        status: 'DELIVERED_INSTANT'
      }
    },
    {
      id: 4,
      number: '04',
      title: 'ส่งออกรายงานราชการ 100% อัตโนมัติ',
      subtitle: 'Official Documents & SAR Roll-up',
      icon: FileCheck2,
      tag: 'OBEC Official Ready',
      description: 'สร้างเอกสารรายงานทางราชการ เล่มแผนปฏิบัติการ เล่ม SAR สมศ. และแฟ้มผลงาน ว.PA 1/ส ตามฟอร์แมตมาตรฐานของกระทรวงศึกษาธิการใน 1 คลิก',
      features: [
        'ส่งออกเล่มรายงาน SAR ประจำปีการศึกษา พร้อมตารางสถิติและรูปเล่ม',
        'ออกทะเบียนคุมเงินงบประมาณ 4 หมวด และรายงานจัดซื้อจัดจ้าง e-GP',
        'สรุปรายงานระเบียนสะสมและผลคัดกรอง SDQ 3 กลุ่มส่งต่อเขตพื้นที่',
        'E-Signature ประทับตราเวลาดิจิทัล (Digital Time Stamp) มีผลทางกฎหมาย'
      ],
      payloadSample: {
        document_type: 'SAR_OBEC_ANNUAL_REPORT',
        export_formats: ['PDF', 'EXCEL', 'DOCX'],
        e_signed: true,
        verification_hash: 'sha256:4f8e91...'
      }
    }
  ];

  const current = steps[activeStep];
  const IconComponent = current.icon;

  return (
    <section className="py-16 sm:py-20 relative">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-300 dark:border-sky-400/30 text-sky-700 dark:text-sky-400 text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>INTERACTIVE SYSTEM WORKFLOW</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            ขั้นตอนการทำงานของระบบที่ไร้รอยต่อ
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-sarabun mt-3">
            ตั้งแต่การระบุตัวตนโรงเรียน การประมวลผลด้วย AI การแจ้งเตือนอัจฉริยะ จนถึงการส่งออกรายงานมาตรฐาน สพฐ. สมบูรณ์แบบ
          </p>
        </div>

        {/* Step-by-Step Interactive Timeline Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {steps.map((step, idx) => {
            const StepIcon = step.icon;
            const isCurrent = activeStep === idx;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(idx)}
                className={`p-4 rounded-2xl text-left transition-all relative overflow-hidden border cursor-pointer ${
                  isCurrent
                    ? 'bg-gradient-to-b from-sky-50 to-white dark:from-sky-900/70 dark:to-slate-800/95 border-sky-500 dark:border-sky-400 shadow-xl shadow-sky-500/20'
                    : 'bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-800 border-slate-200 dark:border-slate-600/80 hover:border-sky-300 dark:hover:border-sky-400/70'
                }`}
              >
                {isCurrent && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 to-indigo-500" />
                )}

                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-xl ${
                    isCurrent 
                      ? 'bg-sky-500 text-white shadow-md shadow-sky-500/40' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}>
                    <StepIcon className="w-5 h-5" />
                  </div>
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                    isCurrent ? 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800' : 'text-slate-500'
                  }`}>
                    STEP {step.number}
                  </span>
                </div>

                <h3 className={`text-sm font-bold tracking-tight mb-1 ${
                  isCurrent ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'
                }`}>
                  {step.title}
                </h3>
                <p className="text-[0.72rem] text-slate-500 dark:text-slate-400 truncate">
                  {step.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Deep Dive Interactive Card for Active Step */}
        <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-sky-400/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Step Description & Feature Checklist */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                  STEP {current.number} • {current.tag}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[0.7rem] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  OBEC Certified
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                  <IconComponent className="w-7 h-7 text-sky-500 dark:text-sky-400" />
                  <span>{current.title}</span>
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 font-sarabun mt-2.5 leading-relaxed">
                  {current.description}
                </p>
              </div>

              {/* Key Features List */}
              <div className="space-y-2.5">
                <h4 className="text-xs uppercase font-bold text-sky-600 dark:text-sky-300 tracking-wider">
                  ขีดความสามารถหลักในขั้นตอนนี้:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {current.features.map((feat, index) => (
                    <div 
                      key={index}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2.5"
                    >
                      <Check className="w-4 h-4 text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step Navigation Actions */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1))}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                >
                  ← ขั้นตอนก่อนหน้า
                </button>
                <button
                  onClick={() => setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0))}
                  className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold shadow-lg shadow-sky-500/25 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>ขั้นตอนถัดไป</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Right: Simulated Architecture & Live Data Stream */}
            <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-950/90 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-700 dark:text-slate-300 shadow-lg space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 text-[0.72rem]">
                <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>Real-time Execution Payload</span>
                </div>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">STATUS: 200 OK</span>
              </div>

              <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800/80 text-[0.75rem] text-sky-200 overflow-x-auto">
                <pre>{JSON.stringify(current.payloadSample, null, 2)}</pre>
              </div>

              <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 font-sans text-xs text-slate-700 dark:text-slate-300 space-y-1">
                <div className="font-bold text-sky-700 dark:text-sky-300 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  <span>มาตรฐานการกำกับดูแล (Governance Note)</span>
                </div>
                <p className="text-[0.7rem] text-slate-600 dark:text-slate-400">
                  ระบบผ่านการทดสอบความปลอดภัยและการเข้ารหัสตามมาตรฐานความปลอดภัยสารสนเทศภาครัฐ
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
