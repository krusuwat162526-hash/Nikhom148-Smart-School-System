import React, { useState } from 'react';
import { 
  Star, 
  Quote, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Building2, 
  GraduationCap, 
  Award,
  HelpCircle,
  MessageSquare
} from 'lucide-react';

interface SocialProofAndFaqProps {
  onOpenRegister: () => void;
  onOpenAuth: (role?: string) => void;
}

export const SocialProofAndFaq: React.FC<SocialProofAndFaqProps> = ({
  onOpenRegister,
  onOpenAuth
}) => {
  const [activeRoleFilter, setActiveRoleFilter] = useState<'all' | 'director' | 'teacher' | 'supervisor' | 'clerk'>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Partners & Institutions
  const partners = [
    { name: 'สพป.ปัตตานี เขต 2', desc: 'หน่วยงานต้นสังกัดหลัก' },
    { name: 'สพฐ. (OBEC)', desc: 'มาตรฐานการศึกษาขั้นพื้นฐาน' },
    { name: 'ก.ค.ศ. (OTEPC)', desc: 'เกณฑ์การประเมิน ว.PA' },
    { name: 'สมศ. (ONESQA)', desc: 'มาตรฐานประกันคุณภาพการศึกษา' },
    { name: 'ศอ.บต. (SBPAC)', desc: 'โครงการประชารัฐจังหวัดชายแดนใต้' },
    { name: 'ธ.ก.ส. (BAAC)', desc: 'ธนาคารโรงเรียน & ยุวเกษตรกร' }
  ];

  // Testimonials Data
  const testimonials = [
    {
      id: 1,
      name: 'นายสมเกียรติ สิทธิโรจน์',
      role: 'director',
      roleLabel: 'ผู้อำนวยการสถานศึกษา',
      school: 'โรงเรียนชุมชนบ้านโคกโพธิ์',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=face',
      rating: 5,
      quote: 'ระบบ e-Sarabun และ ISSQA ช่วยให้การบริหารสถานศึกษารวดเร็วขึ้นมาก เกษียณหนังสือได้จากทุกที่ และที่สำคัญคือเล่มรายงาน SAR พร้อมส่งตรวจ สมศ. ได้ทันทีโดยไม่ต้องเร่งทำเอกสารช่วงท้ายเทอม'
    },
    {
      id: 2,
      name: 'นางสาวฟาตีมะห์ บือราเฮง',
      role: 'teacher',
      roleLabel: 'ครูชำนาญการพิเศษ (คศ.3)',
      school: 'โรงเรียนบ้านนาประดู่',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face',
      rating: 5,
      quote: 'ระบบ ว.PA Assistant และ Student Care ทำให้ครูมีเวลาให้กับนักเรียนเต็มที่ การคัดกรอง SDQ และบันทึกเยี่ยมบ้าน GPS ทำได้ง่ายผ่านมือถือ ระบบจัดหมวดหมู่ 15 ตัวชี้วัดให้อัตโนมัติ ประทับใจมากค่ะ'
    },
    {
      id: 3,
      name: 'ดร.อับดุลเลาะ มะลี',
      role: 'supervisor',
      roleLabel: 'ศึกษานิเทศก์ชำนาญการพิเศษ',
      school: 'กลุ่มนิเทศ ติดตามฯ สพป.ปัตตานี เขต 2',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face',
      rating: 5,
      quote: 'ระบบบริหารจัดการการศึกษาอัจฉริยะ Nikhom148 Smart School System เป็นก้าวสำคัญในการยกระดับคุณภาพการศึกษาด้วย Big Data เราสามารถติดตามสถานะการจัดการศึกษาได้อย่างโปร่งใส แม่นยำ และตรงตามมาตรฐาน สพฐ.'
    },
    {
      id: 4,
      name: 'นางสาวนูรียา มะยูโซ๊ะ',
      role: 'clerk',
      roleLabel: 'เจ้าหน้าที่ธุรการสถานศึกษา',
      school: 'โรงเรียนนิคมสร้างตนเองโคกโพธิ์ฯ',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=face',
      rating: 5,
      quote: 'การออกเลขหนังสือราชการและคุมทะเบียนครุภัณฑ์ผ่าน QR Code ไม่เคยง่ายขนาดนี้มาก่อน ลดข้อผิดพลาดเรื่องเลขซ้ำ และไม่ต้องค้นหาแฟ้มเอกสารกระดาษให้เสียเวลาอีกต่อไป'
    }
  ];

  const filteredTestimonials = activeRoleFilter === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.role === activeRoleFilter);

  // FAQ Items
  const faqs = [
    {
      q: 'ความปลอดภัยของข้อมูลสถานศึกษาและข้อมูลนักเรียนได้รับการดูแลอย่างไร?',
      a: 'ระบบใช้สถาปัตยกรรมความปลอดภัยระดับ Cloud Enterprise พร้อม PostgreSQL Row Level Security (RLS) ซึ่งแยกสิทธิ์การเข้าถึงข้อมูลรายโรงเรียนอย่างเด็ดขาด ข้อมูลสุขภาพ ข้อมูลการเงิน และข้อมูลส่วนบุคคลของนักเรียนและครูได้รับการปกป้องตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) อย่างเคร่งครัด'
    },
    {
      q: 'การสมัครเข้าใช้งานระบบมีขั้นตอนอย่างไร และต้องรอการอนุมัติจากใคร?',
      a: 'ผู้ใช้งานสามารถกรอกแบบฟอร์มสมัครสมาชิก เลือกสังกัดสถานศึกษาและตำแหน่งหน้าที่ เมื่อส่งคำขอแล้ว ระบบจะจัดส่งคำขอไปยัง ผู้ดูแลระบบประจำ สพป.ปัตตานี เขต 2 (District Admin) เพื่อตรวจสอบความถูกต้องของข้อมูลและเอกสารคำสั่งแต่งตั้ง เมื่อได้รับการอนุมัติแล้ว ระบบจะเปิดสิทธิ์การใช้งานทันที'
    },
    {
      q: 'โรงเรียนขนาดเล็กที่มีครูและบุคลากรจำนวนจำกัดสามารถใช้งานได้หรือไม่?',
      a: 'ระบบได้รับการออกแบบมาเป็นพิเศษเพื่อให้รองรับโรงเรียนทุกขนาด โดยเฉพาะโรงเรียนขนาดเล็กที่มีภาระงานเอกสารซ้ำซ้อน ระบบจะช่วยลดขั้นตอนงานสารบรรณ งานพัสดุ และงานประเมินผล ทำให้ครู 1 คนสามารถจัดการงานธุรการได้รวดเร็วขึ้นถึง 85%'
    },
    {
      q: 'สามารถส่งออกเอกสารไปใช้ในการประเมิน ว.PA และ สมศ. ได้จริงหรือไม่?',
      a: 'สามารถส่งออกได้จริง 100% เล่มรายงาน SAR และแบบประเมิน ว.PA 1/ส ถูกจัดรูปแบบตามโครงสร้างมาตรฐานของ ก.ค.ศ. และ สมศ. พร้อมประทับตราเวลาดิจิทัล (Digital Time Stamp) และลายมือชื่ออิเล็กทรอนิกส์ที่สามารถนำไปใช้ยื่นประเมินได้ทันที'
    },
    {
      q: 'ต้องติดตั้งโปรแกรมหรือเซิร์ฟเวอร์เพิ่มเติมที่โรงเรียนหรือไม่?',
      a: 'ไม่ต้องติดตั้งโปรแกรมหรือจัดซื้อเซิร์ฟเวอร์ใด ๆ ทั้งสิ้น ระบบทำงานบนระบบคลาวด์แบบ Web Application รองรับการใช้งานผ่านเว็บบราวเซอร์บนคอมพิวเตอร์ แท็บเล็ต และสมาร์ตโฟนทุกระบบปฏิบัติการ (iOS, Android, Windows, macOS)'
    }
  ];

  return (
    <section className="py-16 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* 1. Partners & Trust Bar */}
        <div className="mb-20 text-center">
          <p className="text-xs uppercase font-bold text-slate-500 dark:text-slate-200 tracking-widest mb-6">
            สอดคล้องตามมาตรฐานและเชื่อมโยงนโยบายการศึกษาระดับชาติ
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {partners.map((partner, idx) => (
              <div 
                key={idx}
                className="p-3.5 rounded-2xl bg-white/80 dark:bg-slate-800/85 border border-slate-200 dark:border-slate-600/80 text-center flex flex-col justify-center items-center hover:border-sky-400 transition-colors"
              >
                <span className="text-xs font-bold text-slate-800 dark:text-white">{partner.name}</span>
                <span className="text-[0.65rem] text-slate-500 dark:text-slate-300 mt-0.5">{partner.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Testimonials Showcase */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-300 dark:border-sky-400/30 text-sky-700 dark:text-sky-400 text-xs font-semibold mb-3">
              <Star className="w-3.5 h-3.5 fill-sky-500 dark:fill-sky-400" />
              <span>USER VOICES & TESTIMONIALS</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              เสียงยืนยันจากผู้บริหารและครูผู้ใช้งานจริง
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 font-sarabun mt-2">
              จากผู้บริหารสถานศึกษา ศึกษานิเทศก์ และครูในสังกัด สพป.ปัตตานี เขต 2
            </p>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              {[
                { id: 'all', label: 'ทั้งหมด' },
                { id: 'director', label: 'ผู้บริหารสถานศึกษา' },
                { id: 'teacher', label: 'ครูผู้สอน / PA' },
                { id: 'supervisor', label: 'ศึกษานิเทศก์' },
                { id: 'clerk', label: 'เจ้าหน้าที่ธุรการ' },
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveRoleFilter(filter.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    activeRoleFilter === filter.id
                      ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                      : 'bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Testimonial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTestimonials.map((item) => (
              <div
                key={item.id}
                className="glass-panel-dark rounded-3xl p-6 border border-slate-200 dark:border-slate-800/90 flex flex-col justify-between glass-card-hover relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-sky-500/30" />
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-200 font-sarabun leading-relaxed mb-6">
                    "{item.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-sky-400/50 flex-shrink-0"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                      {item.name}
                    </h4>
                    <p className="text-xs text-sky-600 dark:text-sky-300 font-medium">
                      {item.roleLabel}
                    </p>
                    <p className="text-[0.7rem] text-slate-500 dark:text-slate-400">
                      {item.school}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. FAQ Accordion */}
        <div className="mb-20 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-300 dark:border-sky-400/30 text-sky-700 dark:text-sky-400 text-xs font-semibold mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              คำถามที่พบบ่อยเกี่ยวกับการใช้งานระบบ
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/90 dark:bg-slate-800/85 border border-slate-200 dark:border-slate-600/80 overflow-hidden transition-all shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-800 dark:text-white hover:text-sky-600 dark:hover:text-sky-300 transition-colors text-sm sm:text-base cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-sky-500 dark:text-sky-400 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500 dark:text-slate-300 flex-shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-200 font-sarabun leading-relaxed border-t border-slate-100 dark:border-slate-700 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Ultimate High-Conversion CTA Banner */}
        <div className="glass-panel-glow rounded-3xl p-8 sm:p-12 border border-sky-400/40 text-center relative overflow-hidden shadow-2xl">
          
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 inline-block">
              Nikhom148 Smart School System • Smart Cloud Platform
            </span>

            <h3 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              พร้อมยกระดับสถานศึกษาของคุณสู่ระบบอัจฉริยะแล้วหรือยัง?
            </h3>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-sarabun leading-relaxed">
              ร่วมขับเคลื่อนการศึกษาดิจิทัลกับ ระบบบริหารจัดการการศึกษาอัจฉริยะ Nikhom148 Smart School System เข้าสู่ระบบด้วยบัญชี teacher-nikhom หรือ director ได้ทันที
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={onOpenRegister}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl glow-cyan-btn text-white font-bold text-base flex items-center justify-center gap-3 shadow-xl transition-all group cursor-pointer"
              >
                <span>สมัครสมาชิกเพื่อรับการอนุมัติ</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onOpenAuth()}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-base border border-purple-500 shadow-md transition-all cursor-pointer"
              >
                เข้าสู่ระบบสำหรับสมาชิกเดิม
              </button>
            </div>

            <div className="flex items-center justify-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-2">
              <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4" /> โรงเรียนนิคมสร้างตนเองโคกโพธิ์ มิตรภาพที่ 148
              </span>
              <span>•</span>
              <span>มาตรฐานความปลอดภัย PDPA 100%</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
