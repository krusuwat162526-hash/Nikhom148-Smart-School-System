import React, { useState } from 'react';
import { 
  UserPlus, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Building2, 
  FileText, 
  Search, 
  X, 
  ArrowRight, 
  Sparkles, 
  Lock, 
  Send, 
  Check, 
  XCircle,
  Eye,
  Layers,
  HelpCircle,
  FileCheck
} from 'lucide-react';

interface RegistrationPortalProps {
  onClose: () => void;
  onSwitchToAuth: (role?: string) => void;
}

interface ApplicationRequest {
  id: string;
  fullName: string;
  idCard: string;
  email: string;
  phone: string;
  school: string;
  requestedRole: string;
  roleLabel: string;
  orderRef: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected' | 'need_info';
  adminNotes?: string;
}

const INITIAL_REQUESTS: ApplicationRequest[] = [
  {
    id: 'APP-2569-0084',
    fullName: 'นางสาวนูรีซัน มะเซ็ง',
    idCard: '1-9499-00123-45-1',
    email: 'nureesan.m@obec.pattani2.go.th',
    phone: '081-234-5678',
    school: 'โรงเรียนบ้านนาประดู่',
    requestedRole: 'teacher',
    roleLabel: 'ครูผู้สอน / ว.PA',
    orderRef: 'คำสั่ง สพป.ปน.2 ที่ 142/2568',
    submittedAt: '24 ก.ย. 2569, 09:30 น.',
    status: 'pending',
    adminNotes: 'รอตรวจสอบคำสั่งบรรจุแต่งตั้ง'
  },
  {
    id: 'APP-2569-0082',
    fullName: 'นายมูฮัมหมัด ซารี',
    idCard: '1-9499-00876-54-2',
    email: 'muhammad.sari@obec.pattani2.go.th',
    phone: '089-876-5432',
    school: 'โรงเรียนชุมชนบ้านโคกโพธิ์',
    requestedRole: 'clerk',
    roleLabel: 'เจ้าหน้าที่ธุรการ / พัสดุ',
    orderRef: 'คำสั่ง ร.ร.ชุมชนบ้านโคกโพธิ์ ที่ 28/2569',
    submittedAt: '23 ก.ย. 2569, 14:15 น.',
    status: 'pending',
    adminNotes: 'เอกสารครบถ้วน รอการอนุมัติขั้นสุดท้าย'
  },
  {
    id: 'APP-2569-0079',
    fullName: 'นายสมเกียรติ สิทธิโรจน์',
    idCard: '3-9401-00234-56-7',
    email: 'director.somkiat@obec.pattani2.go.th',
    phone: '086-555-1234',
    school: 'โรงเรียนนิคมสร้างตนเองโคกโพธิ์ มิตรภาพที่ 148',
    requestedRole: 'director',
    roleLabel: 'ผู้อำนวยการสถานศึกษา',
    orderRef: 'คำสั่ง ศธ 04152/ว1090',
    submittedAt: '22 ก.ย. 2569, 11:00 น.',
    status: 'approved',
    adminNotes: 'อนุมัติเรียบร้อย - สิทธิ์ผู้บริหารสถานศึกษา'
  }
];

const SCHOOLS_LIST = [
  'โรงเรียนนิคมสร้างตนเองโคกโพธิ์ มิตรภาพที่ 148',
  'โรงเรียนชุมชนบ้านโคกโพธิ์',
  'โรงเรียนบ้านนาประดู่',
  'โรงเรียนบ้านมะกรูด',
  'โรงเรียนบ้านป่าบอน',
  'โรงเรียนบ้านทุ่งพลา',
  'โรงเรียนบ้านชะเมา',
  'โรงเรียนบ้านต้นชด',
  'โรงเรียนบ้านดอนยาง',
  'โรงเรียนวัดบันลือคชาวาส',
  'โรงเรียนบ้านห้วยเงาะ',
  'โรงเรียนบ้านยางแดง'
];

