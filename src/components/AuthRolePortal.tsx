import React, { useState } from 'react';
import { 
  Lock, 
  UserCheck, 
  ShieldCheck, 
  CheckCircle2, 
  X, 
  ArrowRight, 
  Sparkles, 
  Building2, 
  Eye, 
  EyeOff, 
  KeyRound, 
  Layers, 
  FileText, 
  UserCog, 
  Stethoscope, 
  Briefcase,
  AlertCircle
} from 'lucide-react';

interface AuthRolePortalProps {
  initialRole?: string;
  onClose: () => void;
  onSwitchToRegister: () => void;
  onLoginSuccess?: (role: string, name: string) => void;
}

export interface RoleConfig {
  id: string;
  title: string;
  enTitle: string;
  icon: any;
  color: string;
  accentBg: string;
  demoEmail: string;
  description: string;
  accessList: string[];
}

export const ROLES_DATA: RoleConfig[] = [
  {
    id: 'director',
    title: 'ผู้บริหารสถานศึกษา (School Director)',
    enTitle: 'Executive Level',
    icon: Briefcase,
    color: 'text-amber-400',
    accentBg: 'from-amber-500/20 to-orange-600/20 border-amber-500/40',
    demoEmail: 'director@obec.pattani2.go.th',
    description: 'สิทธิ์ระดับผู้บริหาร: เกษียณและลงนามหนังสือราชการอิเล็กทรอนิกส์, อนุมัติแผนปฏิบัติการ CIPP, อนุมัติวันลา, ตรวจสอบงบประมาณ และสรุปรายงาน SAR ส่งเขตพื้นที่ฯ',
    accessList: [
      'e-Sarabun เกษียณหนังสือ 4 ลำดับขั้น & E-Signature',
      'ISSQA แดชบอร์ดสรุปผลแผนกลยุทธ์ & CIPP Model',
      'School Budget ตรวจสอบยอดงบประมาณ 4 หมวดคงเหลือ',
      'School HR อนุมัติใบลาข้าราชการครูและบุคลากร',
      'อนุมัติรายงาน SAR ประจำปีส่ง สมศ. และ สพฐ.'
    ]
  },
  {
    id: 'teacher',
    title: 'ครูผู้สอน / ข้าราชการครู (Teacher)',
    enTitle: 'Academic & PA Specialist',
    icon: GraduationCapIcon,
    color: 'text-sky-400',
    accentBg: 'from-sky-500/20 to-indigo-600/20 border-sky-500/40',
    demoEmail: 'teacher.suwat@obec.pattani2.go.th',
    description: 'สิทธิ์ครูผู้สอน: จัดทำข้อตกลง ว.PA 1/ส, บันทึกการจัดการเรียนรู้ Active Learning, คัดกรอง SDQ 3 กลุ่ม, บันทึกการเยี่ยมบ้าน GPS, และระบบห้องเรียน LMS',
    accessList: [
      'Kru Suwat Portfolio จัดทำเอกสาร ว.PA และ 15 ตัวชี้วัด',
      'Student Care ประเมิน SDQ 25 ข้อ และปักหมุดเยี่ยมบ้าน GPS',
      'School LMS จัดการรายวิชา ส่งการบ้าน และเช็คชื่อออนไลน์',
      'School Digital Library ยืม-คืนสื่อและแผนการสอน Active Learning',
      'School HR ยื่นคำขอลาและบันทึกชั่วโมงสอนแทน'
    ]
  },
  {
    id: 'clerk',
    title: 'เจ้าหน้าที่ธุรการ / พัสดุ / การเงิน (School Admin)',
    enTitle: 'Clerk & Financial Officer',
    icon: FileText,
    color: 'text-emerald-400',
    accentBg: 'from-emerald-500/20 to-teal-600/20 border-emerald-500/40',
    demoEmail: 'clerk.admin@obec.pattani2.go.th',
    description: 'สิทธิ์เจ้าหน้าที่ธุรการและพัสดุ: ออกเลขทะเบียนรับ-ส่งหนังสือราชการ, ทะเบียนครุภัณฑ์ QR Code, คุมยอดเบิกจ่ายเงินอุดหนุนรายหัว และเตรียมข้อมูลเชื่อมต่อ e-GP',
    accessList: [
      'e-Sarabun ออกเลขหนังสือรับ-ส่ง และหนังสือเวียนราชการ',
      'School Equipment สร้าง QR Code ติดทรัพย์สินและตรวจนับประจำปี',
      'School Budget ทะเบียนคุมงบประมาณ และเอกสารจัดซื้อจัดจ้าง',
      'School Website Platform จัดการข่าวสารและเอกสาร OIT/ITA 43 ข้อ'
    ]
  },
  {
    id: 'specialist',
    title: 'ครูอนามัย / สหกรณ์ / บริการเฉพาะทาง (Specialist)',
    enTitle: 'Healthcare & Cooperative Services',
    icon: Stethoscope,
    color: 'text-rose-400',
    accentBg: 'from-rose-500/20 to-pink-600/20 border-rose-500/40',
    demoEmail: 'firstaid.nurse@obec.pattani2.go.th',
    description: 'สิทธิ์งานเฉพาะทาง: บันทึกการเจ็บป่วยและพักเตียงในห้องพยาบาล, ตรวจจับ Allergy Guard ป้องกันแพ้ยา, ระบบขายหน้าร้าน POS สหกรณ์โรงเรียน และคำนวณเงินปันผล',
    accessList: [
      'School First Aid คัดกรอง 4 ระดับความเร่งด่วน & เฝ้าระวังโรคระบาด',
      'Pre-dispensing Allergy Guard บันทึกประวัติแพ้ยาตาม PDPA',
      'School Coop ขายสินค้า POS สแกนบาร์โค้ด และบัญชีหุ้นนักเรียน',
      'ระบบแจ้งเตือนครูประจำชั้นและผู้ปกครองเมื่อนักเรียนเจ็บป่วย'
    ]
  },
  {
    id: 'admin',
    title: 'ผู้ดูแลระบบ สพป.ปัตตานี เขต 2 (District Super Admin)',
    enTitle: 'District Governance Level',
    icon: UserCog,
    color: 'text-purple-400',
    accentBg: 'from-purple-500/20 to-violet-600/20 border-purple-500/40',
    demoEmail: 'admin.district@pattani2.obec.go.th',
    description: 'สิทธิ์ระดับเขตพื้นที่ฯ: ตรวจสอบและอนุมัติการสมัครสมาชิกของโรงเรียน, ควบคุม Multi-tenant RLS Policies, ตรวจสอบ Audit Logs ทั้งหมด และดูแลระบบเครือข่าย',
    accessList: [
      'Admin Verification Dashboard ตรวจสอบ & อนุมัติสมาชิกใหม่',
      'Multi-tenant Security Management และสิทธิ์รายสถานศึกษา',
      'Supervision & KTPN นิเทศ ติดตาม ตรวจสอบ ประเมินผล',
      'Realtime Supabase Database Engine & Audit Log Inspector'
    ]
  }
];

