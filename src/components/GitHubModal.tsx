import React, { useState } from 'react';
import { X, Github, Copy, Check, GitBranch, FolderGit2, Terminal } from 'lucide-react';
import { SystemCardData } from '../types';

interface GitHubModalProps {
  system: SystemCardData | null;
  onClose: () => void;
}

export const GitHubModal: React.FC<GitHubModalProps> = ({ system, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!system) return null;

  const cloneCommand = `git clone ${system.githubUrl}.git`;

  const handleCopy = () => {
    navigator.clipboard.writeText(cloneCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#0d1424] rounded-t-3xl sm:rounded-3xl w-full max-w-xl max-h-[92dvh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-700">
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800 text-sky-400">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold flex items-center gap-2">
                {system.name}
                <span className="text-[0.68rem] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono">
                  public
                </span>
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                nikhom148-smart-school/{system.id}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 text-slate-700 dark:text-slate-200 text-xs">
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
              Clone via Git CLI
            </label>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 font-mono text-xs text-sky-300 border border-slate-800">
              <div className="flex items-center gap-2 truncate">
                <Terminal className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span className="truncate">{cloneCommand}</span>
              </div>
              <button
                onClick={handleCopy}
                className="ml-3 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center gap-1 transition-all flex-shrink-0 text-[0.7rem] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">คัดลอกแล้ว</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Setup Instructions */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
              <FolderGit2 className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              คำแนะนำการเริ่มโปรเจกต์ด่วน (Quickstart)
            </h4>
            <div className="bg-slate-900 text-slate-200 p-3 rounded-xl font-mono text-[0.75rem] space-y-1 border border-slate-800">
              <p className="text-slate-400"># 1. ติดตั้ง dependencies</p>
              <p className="text-sky-300">npm install</p>
              <p className="text-slate-400 mt-2"># 2. ตั้งค่า .env.local (Supabase URL & Key)</p>
              <p className="text-sky-300">cp .env.example .env.local</p>
              <p className="text-slate-400 mt-2"># 3. รันเซิร์ฟเวอร์ทดสอบ</p>
              <p className="text-emerald-400 font-semibold">npm run dev</p>
            </div>
          </div>

          {/* License & Governance Statement */}
          <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800/70 flex items-center justify-between text-[0.7rem] text-sky-900 dark:text-sky-200">
            <div className="flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>License: MIT (Open Source for Thai Education)</span>
            </div>
            <span className="font-semibold text-sky-700 dark:text-sky-300">Nikhom148 Smart School</span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            ยกเลิก
          </button>
          <a
            href={system.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all"
          >
            <Github className="w-3.5 h-3.5" />
            เปิดหน้า Repository
          </a>
        </div>
      </div>
    </div>
  );
};