export const RegistrationPortal: React.FC<RegistrationPortalProps> = ({
  onClose,
  onSwitchToAuth
}) => {
  const [activeTab, setActiveTab] = useState<'form' | 'status' | 'admin_console'>('form');
  
  // Registration Form State
  const [formData, setFormData] = useState({
    title: 'นาย',
    firstName: '',
    lastName: '',
    idCard: '',
    email: '',
    phone: '',
    lineId: '',
    school: SCHOOLS_LIST[0],
    requestedRole: 'teacher',
    orderRef: '',
    password: '',
    confirmPassword: '',
    agreePdpa: false
  });

  // State of Requests
  const [requestsList, setRequestsList] = useState<ApplicationRequest[]>(INITIAL_REQUESTS);
  const [submissionSuccessId, setSubmissionSuccessId] = useState<string | null>(null);
  
  // Status Lookup State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<ApplicationRequest | null>(null);

  // Handle Form Submission
  const handleSubmitRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreePdpa) {
      alert('กรุณากดยินยอมรับเงื่อนไขการคุ้มครองข้อมูลส่วนบุคคล (PDPA)');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert('รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน');
      return;
    }

    const newId = `APP-2569-00${requestsList.length + 85}`;
    const newReq: ApplicationRequest = {
      id: newId,
      fullName: `${formData.title} ${formData.firstName} ${formData.lastName}`,
      idCard: formData.idCard || '1-9400-00999-00-0',
      email: formData.email,
      phone: formData.phone,
      school: formData.school,
      requestedRole: formData.requestedRole,
      roleLabel: formData.requestedRole === 'director' ? 'ผู้อำนวยการสถานศึกษา' :
                 formData.requestedRole === 'teacher' ? 'ครูผู้สอน / ว.PA' :
                 formData.requestedRole === 'clerk' ? 'เจ้าหน้าที่ธุรการ / พัสดุ' : 'บริการเฉพาะทาง / อนามัย',
      orderRef: formData.orderRef || 'คำสั่งแต่งตั้งประจำปี 2569',
      submittedAt: 'เมื่อสักครู่',
      status: 'pending',
      adminNotes: 'รอผู้ดูแลระบบ สพป.ปัตตานี เขต 2 ตรวจสอบและอนุมัติ'
    };

    setRequestsList([newReq, ...requestsList]);
    setSubmissionSuccessId(newId);
    setSearchResult(newReq);
    setActiveTab('status');
  };

  // Handle Status Lookup
  const handleSearchStatus = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    const found = requestsList.find(
      r => r.id.toLowerCase().includes(query) ||
           r.email.toLowerCase().includes(query) ||
           r.fullName.toLowerCase().includes(query) ||
           r.idCard.includes(query)
    );

    setSearchResult(found || null);
  };

  // Admin Approval Actions (Interactive Sandbox Demo)
  const handleAdminApprove = (id: string) => {
    setRequestsList(prev => prev.map(r => {
      if (r.id === id) {
        return {
          ...r,
          status: 'approved',
          adminNotes: 'อนุมัติเรียบร้อย - สิทธิ์การเข้าถึงเปิดใช้งานสมบูรณ์'
        };
      }
      return r;
    }));
  };

  const handleAdminReject = (id: string) => {
    setRequestsList(prev => prev.map(r => {
      if (r.id === id) {
        return {
          ...r,
          status: 'need_info',
          adminNotes: 'ต้องการเอกสารเพิ่มเติม: กรุณาแนบคำสั่งแต่งตั้งฉบับสมบูรณ์'
        };
      }
      return r;
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#0a1124] rounded-t-3xl sm:rounded-3xl w-full max-w-5xl overflow-hidden shadow-2xl border border-slate-200 dark:border-sky-500/30 flex flex-col max-h-[92dvh]">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white flex items-start justify-between border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-400/30">
                Nikhom148 Smart School System
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono text-amber-300 bg-amber-500/20 border border-amber-400/30">
                Admin Approval Workflow
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
              <span>สมัครสมาชิกเพื่อใช้งานระบบ (Registration & Approval)</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-sarabun mt-0.5">
              ผู้สมัครต้องได้รับการยืนยันและอนุมัติสิทธิ์จากผู้ดูแลระบบก่อนเข้าใช้งาน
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
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 px-6 gap-6 text-xs sm:text-sm font-semibold overflow-x-auto">
          <button
            onClick={() => setActiveTab('form')}
            className={`py-3.5 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'form'
                ? 'border-sky-500 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>แบบฟอร์มสมัครสมาชิก</span>
          </button>

          <button
            onClick={() => setActiveTab('status')}
            className={`py-3.5 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'status'
                ? 'border-sky-500 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>ติดตามสถานะคำขอ (Status Tracker)</span>
          </button>

          <button
            onClick={() => setActiveTab('admin_console')}
            className={`py-3.5 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'admin_console'
                ? 'border-purple-500 text-purple-600 dark:text-purple-300'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-purple-500 dark:text-purple-400" />
            <span>Admin Approval Console (จำลองมุมมองแอดมิน)</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-6 text-slate-800 dark:text-slate-100">
          
          {/* TAB 1: Registration Form */}
          {activeTab === 'form' && (
            <form onSubmit={handleSubmitRegistration} className="space-y-6 max-w-4xl mx-auto">
              
              <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 text-xs text-sky-900 dark:text-sky-200 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-sky-500 dark:text-sky-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sky-800 dark:text-sky-300 text-sm">
                    ข้อกำหนดการสมัครใช้งาน ระบบบริหารจัดการการศึกษาอัจฉริยะ Nikhom148 Smart School System
                  </h4>
                  <p className="text-[0.72rem] text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    ระบบจะทำการคัดแยกสิทธิ์การใช้งานรายสถานศึกษา (Multi-tenant) 
                    เมื่อกรอกข้อมูลเรียบร้อยแล้ว ผู้ดูแลระบบจะทำการตรวจสอบเอกสารและอนุมัติสิทธิ์ภายใน 24 ชั่วโมง
                  </p>
                </div>
              </div>

              {/* Personal Info Grid */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
                  <span>ข้อมูลส่วนบุคคลและตำแหน่ง</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 text-xs">
                  
                  {/* Title prefix */}
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-slate-700 dark:text-slate-300 font-semibold">คำนำหน้า</label>
                    <select
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:border-sky-400"
                    >
                      <option value="นาย">นาย</option>
                      <option value="นาง">นาง</option>
                      <option value="นางสาว">นางสาว</option>
                      <option value="ดร.">ดร.</option>
                      <option value="ว่าที่ ร.ต.">ว่าที่ ร.ต.</option>
                    </select>
                  </div>

                  {/* First Name */}
                  <div className="sm:col-span-5 space-y-1">
                    <label className="text-slate-700 dark:text-slate-300 font-semibold">ชื่อจริง</label>
                    <input
                      type="text"
                      required
                      placeholder="เช่น สุวัฒน์"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:border-sky-400"
                    />
                  </div>

                  {/* Last Name */}
                  <div className="sm:col-span-5 space-y-1">
                    <label className="text-slate-700 dark:text-slate-300 font-semibold">นามสกุล</label>
                    <input
                      type="text"
                      required
                      placeholder="เช่น ชำนาญพิทักษ์วงศ์"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:border-sky-400"
                    />
                  </div>

                  {/* ID Card / Teacher ID */}
                  <div className="sm:col-span-6 space-y-1">
                    <label className="text-slate-700 dark:text-slate-300 font-semibold">เลขประจำตัวประชาชน (13 หลัก)</label>
                    <input
                      type="text"
                      required
                      placeholder="x-xxxx-xxxxx-xx-x"
                      value={formData.idCard}
                      onChange={(e) => setFormData({ ...formData, idCard: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs font-mono focus:outline-none focus:border-sky-400"
                    />
                  </div>

                  {/* Official Email */}
                  <div className="sm:col-span-6 space-y-1">
                    <label className="text-slate-700 dark:text-slate-300 font-semibold">อีเมลราชการ / อีเมลติดต่อ</label>
                    <input
                      type="email"
                      required
                      placeholder="name@nikhom148.ac.th"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs font-mono focus:outline-none focus:border-sky-400"
                    />
                  </div>

                  {/* Phone number */}
                  <div className="sm:col-span-6 space-y-1">
                    <label className="text-slate-700 dark:text-slate-300 font-semibold">เบอร์โทรศัพท์มือถือ</label>
                    <input
                      type="tel"
                      required
                      placeholder="08x-xxx-xxxx"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:border-sky-400"
                    />
                  </div>

                  {/* LINE ID */}
                  <div className="sm:col-span-6 space-y-1">
                    <label className="text-slate-700 dark:text-slate-300 font-semibold">LINE ID (สำหรับรับการแจ้งเตือน)</label>
                    <input
                      type="text"
                      placeholder="line_id"
                      value={formData.lineId}
                      onChange={(e) => setFormData({ ...formData, lineId: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:border-sky-400"
                    />
                  </div>

                </div>
              </div>

              {/* School & Role Request */}
              <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
                  <span>สถานศึกษาและสิทธิ์ที่ขอรับการอนุมัติ</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  
                  {/* School Selector */}
                  <div className="space-y-1">
                    <label className="text-slate-700 dark:text-slate-300 font-semibold">สังกัดสถานศึกษาในเขตพื้นที่ฯ</label>
                    <select
                      value={formData.school}
                      onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:border-sky-400"
                    >
                      {SCHOOLS_LIST.map((sc, idx) => (
                        <option key={idx} value={sc}>{sc}</option>
                      ))}
                    </select>
                  </div>

                  {/* Requested Role */}
                  <div className="space-y-1">
                    <label className="text-slate-700 dark:text-slate-300 font-semibold">บทบาทหน้าที่ที่ต้องการขอสิทธิ์ (Role Request)</label>
                    <select
                      value={formData.requestedRole}
                      onChange={(e) => setFormData({ ...formData, requestedRole: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:border-sky-400"
                    >
                      <option value="director">ผู้บริหารสถานศึกษา (School Director)</option>
                      <option value="teacher">ครูผู้สอน / ข้าราชการครู (Teacher / PA)</option>
                      <option value="clerk">เจ้าหน้าที่ธุรการ / พัสดุ / การเงิน (School Admin)</option>
                      <option value="specialist">ครูอนามัย / สหกรณ์ / บริการเฉพาะทาง</option>
                    </select>
                  </div>

                  {/* Order Reference / Appointment proof */}
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-slate-700 dark:text-slate-300 font-semibold">เลขที่คำสั่งแต่งตั้ง / บันทึกมอบหมายงานอ้างอิง</label>
                    <input
                      type="text"
                      required
                      placeholder="เช่น คำสั่ง สพป.ปัตตานี เขต 2 ที่ 148/2568 หรือคำสั่งโรงเรียน"
                      value={formData.orderRef}
                      onChange={(e) => setFormData({ ...formData, orderRef: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:border-sky-400"
                    />
                  </div>

                  {/* Password & Confirm */}
                  <div className="space-y-1">
                    <label className="text-slate-700 dark:text-slate-300 font-semibold">กำหนดรหัสผ่าน (Password)</label>
                    <input
                      type="password"
                      required
                      placeholder="อย่างน้อย 8 ตัวอักษร"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:border-sky-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-700 dark:text-slate-300 font-semibold">ยืนยันรหัสผ่าน (Confirm Password)</label>
                    <input
                      type="password"
                      required
                      placeholder="กรอกรหัสผ่านอีกครั้ง"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:border-sky-400"
                    />
                  </div>

                </div>
              </div>

              {/* PDPA Agreement Checkbox */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.agreePdpa}
                    onChange={(e) => setFormData({ ...formData, agreePdpa: e.target.checked })}
                    className="mt-0.5 rounded text-sky-500 focus:ring-0"
                  />
                  <span className="text-slate-600 dark:text-slate-300 leading-snug">
                    ข้าพเจ้ายินยอมให้ระบบบริหารจัดการการศึกษาอัจฉริยะ Nikhom148 Smart School System ตรวจสอบและประมวลผลข้อมูลส่วนบุคคลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) เพื่อประโยชน์ในการยืนยันตัวตนและการเข้าถึงระบบบริหารสถานศึกษา
                  </span>
                </label>
              </div>

              {/* Submit CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onSwitchToAuth()}
                  className="text-xs text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-300 underline underline-offset-4 cursor-pointer"
                >
                  มีบัญชีที่ได้รับการอนุมัติแล้ว? เข้าสู่ระบบที่นี่
                </button>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 rounded-xl glow-cyan-btn text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>ส่งคำขอสมัครสมาชิก (Submit for Admin Approval)</span>
                </button>
              </div>

            </form>
          )}

          {/* TAB 2: Status Tracker */}
          {activeTab === 'status' && (
            <div className="max-w-3xl mx-auto space-y-6">
              
              {/* Submission Notice Banner if newly registered */}
              {submissionSuccessId && (
                <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-500/50 text-emerald-800 dark:text-emerald-200 text-xs flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 dark:text-emerald-400 flex-shrink-0" />
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm text-emerald-900 dark:text-white">
                      บันทึกคำขอสมัครสมาชิกสำเร็จ! รหัสคำขอ: {submissionSuccessId}
                    </h4>
                    <p className="text-emerald-700 dark:text-slate-300">
                      คำขอของคุณถูกบันทึกเข้าสู่ระบบคิวการตรวจสอบของแอดมินเรียบร้อยแล้ว ท่านสามารถใช้รหัสคำขอหรืออีเมลค้นหาสถานะได้ที่ด้านล่าง
                    </p>
                  </div>
                </div>
              )}

              {/* Lookup Form */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Search className="w-4 h-4 text-sky-500 dark:text-sky-400" />
                  <span>ค้นหาและตรวจสอบสถานะการอนุมัติคำขอ</span>
                </h3>

                <form onSubmit={handleSearchStatus} className="flex gap-2 text-xs">
                  <input
                    type="text"
                    placeholder="กรอกรหัสคำขอ (เช่น APP-2569-0084), อีเมล, หรือชื่อ-สกุล..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:outline-none focus:border-sky-400"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>ค้นหา</span>
                  </button>
                </form>
              </div>

              {/* Search Result Display */}
              {searchResult ? (
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6 animate-in fade-in">
                  
                  {/* Status Top Line */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <span className="text-[0.68rem] font-mono text-slate-500 dark:text-slate-400">รหัสคำขอ: {searchResult.id}</span>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">{searchResult.fullName}</h4>
                      <p className="text-xs text-sky-600 dark:text-sky-300">{searchResult.school}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      {searchResult.status === 'pending' && (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 animate-spin" />
                          <span>รอการอนุมัติจาก Admin</span>
                        </span>
                      )}
                      {searchResult.status === 'approved' && (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>อนุมัติสิทธิ์เรียบร้อย (Active)</span>
                        </span>
                      )}
                      {searchResult.status === 'need_info' && (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>ขอเอกสารเพิ่มเติม</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 3-Step Approval Timeline Visualizer */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider">
                      ความคืบหน้าการตรวจสอบ (Approval Milestones):
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-500 dark:text-emerald-400" />
                        <div>
                          <div className="font-bold">1. ยื่นคำขอสำเร็จ</div>
                          <span className="text-[0.68rem] text-slate-500 dark:text-slate-400">{searchResult.submittedAt}</span>
                        </div>
                      </div>

                      <div className={`p-3 rounded-xl border flex items-start gap-2 ${
                        searchResult.status === 'approved' 
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300'
                          : searchResult.status === 'need_info'
                          ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/60 text-rose-800 dark:text-rose-300'
                          : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300'
                      }`}>
                        {searchResult.status === 'approved' ? (
                          <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-500 dark:text-emerald-400" />
                        ) : searchResult.status === 'need_info' ? (
                          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-500 dark:text-rose-400" />
                        ) : (
                          <Clock className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-500 dark:text-amber-400" />
                        )}
                        <div>
                          <div className="font-bold">2. ตรวจสอบโดย Admin</div>
                          <span className="text-[0.68rem] text-slate-500 dark:text-slate-400">สพป.ปัตตานี เขต 2</span>
                        </div>
                      </div>

                      <div className={`p-3 rounded-xl border flex items-start gap-2 ${
                        searchResult.status === 'approved'
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300'
                          : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
                      }`}>
                        {searchResult.status === 'approved' ? (
                          <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-500 dark:text-emerald-400" />
                        ) : (
                          <Lock className="w-4 h-4 flex-shrink-0 mt-0.5 text-slate-400 dark:text-slate-600" />
                        )}
                        <div>
                          <div className="font-bold">3. เปิดสิทธิ์ระบบ RLS</div>
                          <span className="text-[0.68rem] text-slate-500 dark:text-slate-400">
                            {searchResult.status === 'approved' ? 'พร้อมเข้าใช้งาน' : 'รอการอนุมัติ'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Admin Note Box */}
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                    <span className="text-slate-500 dark:text-slate-400 text-[0.68rem] uppercase font-bold">
                      ข้อความและหมายเหตุจากเจ้าหน้าที่ (Admin Notes):
                    </span>
                    <p className="text-slate-800 dark:text-slate-200 font-medium">
                      {searchResult.adminNotes || 'กำลังดำเนินการตรวจสอบข้อมูลคำสั่งแต่งตั้ง...'}
                    </p>
                  </div>

                  {searchResult.status === 'approved' && (
                    <div className="flex justify-end pt-2">
                      <button
                        onClick={() => {
                          onClose();
                          onSwitchToAuth(searchResult.requestedRole);
                        }}
                        className="px-6 py-2.5 rounded-xl glow-cyan-btn text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>เข้าสู่ระบบด้วยสิทธิ์ที่ได้รับอนุมัติทันที</span>
                      </button>
                    </div>
                  )}

                </div>
              ) : (
                <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-center text-slate-500 dark:text-slate-400 text-xs space-y-2">
                  <Clock className="w-8 h-8 mx-auto text-slate-400 dark:text-slate-600" />
                  <p className="font-semibold text-slate-700 dark:text-slate-300">
                    พิมพ์รหัสคำขอ หรืออีเมลในช่องค้นหาด้านบน เพื่อดูสถานะการอนุมัติ
                  </p>
                  <p className="text-[0.7rem] text-slate-500">
                    ตัวอย่างรหัสทดสอบ: APP-2569-0084, APP-2569-0082, APP-2569-0079
                  </p>
                </div>
              )}

            </div>
          )}

          {/* TAB 3: Admin Approval Sandbox Console */}
          {activeTab === 'admin_console' && (
            <div className="space-y-5 max-w-4xl mx-auto">
              
              <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/60 text-xs text-purple-900 dark:text-purple-200 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-purple-800 dark:text-purple-300 text-sm">
                      Admin Verification Sandbox (จำลองระบบพิจารณาอนุมัติ)
                    </h4>
                    <p className="text-[0.72rem] text-slate-600 dark:text-slate-300 mt-0.5">
                      ท่านสามารถทดสอบกดปุ่ม <strong>"อนุมัติสิทธิ์"</strong> หรือ <strong>"ขอเอกสารเพิ่ม"</strong> ในตารางคำขอด้านล่าง เพื่อทดลองการเปลี่ยนสถานะคำขอแบบเรียลไทม์!
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 font-mono text-[0.68rem] font-bold flex-shrink-0">
                  Total: {requestsList.length} รายการ
                </span>
              </div>

              {/* Requests Table */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden text-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 text-slate-500 dark:text-slate-400 text-[0.7rem] uppercase tracking-wider">
                        <th className="p-3.5 font-bold">รหัสคำขอ</th>
                        <th className="p-3.5 font-bold">ชื่อ-สกุล & สังกัด</th>
                        <th className="p-3.5 font-bold">บทบาทที่ขอ</th>
                        <th className="p-3.5 font-bold">สถานะปัจจุบัน</th>
                        <th className="p-3.5 font-bold text-right">การจัดการของแอดมิน</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-200">
                      {requestsList.map((req) => (
                        <tr key={req.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="p-3.5 font-mono text-[0.72rem] text-sky-600 dark:text-sky-300 font-bold">
                            {req.id}
                          </td>
                          <td className="p-3.5">
                            <div className="font-bold text-slate-900 dark:text-white">{req.fullName}</div>
                            <div className="text-[0.68rem] text-slate-500 dark:text-slate-400">{req.school}</div>
                            <div className="text-[0.65rem] text-slate-400 dark:text-slate-500 font-mono">{req.orderRef}</div>
                          </td>
                          <td className="p-3.5">
                            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-[0.7rem]">
                              {req.roleLabel}
                            </span>
                          </td>
                          <td className="p-3.5">
                            {req.status === 'pending' && (
                              <span className="px-2.5 py-0.5 rounded-full text-[0.68rem] font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                                ⏳ รออนุมัติ
                              </span>
                            )}
                            {req.status === 'approved' && (
                              <span className="px-2.5 py-0.5 rounded-full text-[0.68rem] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                                ✅ อนุมัติแล้ว
                              </span>
                            )}
                            {req.status === 'need_info' && (
                              <span className="px-2.5 py-0.5 rounded-full text-[0.68rem] font-bold bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                                ⚠️ ขอเอกสารเพิ่ม
                              </span>
                            )}
                          </td>
                          <td className="p-3.5 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {req.status !== 'approved' && (
                                <button
                                  onClick={() => handleAdminApprove(req.id)}
                                  className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[0.68rem] flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                                  title="อนุมัติสิทธิ์เข้าใช้งาน"
                                >
                                  <Check className="w-3 h-3" />
                                  <span>อนุมัติ (Approve)</span>
                                </button>
                              )}
                              {req.status === 'pending' && (
                                <button
                                  onClick={() => handleAdminReject(req.id)}
                                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-slate-700 dark:text-slate-300 hover:text-rose-700 dark:hover:text-rose-200 font-medium text-[0.68rem] border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                                  title="ส่งกลับเพื่อขอเอกสารเพิ่มเติม"
                                >
                                  <span>ขอเอกสารเพิ่ม</span>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            <span>ระบบอนุมัติสมาชิกผ่านการเข้ารหัสและบันทึกประวัติ Admin Audit Log</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
          >
            ปิดหน้าต่าง
          </button>
        </div>

      </div>
    </div>
  );
};