function GraduationCapIcon(props: any) {
  return <Layers {...props} />;
}

export const AuthRolePortal: React.FC<AuthRolePortalProps> = ({
  initialRole = 'director',
  onClose,
  onSwitchToRegister,
  onLoginSuccess
}) => {
  const [selectedRole, setSelectedRole] = useState<string>(initialRole);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('••••••••••••');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loginState, setLoginState] = useState<'idle' | 'authenticating' | 'success'>('idle');
  const [successMsg, setSuccessMsg] = useState<string>('');

  const currentRole = ROLES_DATA.find(r => r.id === selectedRole) || ROLES_DATA[0];
  const RoleIcon = currentRole.icon;

  const handleSelectRole = (roleId: string) => {
    setSelectedRole(roleId);
    const targetRole = ROLES_DATA.find(r => r.id === roleId);
    if (targetRole) {
      setEmail(targetRole.demoEmail);
    }
    setLoginState('idle');
  };

  const handleSimulateLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginState('authenticating');
    setTimeout(() => {
      setLoginState('success');
      setSuccessMsg(`เข้าสู่ระบบในฐานะ [${currentRole.title}] สำเร็จ! สิทธิ์ RLS ถูกต้อง`);
      if (onLoginSuccess) {
        onLoginSuccess(currentRole.id, currentRole.title);
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="bg-[#0b1329] rounded-3xl w-full max-w-5xl overflow-hidden shadow-2xl border border-sky-500/30 flex flex-col max-h-[92vh]">
        
        {/* Modal Top Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white flex items-start justify-between border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-400/30">
                Nikhom148 Smart School System
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono text-emerald-300 bg-emerald-500/20 border border-emerald-400/30">
                Multi-Role Auth
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
              <span>ระบบยืนยันตัวตนและเข้าสู่ระบบตามบทบาท</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-sarabun mt-0.5">
              Role-Based Access Control (RBAC) & PostgreSQL Row Level Security
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-6 overflow-y-auto flex-1">
          
          {/* Left Column: Role Selector Tabs & Details */}
          <div className="lg:col-span-6 space-y-4">
            
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-sky-300 uppercase tracking-wider">
                1. เลือกบทบาทผู้ใช้งาน (Select Your Role):
              </label>
              <span className="text-[0.68rem] text-slate-400">คลิกเพื่อสลับบทบาท</span>
            </div>

            {/* Role Switcher Grid */}
            <div className="space-y-2">
              {ROLES_DATA.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => handleSelectRole(role.id)}
                    className={`w-full text-left p-3 rounded-2xl border transition-all flex items-center gap-3 ${
                      isSelected
                        ? `bg-gradient-to-r ${role.accentBg} text-white shadow-lg`
                        : 'bg-slate-900/70 hover:bg-slate-900 border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-white/15 text-white' : 'bg-slate-800 text-slate-400'}`}>
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                          {role.title}
                        </h4>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        )}
                      </div>
                      <p className="text-[0.68rem] text-slate-400 truncate">
                        {role.enTitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Role Scope & Permissions */}
            <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2.5 text-xs">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <h4 className="font-bold text-slate-200">
                  ขอบเขตอำนาจและสิทธิ์ที่ได้รับ (Permissions Scope):
                </h4>
              </div>

              <p className="text-[0.72rem] text-slate-400 font-sarabun leading-relaxed">
                {currentRole.description}
              </p>

              <div className="space-y-1.5 pt-1">
                {currentRole.accessList.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[0.7rem] text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Simulated Login Form & Token Session Preview */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
            
            <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-5">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <KeyRound className="w-4 h-4 text-sky-400" />
                  <span>เข้าสู่ระบบ (Sign In)</span>
                </div>
                <span className="text-[0.68rem] font-mono px-2 py-0.5 rounded bg-sky-950 text-sky-300 border border-sky-800">
                  SSO Portal
                </span>
              </div>

              <form onSubmit={handleSimulateLogin} className="space-y-4 text-xs">
                
                {/* Email input */}
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300">
                    อีเมลราชการ / บัญชีผู้ใช้งาน (Official Email):
                  </label>
                  <input
                    type="email"
                    value={email || currentRole.demoEmail}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 font-mono text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  />
                  <span className="text-[0.65rem] text-slate-500">
                    💡 ระบบเติมอีเมลจำลองของบทบาทที่เลือกให้อัตโนมัติ
                  </span>
                </div>

                {/* Password input */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="font-semibold text-slate-300">
                      รหัสผ่าน (Password):
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-[0.68rem] text-slate-400 hover:text-sky-300 flex items-center gap-1"
                    >
                      {showPassword ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                      <span>{showPassword ? 'ซ่อนรหัส' : 'ดูรหัสผ่าน'}</span>
                    </button>
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 font-mono text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                  />
                </div>

                {/* Submit Action Button */}
                <button
                  type="submit"
                  disabled={loginState === 'authenticating'}
                  className="w-full py-3 px-4 rounded-xl glow-cyan-btn text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  {loginState === 'authenticating' ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>กำลังตรวจสอบสิทธิ์ผ่าน Supabase RLS...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>เข้าสู่ระบบในฐานะ {currentRole.title.split(' ')[0]}</span>
                    </>
                  )}
                </button>
              </form>

              {/* Login State Notification */}
              {loginState === 'success' && (
                <div className="p-3.5 rounded-2xl bg-emerald-950/80 border border-emerald-600/50 text-emerald-200 text-xs flex items-start gap-2.5 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">{successMsg}</p>
                    <p className="text-[0.68rem] text-emerald-300/80 mt-0.5">
                      Session Token: Active • JWT Payload Verified • Tenant Isolation: Enabled
                    </p>
                  </div>
                </div>
              )}

            </div>

            {/* Switch to Registration CTA */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-slate-200">ยังไม่มีบัญชีผู้ใช้งานใช่หรือไม่?</span>
                <p className="text-[0.68rem] text-slate-400">
                  ต้องสมัครสมาชิกและรับการอนุมัติสิทธิ์จาก Admin เขตพื้นที่ฯ
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onSwitchToRegister();
                }}
                className="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-400/30 font-bold text-xs flex items-center gap-1.5 transition-colors flex-shrink-0"
              >
                <span>สมัครสมาชิก</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>รักษาความปลอดภัยตามมาตรฐาน PDPA & ISO/IEC 27001</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
          >
            ปิดหน้าต่าง
          </button>
        </div>

      </div>
    </div>
  );
};
