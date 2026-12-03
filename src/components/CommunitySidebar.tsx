import React, { useState } from 'react';
import { MessageSquare, BookOpen, Trophy, Award, Sparkles, ChevronRight, X } from 'lucide-react';
import { CONTRIBUTORS, FORUM_POSTS, KNOWLEDGE_DOCS } from '../data/systems';

export const CommunitySidebar: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'forum' | 'knowledge' | null>(null);

  return (
    <>
      <aside className="w-full lg:w-72 flex-shrink-0 space-y-5">
        {/* Main Glass Panel */}
        <div className="glass-panel rounded-2xl p-5 text-slate-800 dark:text-slate-100 shadow-xl">
          {/* 1. Community Features Header */}
          <div className="mb-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-500" />
              Community Features
            </h3>
          </div>

          {/* Feature Links */}
          <div className="space-y-3 mb-6">
            {/* Discussion Forum */}
            <button
              onClick={() => setActiveModal('forum')}
              className="w-full text-left p-3 rounded-xl bg-white/80 dark:bg-slate-800/85 hover:bg-white dark:hover:bg-slate-700/90 border border-slate-200/80 dark:border-slate-600/80 hover:border-sky-300 dark:hover:border-sky-400 transition-all group shadow-sm flex items-start gap-3 cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-sky-50 dark:bg-sky-900/80 text-sky-600 dark:text-sky-300 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">
                    Discussion Forum
                  </h4>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-300 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-[0.72rem] text-slate-500 dark:text-slate-200 mt-0.5 leading-snug">
                  แลกเปลี่ยนแนวทางการพัฒนา EdTech และโค้ดสำหรับครู
                </p>
              </div>
            </button>

            {/* Knowledge Base */}
            <button
              onClick={() => setActiveModal('knowledge')}
              className="w-full text-left p-3 rounded-xl bg-white/80 dark:bg-slate-800/85 hover:bg-white dark:hover:bg-slate-700/90 border border-slate-200/80 dark:border-slate-600/80 hover:border-sky-300 dark:hover:border-sky-400 transition-all group shadow-sm flex items-start gap-3 cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-900/80 text-amber-600 dark:text-amber-300 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                <BookOpen className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors">
                    Knowledge Base
                  </h4>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-300 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-[0.72rem] text-slate-500 dark:text-slate-200 mt-0.5 leading-snug">
                  ระเบียบสารบรรณ, จัดซื้อพัสดุ สพฐ. และคู่มือ SDQ
                </p>
              </div>
            </button>
          </div>

          {/* 2. Contributor Leaderboard */}
          <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-amber-500" />
                Contributor Leaderboard
              </h3>
              <span className="text-[0.68rem] bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 font-semibold px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
                Top Devs
              </span>
            </div>

            <div className="space-y-2.5">
              {CONTRIBUTORS.map((contributor) => (
                <div
                  key={contributor.id}
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-white/90 dark:hover:bg-slate-800/70 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={contributor.avatar}
                      alt={contributor.name}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-sky-300 flex-shrink-0"
                    />
                    <div className="truncate">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-white truncate">
                        {contributor.name}
                      </h4>
                      <p className="text-[0.65rem] text-slate-500 dark:text-slate-400 truncate">
                        {contributor.school}
                      </p>
                    </div>
                  </div>

                  <div className="flex-shrink-0 pl-2">
                    {contributor.badgeType === 'core' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.65rem] font-medium bg-slate-800 text-amber-300 shadow-sm border border-slate-700">
                        <Award className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                        Core
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.65rem] font-medium bg-slate-800 text-sky-300 shadow-sm border border-slate-700">
                        <Sparkles className="w-2.5 h-2.5 text-sky-400" />
                        Innovator
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-2.5 rounded-xl bg-sky-50/70 dark:bg-sky-950/50 border border-sky-100 dark:border-sky-800/70 flex items-center justify-between text-[0.7rem] text-sky-800 dark:text-sky-300">
              <span>ครูนักพัฒนาในเครือข่าย</span>
              <span className="font-bold font-mono">128 ท่าน</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Discussion Forum Modal */}
      {activeModal === 'forum' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Discussion Forum (กระดานสนทนานักพัฒนาครู)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Nikhom148 Smart School System Community
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 my-4 max-h-[60vh] overflow-y-auto pr-1">
              {FORUM_POSTS.map((post) => (
                <div key={post.id} className="py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 px-3 rounded-lg transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    {post.isPinned && (
                      <span className="px-2 py-0.5 rounded text-[0.65rem] font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                        PINNED
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded text-[0.65rem] font-medium bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                      {post.category}
                    </span>
                    <span className="text-xs text-slate-400">{post.timestamp}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 cursor-pointer">
                    {post.title}
                  </h4>
                  <div className="flex items-center gap-4 mt-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>โดย: <strong className="text-slate-700 dark:text-slate-200">{post.author}</strong></span>
                    <span>💬 {post.replies} ตอบกลับ</span>
                    <span>👁️ {post.views} ผู้เข้าชม</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-sm cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Knowledge Base Modal */}
      {activeModal === 'knowledge' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Knowledge Base (คลังระเบียบและคู่มือมาตรฐาน สพฐ.)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    เอกสารราชการและสถาปัตยกรรมระบบการศึกษา
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 my-4 max-h-[60vh] overflow-y-auto pr-1">
              {KNOWLEDGE_DOCS.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-amber-400 bg-slate-50/50 dark:bg-slate-950/60 transition-all flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-[0.68rem] font-mono px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 font-bold">
                      {doc.codeNumber}
                    </span>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white">
                      {doc.title}
                    </h4>
                    <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span>หมวด: {doc.category}</span>
                      <span>• {doc.pages} หน้า</span>
                      <span>• {doc.fileSize}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => alert(`เริ่มดาวน์โหลด: ${doc.title}`)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white shadow-sm flex-shrink-0 cursor-pointer"
                  >
                    ดาวน์โหลด PDF
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-900 rounded-lg shadow-sm cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
