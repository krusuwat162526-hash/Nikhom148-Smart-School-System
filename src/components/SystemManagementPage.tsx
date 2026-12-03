import React, { useState, useMemo } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  RotateCcw,
  Layers,
  Users,
  Flame,
  FolderKanban,
  Play,
  X,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Github,
  Save,
} from 'lucide-react';
import {
  SystemCardData,
  SystemCategory,
  SYSTEM_CATEGORY_LABELS,
} from '../types';

interface SystemManagementPageProps {
  systems: SystemCardData[];
  onAddSystem: (system: SystemCardData) => void;
  onUpdateSystem: (system: SystemCardData) => void;
  onDeleteSystem: (id: string) => void;
  onResetDefaults: () => void;
  onOpenDemo: (system: SystemCardData) => void;
}

const EMPTY_FORM: Omit<SystemCardData, 'sparkline'> & { keyFeaturesText: string } = {
  id: '',
  name: '',
  thName: '',
  category: 'academic',
  activeUsers: 15,
  dataProcessed: '1,000 รายการ',
  githubUrl: 'https://github.com/nikhom148-smart-school/',
  liveDemoUrl: '#demo-new-system',
  description: '',
  thaiGovernanceDetails: 'ปฏิบัติตามมาตรฐานสำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน (สพฐ.) และ พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)',
  keyFeatures: [],
  keyFeaturesText: '',
  version: 'v1.0.0',
  accentColor: 'cyan',
  isHot: false,
};

function slugifyId(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `system-${Date.now()}`
  );
}

