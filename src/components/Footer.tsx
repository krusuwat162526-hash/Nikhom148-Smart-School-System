import React from 'react';
import { Sparkles } from 'lucide-react';
import { SystemSettings } from '../types';
import { ObecLogo } from './ObecLogo';

interface FooterProps {
  systemSettings?: SystemSettings;
}

export const Footer: React.FC<FooterProps> = ({ systemSettings }) => {
  const title = systemSettings
    ? `${systemSettings.platformTitle} ${systemSettings.platformSubtitle}`
    : 'ระบบบริหารจัดการการศึกษาอัจฉริยะ Nikhom148 Smart School System';
  const schoolName = systemSettings?.schoolName || 'โรงเรียนนิคมสร้างตนเองโคกโพธิ์ มิตรภาพที่ 148';
  const district = systemSettings?.district || 'สำนักงานเขตพื้นที่การศึกษาประถมศึกษาปัตตานี เขต 2';
  const academicYear = systemSettings?.academicYear || '2568';

  return (
    <footer className="relative z-20 mt-8 mb-4">
      <div className="rounded-2xl px-6 py-4 bg-white/90 dark:bg-[#141f38]/95 border border-slate-200 dark:border-slate-600/80 shadow-xl dark:shadow-2xl backdrop-blur-xl transition-colors duration-300">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left Side: Logo & System Info */}
          <div className="flex items-center gap-3.5">
            {/* Cyan App Icon with Emblem */}
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 to-sky-600 p-0.5 shadow-lg shadow-cyan-500/25 flex items-center justify-center flex-shrink-0">
              <div className="w-full h-full bg-white rounded-[10px] p-0.5 flex items-center justify-center shadow-inner">
                <ObecLogo size={34} src={systemSettings?.obecLogoUrl} />
              </div>
            </div>

            {/* Title, Badge & Subtitle */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
                  {title}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[0.65rem] font-semibold bg-cyan-50 dark:bg-cyan-900/80 text-cyan-700 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-600">
                  ปีการศึกษา {academicYear}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-200 font-sarabun mt-0.5">
                {schoolName} • {district}
              </p>
            </div>
          </div>

          {/* Right Side: Creator Badge */}
          <div className="flex-shrink-0">
            <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800/95 border border-slate-200 dark:border-slate-600 shadow-inner hover:border-cyan-400 transition-all">
              {/* Cyan Glowing Sparkle Icon */}
              <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center text-white shadow-md shadow-cyan-500/40 flex-shrink-0">
                <Sparkles className="w-4 h-4 fill-white text-white" />
              </div>

              {/* Creator Text */}
              <div className="text-left font-sarabun">
                <div className="text-[0.68rem] text-slate-500 dark:text-slate-300 leading-tight">
                  ออกแบบและพัฒนาโดย
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white tracking-wide">
                  ครูสุวัฒน์ ชำนาญพิทักษ์วงศ์
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
