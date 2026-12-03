import React, { useState, useRef } from 'react';
import { SystemCardData } from '../types';
import { Sparkline } from './Sparkline';
import { Github, Play } from 'lucide-react';

interface SystemCardProps {
  system: SystemCardData;
  index: number;
  onOpenDemo: (system: SystemCardData) => void;
  onOpenGithub: (system: SystemCardData) => void;
}

export const SystemCard: React.FC<SystemCardProps> = ({
  system,
  index,
  onOpenDemo,
  onOpenGithub,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const floatClasses = ['animate-float-1', 'animate-float-2', 'animate-float-3'];
  const floatClass = floatClasses[index % floatClasses.length];

  const isHoverCapable = () =>
    typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !isHoverCapable()) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = -((y - centerY) / centerY) * 9;
    const rotY = ((x - centerX) / centerX) * 9;

    setRotateX(rotX);
    setRotateY(rotY);
  };

  const handleMouseEnter = () => {
    if (isHoverCapable()) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const sparklineColor = '#38bdf8';
  const chartType = index % 2 === 0 ? 'bar' : 'line';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isHovered
          ? `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.025)`
          : undefined,
        transformStyle: 'preserve-3d',
      }}
      className={`relative group rounded-2xl p-5 glass-card-light ${
        !isHovered ? floatClass : ''
      } cursor-pointer transition-transform duration-200 ease-out select-none`}
    >
      {/* Subtle Glowing Corner Accents */}
      <div className="absolute -top-1 -right-1 w-8 h-8 rounded-tr-xl border-t-2 border-r-2 opacity-50 group-hover:opacity-100 transition-opacity border-sky-400" />

      {/* Header with System Title */}
      <div className="flex items-start justify-between mb-4 gap-2">
        <div className="min-w-0">
          <h3 className="text-[1.12rem] font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5 group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">
            <span className="truncate">{system.name}</span>
            {system.isHot && (
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
            )}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-200 font-sarabun line-clamp-1 mt-0.5">
            {system.thName}
          </p>
        </div>
        <span className="text-[0.65rem] font-mono px-2 py-0.5 rounded-full font-semibold border bg-sky-50 dark:bg-sky-900/80 text-sky-700 dark:text-sky-200 border-sky-200 dark:border-sky-600 shrink-0">
          {system.version}
        </span>
      </div>

      {/* Middle Stats and Sparkline Visual */}
      <div className="flex items-end justify-between my-3 py-1">
        <div className="space-y-1">
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
              {system.activeUsers}
            </span>
            <span className="text-[0.7rem] uppercase tracking-wider text-slate-500 dark:text-slate-300 font-medium">
              active users
            </span>
          </div>

          {system.dataProcessed && (
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs font-bold text-slate-800 dark:text-sky-200">
                {system.dataProcessed}
              </span>
              <span className="text-[0.68rem] text-slate-500 dark:text-slate-300">
                data processed
              </span>
            </div>
          )}
        </div>

        {/* Live Sparkline Graph */}
        <div className="pl-2">
          <Sparkline
            data={system.sparkline}
            color={sparklineColor}
            type={chartType}
          />
        </div>
      </div>

      {/* Bottom Action Row */}
      <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-600/80 flex items-center justify-between gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenGithub(system);
          }}
          className="flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-100 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 transition-all hover:shadow-sm cursor-pointer"
          title="ดูซอร์สโค้ดและเอกสารบน GitHub"
        >
          <Github className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">GitHub</span>
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenDemo(system);
          }}
          className="flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg text-xs font-semibold shadow-sm transition-all bg-sky-500 hover:bg-sky-600 text-white shadow-sky-500/30 cursor-pointer"
          title="ทดลองใช้งานจำลองระบบ"
        >
          <Play className="w-3 h-3 fill-current shrink-0" />
          <span>live demo</span>
        </button>
      </div>
    </div>
  );
};
