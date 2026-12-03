import React, { useState, useEffect } from 'react';
import { Activity, Zap, Database, Radio, ChevronUp } from 'lucide-react';
import { SupabaseStreamEvent } from '../types';
import { INITIAL_STREAM_EVENTS } from '../data/systems';

export const SupabaseDataFlow: React.FC = () => {
  const [events, setEvents] = useState<SupabaseStreamEvent[]>(INITIAL_STREAM_EVENTS);
  const [latency, setLatency] = useState(14);
  const [showLogDrawer, setShowLogDrawer] = useState(false);

  useEffect(() => {
    const systemsList = [
      'e sarabun System',
      'ISSQA',
      'School First Aid',
      'Student Care and Support',
      'School HR',
      'School Budget'
    ];
    const actions = [
      { type: 'INSERT' as const, msg: 'New official decree recorded and indexed' },
      { type: 'RLS_CHECK' as const, msg: 'Row Level Security check: isolated by school_id' },
      { type: 'RPC' as const, msg: 'Edge RPC compute_sar_statistics() completed' },
      { type: 'UPDATE' as const, msg: 'SDQ triage status updated to "normal"' },
      { type: 'EDGE_FN' as const, msg: 'Push notification dispatched to LINE Official' },
    ];

    const interval = setInterval(() => {
      const randomSystem = systemsList[Math.floor(Math.random() * systemsList.length)];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      const newLatency = Math.floor(Math.random() * 14) + 10;
      setLatency(newLatency);

      const newEvent: SupabaseStreamEvent = {
        id: `ev-${Date.now()}`,
        time: timeStr,
        type: randomAction.type,
        system: randomSystem,
        message: randomAction.msg,
        latencyMs: newLatency,
        status: randomAction.type === 'RLS_CHECK' ? 'AUTHENTICATED' : '200 OK',
      };

      setEvents((prev) => [newEvent, ...prev.slice(0, 15)]);
    }, 4200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative z-20 mt-8">
      <div className="glass-panel rounded-2xl px-6 py-4 shadow-xl backdrop-blur-xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Left: Supabase Brand Logo & Badge */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 shadow-sm group">
                <svg
                  className="w-5 h-5 text-emerald-500 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M21.362 9.354H12V.396a.396.396 0 0 0-.716-.233L2.203 12.424l-.193.262a.396.396 0 0 0 .316.634H12v8.958a.396.396 0 0 0 .716.233l9.081-12.261.193-.262a.396.396 0 0 0-.628-.634z" />
                </svg>
                <div className="absolute -inset-1 bg-emerald-400 rounded-xl blur-sm opacity-25 group-hover:opacity-45 transition-opacity" />
              </div>

              <div>
                <div className="text-[0.7rem] uppercase tracking-widest text-slate-400 font-semibold">
                  Powered by
                </div>
                <div className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
                  Supabase
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[0.65rem] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                    BaaS
                  </span>
                </div>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>PostgreSQL 16 + RLS Active</span>
            </div>
          </div>

          {/* Center: ECG Heartbeat Pulse Line */}
          <div className="flex items-center gap-3 w-full lg:w-auto justify-center">
            <div className="relative w-48 h-9 overflow-hidden flex items-center">
              <svg
                viewBox="0 0 200 40"
                className="w-full h-full text-emerald-500 stroke-current fill-none"
              >
                <path
                  d="M 0,20 L 40,20 L 50,20 L 55,6 L 62,34 L 68,12 L 74,26 L 78,20 L 110,20 L 115,20 L 120,4 L 127,36 L 133,10 L 139,28 L 143,20 L 200,20"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-pulse"
                />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent blur-sm pointer-events-none" />
            </div>
          </div>

          {/* Right: Low-Latency & Serverless Specs */}
          <div className="flex items-center gap-4 text-xs">
            <div className="text-right">
              <div className="font-bold text-slate-800 dark:text-white flex items-center justify-end gap-1.5">
                <Zap className="w-3.5 h-3.5 text-sky-500" />
                <span>low-latency updates</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold ml-1">
                  ({latency}ms)
                </span>
              </div>
              <div className="text-slate-500 dark:text-slate-400 text-[0.7rem] flex items-center justify-end gap-1 mt-0.5">
                <Radio className="w-3 h-3 text-emerald-500" />
                <span>serverless functions & edge caching</span>
              </div>
            </div>

            <button
              onClick={() => setShowLogDrawer(!showLogDrawer)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/70 hover:bg-sky-100 dark:hover:bg-sky-900 text-sky-700 dark:text-sky-300 font-semibold border border-sky-200 dark:border-sky-800 transition-all shadow-sm cursor-pointer"
              title="ดูรายการ Real-time Events สด"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Event Stream</span>
              <ChevronUp
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  showLogDrawer ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {showLogDrawer && (
          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 animate-in fade-in duration-200">
            <div className="flex items-center justify-between mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-sky-500" />
                <span>Live Supabase WebSocket Channel Stream (สตรีมเหตุการณ์แบบเรียลไทม์)</span>
              </div>
              <span className="text-[0.68rem] text-slate-400 font-mono">
                Listening on *.nikhom148_smart_school.*
              </span>
            </div>

            <div className="bg-slate-900 rounded-xl p-3 font-mono text-xs text-slate-300 space-y-1.5 max-h-44 overflow-y-auto border border-slate-800 shadow-inner">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 hover:bg-slate-800/80 px-2 py-1.5 rounded transition-colors text-[0.75rem]"
                >
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
                    <span className="text-slate-400">{ev.time}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded font-bold text-[0.65rem] ${
                        ev.type === 'INSERT'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : ev.type === 'RLS_CHECK'
                          ? 'bg-sky-950 text-sky-400 border border-sky-800'
                          : ev.type === 'RPC'
                          ? 'bg-amber-950 text-amber-400 border border-amber-800'
                          : 'bg-purple-950 text-purple-400 border border-purple-800'
                      }`}
                    >
                      {ev.type}
                    </span>
                    <span className="text-slate-100 font-semibold">[{ev.system}]</span>
                    <span className="text-slate-300 break-words">{ev.message}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[0.68rem] text-slate-400 shrink-0">
                    <span>{ev.latencyMs}ms</span>
                    <span className="text-emerald-400 font-bold">{ev.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
