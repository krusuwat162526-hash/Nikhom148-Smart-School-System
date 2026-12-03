import React, { useState } from 'react';
import { X, Play, CheckCircle2, ShieldAlert, FileText, Database } from 'lucide-react';
import { SystemCardData } from '../types';

interface LiveDemoModalProps {
  system: SystemCardData | null;
  onClose: () => void;
}

export const LiveDemoModal: React.FC<LiveDemoModalProps> = ({ system, onClose }) => {
  const [activeTab, setActiveTab] = useState<'sim' | 'rules' | 'schema'>('sim');
  const [simActionDone, setSimActionDone] = useState(false);
  const [simOutput, setSimOutput] = useState<string>('');

  if (!system) return null;

  const handleRunSimulation = () => {
    setSimActionDone(true);
    if (system.id === 'e-sarabun') {
      setSimOutput('✅ ออกเลขที่หนังสือสำเร็จ: "ศธ 04152.01/ว1098" วันที่ 17 ก.ย. 2569 พร้อมลงนาม E-Signature');
    } else if (system.id === 'issqa') {
      setSimOutput('📊 คำนวณคะแนน CIPP Model: Context 4.82, Input 4.75, Process 4.90, Product 4.86 (ระดับยอดเยี่ยม)');
    } else if (system.id === 'school-first-aid') {
      setSimOutput('🩺 ตรวจสอบ Allergy Guard: ไม่พบประวัติแพ้ยา Paracetamol / บันทึกการพักเตียงพยาบาล 1 คาบเรียน');
    } else if (system.id === 'student-care-and-support') {
      setSimOutput('🎯 ผลคัดกรอง SDQ (25 ข้อ): คะแนนรวม 9 คะแนน จัดอยู่ใน "กลุ่มปกติ" พร้อมบันทึกพิกัดเยี่ยมบ้าน GPS');
    } else if (system.id === 'school-hr') {
      setSimOutput('📅 ตรวจสอบวันลา: ลากิจ 2 วัน (18-19 ก.ย.) นับเฉพาะวันทำการ ไม่หักเสาร์-อาทิตย์ ส่งต่อ ผอ. พิจารณา');
    } else {
      setSimOutput(`⚡ ประมวลผลธุรกรรมของ ${system.name} สำเร็จผ่าน Supabase Edge Function (Latency: 14ms)`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#0d1424] rounded-t-3xl sm:rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col max-h-[92dvh]">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white flex items-start justify-between border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-400/30">
                Nikhom148 Smart School System
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono text-emerald-300 bg-emerald-500/20 border border-emerald-400/30">
                {system.version}
              </span>
            </div>
            <h2 className="text-2xl font-black tracking-tight flex items-center gap-2">
              {system.name}
            </h2>
            <p className="text-sm text-sky-200/80 font-sarabun mt-0.5">
              {system.thName}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-6 pt-3 gap-6 text-sm font-semibold overflow-x-auto">
          <button
            onClick={() => setActiveTab('sim')}
            className={`pb-3 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'sim'
                ? 'border-sky-500 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Play className="w-4 h-4 fill-current" />
            ระบบจำลอง (Live Simulation)
          </button>

          <button
            onClick={() => setActiveTab('rules')}
            className={`pb-3 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'rules'
                ? 'border-sky-500 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            ระเบียบ สพฐ. ที่เกี่ยวข้อง
          </button>

          <button
            onClick={() => setActiveTab('schema')}
            className={`pb-3 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'schema'
                ? 'border-sky-500 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Database className="w-4 h-4" />
            สถาปัตยกรรมฐานข้อมูล (Supabase)
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-slate-700 dark:text-slate-200 flex-1">
          {activeTab === 'sim' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 space-y-2">
                <h4 className="text-xs uppercase font-bold text-sky-900 dark:text-sky-300 tracking-wider">
                  คำอธิบายระบบและขอบข่ายการทำงาน
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {system.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider mb-2.5">
                  ฟังก์ชันหลักตามมาตรฐานสถานศึกษา
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {system.keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-2.5 text-xs font-medium text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 p-5 rounded-2xl bg-slate-900 text-white space-y-3 border border-slate-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono text-slate-300">
                      Live Sandbox Execution Engine
                    </span>
                  </div>
                  <span className="text-[0.7rem] font-mono text-sky-400">
                    Host: nikhom148-smart-school.supabase.co
                  </span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl font-mono text-xs text-sky-200 border border-slate-800">
                  {simActionDone ? (
                    <div className="space-y-1">
                      <p className="text-emerald-400 font-bold">{simOutput}</p>
                      <p className="text-slate-500 text-[0.7rem]">
                        Status: 200 OK • Response Time: 12ms • RLS Tenant Enforced
                      </p>
                    </div>
                  ) : (
                    <p className="text-slate-400">
                      กดปุ่ม "ทดสอบจำลองคำสั่งระบบ" ด้านล่างเพื่อส่งข้อมูลจำลองผ่าน Supabase RPC...
                    </p>
                  )}
                </div>

                <div className="flex justify-end gap-3 pt-1">
                  <button
                    onClick={handleRunSimulation}
                    className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-sky-500/25 transition-all cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    ทดสอบจำลองคำสั่งระบบ
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rules' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 text-amber-900 dark:text-amber-200 space-y-2">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  <h4 className="font-bold text-sm">
                    ข้อกำหนดและการกำกับดูแลตามกฎหมายและระเบียบ สพฐ.
                  </h4>
                </div>
                <p className="text-xs leading-relaxed text-amber-950 dark:text-amber-100/90">
                  {system.thaiGovernanceDetails}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs space-y-2">
                <h4 className="font-bold text-slate-800 dark:text-white">
                  มาตรฐานการจัดเก็บข้อมูลและการควบคุม (Data Governance)
                </h4>
                <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300">
                  <li>ระบบคัดแยกข้อมูลระดับโรงเรียน (Multi-tenant School Isolation) ห้ามเข้าถึงข้ามโรงเรียน</li>
                  <li>จัดเก็บข้อมูลสุขภาพและข้อมูลส่วนบุคคลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)</li>
                  <li>บันทึก Audit Logs ทุกการแก้ไขและลงนามอนุมัติเพื่อใช้ในการตรวจสอบภายใน</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'schema' && (
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-slate-900 text-slate-200 rounded-xl overflow-x-auto border border-slate-800">
                <pre className="text-[0.75rem] text-sky-300">
{`-- Supabase PostgreSQL Schema snippet for ${system.name}
CREATE TABLE IF NOT EXISTS tb_${system.id.replace(/-/g, '_')} (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES schools(id),
  title TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Row Level Security (RLS) Policy
ALTER TABLE tb_${system.id.replace(/-/g, '_')} ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Isolate by school_id"
ON tb_${system.id.replace(/-/g, '_')} FOR ALL
TO authenticated
USING (school_id = (auth.jwt() -> 'user_metadata' ->> 'school_id')::uuid);`}
                </pre>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">
                💡 ทุกคำสั่งผ่านการตรวจสอบความปลอดภัยด้วย RLS และเชื่อมโยง Type Definition กับ TypeScript โดยอัตโนมัติ
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>โรงเรียนนิคมสร้างตนเองโคกโพธิ์ มิตรภาพที่ 148</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
};