export const SystemManagementPage: React.FC<SystemManagementPageProps> = ({
  systems,
  onAddSystem,
  onUpdateSystem,
  onDeleteSystem,
  onResetDefaults,
  onOpenDemo,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<SystemCardData | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const filteredSystems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return systems.filter((sys) => {
      const matchesCat = categoryFilter === 'all' || sys.category === categoryFilter;
      const matchesQ =
        !q ||
        sys.name.toLowerCase().includes(q) ||
        sys.thName.toLowerCase().includes(q) ||
        sys.description.toLowerCase().includes(q) ||
        sys.id.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [systems, searchQuery, categoryFilter]);

  const totalActiveUsers = useMemo(
    () => systems.reduce((sum, s) => sum + (Number(s.activeUsers) || 0), 0),
    [systems]
  );
  const hotCount = useMemo(() => systems.filter((s) => s.isHot).length, [systems]);
  const usedCategoriesCount = useMemo(
    () => new Set(systems.map((s) => s.category)).size,
    [systems]
  );

  const openAddModal = () => {
    setEditingId(null);
    setFormState({ ...EMPTY_FORM });
    setModalOpen(true);
  };

  const openEditModal = (sys: SystemCardData) => {
    setEditingId(sys.id);
    setFormState({
      id: sys.id,
      name: sys.name,
      thName: sys.thName,
      category: sys.category,
      activeUsers: sys.activeUsers,
      dataProcessed: sys.dataProcessed || '',
      githubUrl: sys.githubUrl,
      liveDemoUrl: sys.liveDemoUrl,
      description: sys.description,
      thaiGovernanceDetails: sys.thaiGovernanceDetails,
      keyFeatures: sys.keyFeatures,
      keyFeaturesText: sys.keyFeatures.join('\n'),
      version: sys.version,
      accentColor: sys.accentColor || 'cyan',
      isHot: Boolean(sys.isHot),
    });
    setModalOpen(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const featuresArray = formState.keyFeaturesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const existing = editingId ? systems.find((s) => s.id === editingId) : null;
    const generatedId = editingId
      ? editingId
      : formState.id.trim() || slugifyId(formState.name);

    const payload: SystemCardData = {
      id: generatedId,
      name: formState.name.trim(),
      thName: formState.thName.trim(),
      category: formState.category,
      activeUsers: Math.max(0, Number(formState.activeUsers) || 0),
      dataProcessed: formState.dataProcessed?.trim() || '0 รายการ',
      sparkline: existing?.sparkline || [10, 14, 18, 22, 20, 26, 30, 34, 38, 44],
      githubUrl: formState.githubUrl.trim() || `https://github.com/nikhom148-smart-school/${generatedId}`,
      liveDemoUrl: formState.liveDemoUrl.trim() || `#demo-${generatedId}`,
      description: formState.description.trim(),
      thaiGovernanceDetails: formState.thaiGovernanceDetails.trim(),
      keyFeatures: featuresArray.length > 0 ? featuresArray : ['รองรับการใช้งานผ่านเว็บและมือถือ', 'เชื่อมโยงฐานข้อมูล Supabase RLS'],
      version: formState.version.trim() || 'v1.0.0',
      accentColor: formState.accentColor || 'cyan',
      isHot: Boolean(formState.isHot),
    };

    if (editingId) {
      onUpdateSystem(payload);
      showToast(`อัปเดตข้อมูลระบบ "${payload.name}" เรียบร้อยแล้ว`);
    } else {
      const uniqueId = systems.some((s) => s.id === payload.id)
        ? `${payload.id}-${Date.now().toString().slice(-4)}`
        : payload.id;
      onAddSystem({ ...payload, id: uniqueId });
      showToast(`เพิ่มระบบใหม่ "${payload.name}" เรียบร้อยแล้ว`);
    }

    setModalOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    onDeleteSystem(deleteTarget.id);
    showToast(`ลบระบบ "${deleteTarget.name}" ออกจากรายการแล้ว`);
    setDeleteTarget(null);
  };

  const handleConfirmReset = () => {
    onResetDefaults();
    setConfirmResetOpen(false);
    showToast('คืนค่ารายการระบบงานเริ่มต้นทั้ง 12 ระบบเรียบร้อยแล้ว');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-sky-400/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/25 shrink-0">
            <FolderKanban className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider mb-1">
              <Layers className="w-3.5 h-3.5" />
              <span>SYSTEM MANAGEMENT (CRUD)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              การจัดการระบบงานดิจิทัล ({systems.length} ระบบ)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sarabun mt-1">
              เพิ่ม ลบ แก้ไข รายละเอียด ลิงก์ เวอร์ชัน และฟีเจอร์ของระบบงานทั้ง 12 ระบบใน Nikhom148 Smart School System
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>คืนค่า 12 ระบบเริ่มต้น</span>
          </button>
          <button
            type="button"
            onClick={openAddModal}
            className="px-5 py-2.5 rounded-xl glow-cyan-btn text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>เพิ่มระบบงานใหม่</span>
          </button>
        </div>
      </div>

      {/* Feedback Toast */}
      {toastMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-700/70 text-emerald-800 dark:text-emerald-200 text-xs sm:text-sm font-semibold flex items-center gap-2.5 shadow-md animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 dark:text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel-dark rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-200 font-medium">
            <span>จำนวนระบบงานทั้งหมด</span>
            <Layers className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1.5">
            {systems.length} <span className="text-xs font-semibold text-slate-500 dark:text-slate-300">ระบบ</span>
          </div>
        </div>

        <div className="glass-panel-dark rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-200 font-medium">
            <span>ผู้ใช้งานรวม (Active Users)</span>
            <Users className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1.5">
            {totalActiveUsers.toLocaleString()}{' '}
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-300">คน</span>
          </div>
        </div>

        <div className="glass-panel-dark rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-200 font-medium">
            <span>ระบบแนะนำ / ยอดนิยม</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1.5">
            {hotCount} <span className="text-xs font-semibold text-slate-500 dark:text-slate-300">ระบบ</span>
          </div>
        </div>

        <div className="glass-panel-dark rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-200 font-medium">
            <span>หมวดหมู่งานที่ครอบคลุม</span>
            <FolderKanban className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1.5">
            {usedCategoriesCount} <span className="text-xs font-semibold text-slate-500 dark:text-slate-300">หมวด</span>
          </div>
        </div>
      </div>

      {/* Filter & Management Table */}
      <div className="glass-panel-dark rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-700 space-y-5">
        {/* Search & Category Controls */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อระบบ (ไทย/อังกฤษ) หรือคำอธิบาย..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/95 text-slate-900 dark:text-white text-base sm:text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full md:w-auto px-3.5 py-2.5 min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/95 text-slate-900 dark:text-white text-base sm:text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
            >
              <option value="all">ทุกหมวดหมู่ ({systems.length})</option>
              {(Object.keys(SYSTEM_CATEGORY_LABELS) as SystemCategory[]).map((cat) => (
                <option key={cat} value={cat}>
                  {SYSTEM_CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Mobile Card View (< 768px) — No Horizontal Scrolling Needed */}
        <div className="md:hidden space-y-3">
          {filteredSystems.map((sys, idx) => (
            <div
              key={sys.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/90 p-4 space-y-3 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="font-mono text-[11px] font-bold text-slate-500 dark:text-slate-300">
                      #{idx + 1}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-sky-50 dark:bg-sky-900/70 text-sky-700 dark:text-sky-200 border border-sky-200 dark:border-sky-600/80 text-[11px] font-semibold">
                      {SYSTEM_CATEGORY_LABELS[sys.category] || sys.category}
                    </span>
                    {sys.isHot && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-900/80 text-emerald-700 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-600">
                        HOT
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                    {sys.name}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-200 font-sarabun mt-0.5">
                    {sys.thName}
                  </p>
                </div>
                <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 shrink-0">
                  {sys.version}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span>
                  ผู้ใช้: <strong className="text-slate-900 dark:text-white">{sys.activeUsers} คน</strong>
                </span>
                <span>{sys.dataProcessed || '-'}</span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenDemo(sys)}
                  className="py-2 min-h-[40px] rounded-xl bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-200 border border-sky-200 dark:border-sky-700 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>ตัวอย่าง</span>
                </button>
                <button
                  type="button"
                  onClick={() => openEditModal(sys)}
                  className="py-2 min-h-[40px] rounded-xl bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-200 border border-amber-200 dark:border-amber-700 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>แก้ไข</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(sys)}
                  className="py-2 min-h-[40px] rounded-xl bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-200 border border-rose-200 dark:border-rose-700 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>ลบ</span>
                </button>
              </div>
            </div>
          ))}

          {filteredSystems.length === 0 && (
            <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-300 rounded-2xl border border-slate-200 dark:border-slate-700">
              ไม่พบระบบงานที่ตรงกับเงื่อนไขการค้นหา
            </div>
          )}
        </div>

        {/* Tablet & Desktop Systems Table (md+) */}
        <div className="hidden md:block rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-white dark:bg-slate-900/90">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/95 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-200 uppercase text-[11px]">
                  <th className="p-3.5 font-bold w-12 text-center">#</th>
                  <th className="p-3.5 font-bold">ชื่อระบบงาน</th>
                  <th className="p-3.5 font-bold">หมวดหมู่</th>
                  <th className="p-3.5 font-bold">เวอร์ชัน</th>
                  <th className="p-3.5 font-bold text-center">ผู้ใช้งาน / ข้อมูล</th>
                  <th className="p-3.5 font-bold text-right">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/80">
                {filteredSystems.map((sys, idx) => (
                  <tr
                    key={sys.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
                  >
                    <td className="p-3.5 text-center font-mono text-slate-500 dark:text-slate-300 font-bold">
                      {idx + 1}
                    </td>
                    <td className="p-3.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-white text-sm">
                          {sys.name}
                        </span>
                        {sys.isHot && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-900/80 text-emerald-700 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-600">
                            HOT
                          </span>
                        )}
                      </div>
                      <div className="text-slate-600 dark:text-slate-200 font-sarabun mt-0.5">
                        {sys.thName}
                      </div>
                      <div className="text-[11px] text-slate-400 dark:text-slate-300 font-mono mt-0.5">
                        ID: {sys.id}
                      </div>
                    </td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-900/70 text-sky-700 dark:text-sky-200 border border-sky-200 dark:border-sky-600/80 font-semibold whitespace-nowrap">
                        {SYSTEM_CATEGORY_LABELS[sys.category] || sys.category}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono font-bold text-slate-700 dark:text-slate-100">
                      {sys.version}
                    </td>
                    <td className="p-3.5 text-center">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {sys.activeUsers} คน
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-300">
                        {sys.dataProcessed || '-'}
                      </div>
                    </td>
                    <td className="p-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenDemo(sys)}
                          className="p-2 rounded-lg bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 dark:hover:bg-sky-900 text-sky-600 dark:text-sky-300 border border-sky-200 dark:border-sky-800 transition cursor-pointer"
                          title="ดูตัวอย่างระบบ (Live Demo)"
                        >
                          <Play className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(sys)}
                          className="px-2.5 py-2 rounded-lg bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 font-bold flex items-center gap-1 transition cursor-pointer"
                          title="แก้ไขระบบ"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">แก้ไข</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(sys)}
                          className="px-2.5 py-2 rounded-lg bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800 font-bold flex items-center gap-1 transition cursor-pointer"
                          title="ลบระบบ"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">ลบ</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredSystems.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-10 text-center text-slate-500 dark:text-slate-400">
                      ไม่พบระบบงานที่ตรงกับเงื่อนไขการค้นหา
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ADD / EDIT SYSTEM MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#0d1424] border border-slate-200 dark:border-slate-700 rounded-t-3xl sm:rounded-3xl w-full max-w-3xl max-h-[92dvh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white flex items-center justify-between border-b border-slate-800">
              <div>
                <h3 className="text-lg font-black flex items-center gap-2">
                  {editingId ? <Pencil className="w-4 h-4 text-amber-400" /> : <Plus className="w-5 h-5 text-sky-400" />}
                  <span>{editingId ? 'แก้ไขข้อมูลระบบงาน' : 'เพิ่มระบบงานดิจิทัลใหม่'}</span>
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  กรอกข้อมูลระบบงานให้ครบถ้วน เพื่อแสดงผลในศูนย์รวมระบบดิจิทัลทันที
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmitForm} className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-200">
                    ชื่อระบบ (ภาษาอังกฤษ / ชื่อย่อ) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="เช่น Classroom Management System"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-200">
                    ชื่อระบบ (ภาษาไทย) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.thName}
                    onChange={(e) => setFormState({ ...formState, thName: e.target.value })}
                    placeholder="เช่น ระบบบริหารจัดการชั้นเรียนดิจิทัล"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-200">
                    หมวดหมู่ระบบ
                  </label>
                  <select
                    value={formState.category}
                    onChange={(e) =>
                      setFormState({ ...formState, category: e.target.value as SystemCategory })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
                  >
                    {(Object.keys(SYSTEM_CATEGORY_LABELS) as SystemCategory[]).map((cat) => (
                      <option key={cat} value={cat}>
                        {SYSTEM_CATEGORY_LABELS[cat]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 dark:text-slate-200">
                      เวอร์ชัน
                    </label>
                    <input
                      type="text"
                      value={formState.version}
                      onChange={(e) => setFormState({ ...formState, version: e.target.value })}
                      placeholder="v1.0.0"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 dark:text-slate-200">
                      ผู้ใช้งาน (Active Users)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={formState.activeUsers}
                      onChange={(e) =>
                        setFormState({ ...formState, activeUsers: Number(e.target.value) })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-200">
                    ปริมาณข้อมูลที่ประมวลผล
                  </label>
                  <input
                    type="text"
                    value={formState.dataProcessed || ''}
                    onChange={(e) => setFormState({ ...formState, dataProcessed: e.target.value })}
                    placeholder="เช่น 1,420 ฉบับ หรือ 10.5k รายการ"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="flex items-end pb-1">
                  <label className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 flex items-center justify-between cursor-pointer">
                    <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-amber-500" />
                      <span>แสดงป้ายระบบยอดนิยม (HOT)</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={Boolean(formState.isHot)}
                      onChange={(e) => setFormState({ ...formState, isHot: e.target.checked })}
                      className="w-4 h-4 accent-sky-500 cursor-pointer"
                    />
                  </label>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                    <ExternalLink className="w-3.5 h-3.5 text-sky-500" />
                    <span>Live Demo URL</span>
                  </label>
                  <input
                    type="text"
                    value={formState.liveDemoUrl}
                    onChange={(e) => setFormState({ ...formState, liveDemoUrl: e.target.value })}
                    placeholder="https://... หรือ #demo-..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                    <Github className="w-3.5 h-3.5 text-slate-500" />
                    <span>GitHub Repository URL</span>
                  </label>
                  <input
                    type="text"
                    value={formState.githubUrl}
                    onChange={(e) => setFormState({ ...formState, githubUrl: e.target.value })}
                    placeholder="https://github.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-200">
                  คำอธิบายระบบ *
                </label>
                <textarea
                  rows={2}
                  required
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  placeholder="อธิบายขอบเขตการทำงานและจุดเด่นของระบบ..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-200">
                  มาตรฐาน / ระเบียบ สพฐ. ที่เกี่ยวข้อง
                </label>
                <textarea
                  rows={2}
                  value={formState.thaiGovernanceDetails}
                  onChange={(e) =>
                    setFormState({ ...formState, thaiGovernanceDetails: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-200">
                  ฟีเจอร์หลัก (แยก 1 บรรทัดต่อ 1 ฟีเจอร์)
                </label>
                <textarea
                  rows={4}
                  value={formState.keyFeaturesText}
                  onChange={(e) => setFormState({ ...formState, keyFeaturesText: e.target.value })}
                  placeholder={'ออกเลขหนังสืออัตโนมัติ\nส่งออกรายงาน PDF / Excel\nแจ้งเตือนเรียลไทม์ผ่าน LINE'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold transition cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl glow-cyan-btn text-white font-bold flex items-center gap-1.5 shadow-md transition cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingId ? 'บันทึกการแก้ไข' : 'เพิ่มระบบงาน'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  ยืนยันการลบระบบงาน?
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  คุณต้องการลบระบบ <strong className="text-rose-600 dark:text-rose-400">{deleteTarget.name}</strong> ({deleteTarget.thName}) ออกจากรายการหรือไม่?
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white shadow-md cursor-pointer flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>ยืนยันลบระบบ</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESET DEFAULT CONFIRMATION MODAL */}
      {confirmResetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  คืนค่ารายการ 12 ระบบเริ่มต้น?
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  การดำเนินการนี้จะรีเซ็ตข้อมูลระบบงานทั้งหมดกลับเป็นค่าเริ่มต้น 12 ระบบของ Nikhom148 Smart School System
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white shadow-md cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>ยืนยันคืนค่าเริ่มต้น</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
