# ระบบบริหารจัดการการศึกษาอัจฉริยะ Nikhom148 Smart School System

> **ระบบบริหารจัดการการศึกษาอัจฉริยะ โรงเรียนนิคมสร้างตนเองโคกโพธิ์ มิตรภาพที่ 148 (สพป.ปัตตานี เขต 2)**  
> แพลตฟอร์มศูนย์รวมระบบดิจิทัลทางการศึกษา 12 ระบบ พร้อมระบบยืนยันตัวตนผ่านตาราง `teacher-nikhom` และ `director`, โหมดสว่าง/มืด (Dark/Light Mode), หน้าการตั้งค่าระบบ และการจัดการระบบงาน (เพิ่ม/ลบ/แก้ไข) ขับเคลื่อนด้วย Supabase Real-time BaaS

---

## 🏛️ สถาปัตยกรรมระบบทั้ง 12 ระบบ (12 Core Systems)

1. **e sarabun System**: ระบบสารบรรณอิเล็กทรอนิกส์สถานศึกษา (ออกเลขทะเบียน, เกษียณหนังสือตามระเบียบสำนักนายกฯ)
2. **ISSQA**: ระบบประกันคุณภาพและแผนกลยุทธ์ (CIPP Model 4 ด้าน, รายงาน SAR 3 มาตรฐาน สมศ.)
3. **Kru Suwat.com Portfolio**: ระบบแฟ้มสะสมงานและวิทยฐานะครูดิจิทัล (ว.PA, ประวัติ ก.พ.7)
4. **School Budget**: ระบบบริหารงบประมาณ สพฐ. 4 หมวดรายจ่าย และทะเบียนจัดซื้อจัดจ้าง e-GP
5. **School Coop**: ระบบบริหารจัดการสหกรณ์ร้านค้าโรงเรียน (POS, สมาชิก, ปันผล)
6. **School Digital Library**: ระบบห้องสมุดดิจิทัลและแหล่งเรียนรู้ E-Books
7. **School Equipment**: ระบบบริหารพัสดุและทะเบียนครุภัณฑ์โรงเรียน พิมพ์ QR Code ติดทรัพย์สิน
8. **School First Aid**: ระบบบริหารงานห้องพยาบาล คัดกรอง Triage 4 ระดับ, Pre-dispensing Allergy Guard
9. **School HR**: ระบบบริหารงานบุคคล วันลาข้าราชการครูคำนวณวันทำการ และจัดภาระงานสอนแทน
10. **School LMS**: ระบบจัดการเรียนรู้ออนไลน์ คอร์สเรียน คลังข้อสอบ และ ปพ.5 ดิจิทัล
11. **School Website Platform**: ระบบเว็บไซต์โรงเรียนมาตรฐาน สพฐ. ตามเกณฑ์ ITA & OIT
12. **Student Care and Support**: ระบบการดูแลช่วยเหลือนักเรียน 5 ขั้นตอน (คัดกรอง SDQ 3 กลุ่ม, เยี่ยมบ้าน GPS)

---

## 🛠️ Stack & Infrastructure

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons
- **Animation & Visuals**: HTML5 Canvas Particle & Holographic Physics Engine, 3D Perspective Tilt Cards
- **Backend as a Service**: Supabase (PostgreSQL 16, Row Level Security - RLS, Edge Functions, WebSocket Realtime Channel)
- **Deployment**: Vercel / Cloudflare Pages / Docker Container (Nginx Alpine)

---

## 🚀 Quickstart

```bash
# ติดตั้ง dependencies
npm install

# รัน Development Server
npm run dev

# บิลด์สำหรับ Production
npm run build
```
