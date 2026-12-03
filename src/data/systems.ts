import { SystemCardData, Contributor, ForumPost, KnowledgeDoc, SupabaseStreamEvent } from '../types';

export const SYSTEMS_DATA: SystemCardData[] = [
  {
    id: 'e-sarabun',
    name: 'e sarabun System',
    thName: 'ระบบสารบรรณอิเล็กทรอนิกส์สถานศึกษา',
    category: 'saraban',
    activeUsers: 17,
    dataProcessed: '1,420 ฉบับ',
    sparkline: [12, 14, 18, 15, 22, 28, 25, 34, 30, 42],
    githubUrl: 'https://github.com/pattani2-edudev/e-sarabun-system',
    liveDemoUrl: '#demo-sarabun',
    description: 'ระบบออกเลขทะเบียนรับ-ส่งหนังสือราชการ บันทึกข้อความภายใน-ภายนอก และเกษียณหนังสืออิเล็กทรอนิกส์ตามระเบียบสำนักนายกฯ',
    thaiGovernanceDetails: 'ปฏิบัติตามระเบียบสำนักนายกรัฐมนตรีว่าด้วยงานสารบรรณ พ.ศ. 2526 และแก้ไขเพิ่มเติม (ฉบับที่ 4) พ.ศ. 2564 บันทึกรหัสพยัญชนะประจำเขต สพป.ปัตตานี เขต 2 (ศธ 04152) พร้อมระบบ E-Signature และชั้นความลับ/ความเร่งด่วน',
    keyFeatures: [
      'ออกเลขหนังสืออัตโนมัติ (ภายนอก/ภายใน/คำสั่ง/ประกาศ)',
      'ระบบเกษียณหนังสืออิเล็กทรอนิกส์ (Endorsement Chain 4 ลำดับขั้น)',
      'แนบไฟล์ PDF สแกนพร้อมประทับตราเวลาดิจิทัล (Time Stamp)',
      'เชื่อมโยงแจ้งเตือนผ่าน LINE Official & Telegram'
    ],
    version: 'v2.4.0',
    accentColor: 'cyan',
    isHot: true
  },
  {
    id: 'issqa',
    name: 'ISSQA',
    thName: 'ระบบประกันคุณภาพและแผนกลยุทธ์สถานศึกษา',
    category: 'qa_planning',
    activeUsers: 23,
    dataProcessed: '23.5k metrics',
    sparkline: [15, 18, 21, 25, 22, 30, 35, 33, 40, 48],
    githubUrl: 'https://github.com/pattani2-edudev/issqa-planning-system',
    liveDemoUrl: '#demo-issqa',
    description: 'ระบบบริหารแผนปฏิบัติการประจำปี (Action Plan) ประเมินโครงการด้วยโมเดล CIPP 4 ด้าน และสรุปรายงาน SAR อัตโนมัติตามเกณฑ์ สมศ.',
    thaiGovernanceDetails: 'รองรับการประเมินคุณภาพการศึกษาขั้นพื้นฐาน 3 มาตรฐานของ สมศ. และ สพฐ., คำนวณค่าสถิติสัมประสิทธิ์ความพึงพอใจ ค่าเฉลี่ย (Mean) ส่วนเบี่ยงเบนมาตรฐาน (S.D.) พร้อมรวบรวมหลักฐานเชิงประจักษ์',
    keyFeatures: [
      'จัดทำเล่มแผนปฏิบัติการประจำปี (แผน 4 ฝ่ายตามโครงสร้าง สพฐ.)',
      'เครื่องมือประเมินโครงการ CIPP Model (Context, Input, Process, Product)',
      'เครื่องมือรวบรวม SAR อัตโนมัติ (Automated SAR Roll-up)',
      'แดชบอร์ดแสดงผล KPI เปรียบเทียบเป้าหมายระดับเขตพื้นที่ฯ'
    ],
    version: 'v3.1.2',
    accentColor: 'cyan'
  },
  {
    id: 'kru-suwat-portfolio',
    name: 'Kru Suwat.com Portfolio',
    thName: 'ระบบแฟ้มสะสมงานและวิทยฐานะครูดิจิทัล',
    category: 'portfolio',
    activeUsers: 15,
    dataProcessed: '89 นวัตกรรม',
    sparkline: [10, 15, 12, 19, 25, 24, 30, 32, 38, 45],
    githubUrl: 'https://github.com/pattani2-edudev/kru-suwat-portfolio',
    liveDemoUrl: '#demo-portfolio',
    description: 'แพลตฟอร์มพอร์ตโฟลิโอครูมืออาชีพ รวบรวมผลงานวิจัย นวัตกรรมการสอน และแบบประเมิน ว.PA สำหรับครูในสังกัด สพป.ปัตตานี เขต 2',
    thaiGovernanceDetails: 'จัดหมวดหมู่งานตามเกณฑ์ข้อตกลงในการพัฒนางาน (PA 1/ส) ของ ก.ค.ศ. เชื่อมโยงชั่วโมงสอนสะสม ผลสัมฤทธิ์ทางการเรียนของผู้เรียน และประวัติการพัฒนาวิชาชีพ (PLC/OBEC Training)',
    keyFeatures: [
      'คลังแผนการจัดการเรียนรู้เชิงรุก (Active Learning Lesson Plans)',
      'แบบฟอร์มจัดทำเอกสาร ว.PA ออนไลน์ และหลักฐานเชิงประจักษ์',
      'ระบบแสดงผลงานนวัตกรรมการศึกษา 3 ภาษา (ไทย, มลายู, อังกฤษ)',
      'ส่งออกแฟ้มผลงานในรูปแบบเว็บไซต์และเอกสารอิเล็กทรอนิกส์'
    ],
    version: 'v2.8.5',
    accentColor: 'cyan',
    isHot: true
  },
  {
    id: 'school-budget',
    name: 'School Budget',
    thName: 'ระบบบริหารงบประมาณและการเงินสถานศึกษา',
    category: 'finance',
    activeUsers: 13,
    dataProcessed: '4.7k รายการ',
    sparkline: [8, 12, 15, 14, 20, 24, 22, 28, 35, 39],
    githubUrl: 'https://github.com/pattani2-edudev/school-budget-obec',
    liveDemoUrl: '#demo-budget',
    description: 'ระบบติดตามการเบิกจ่ายงบประมาณ 4 หมวดของ สพฐ. เงินอุดหนุนรายหัว และการคุมบัญชีจัดซื้อจัดจ้างตาม พ.ร.บ. พัสดุฯ พ.ศ. 2560',
    thaiGovernanceDetails: 'ควบคุมเงินงบประมาณแผ่นดิน (งบดำเนินงาน, งบลงทุน, งบอุดหนุน) และเงินรายได้สถานศึกษา ออกเอกสารขออนุมัติเบิกจ่าย ทะเบียนคุมเงินงบประมาณ และเตรียมข้อมูลเชื่อมต่อระบบ e-GP',
    keyFeatures: [
      'ทะเบียนคุมเงินงบประมาณแยกตามหมวดรายจ่าย สพฐ.',
      'ระบบคำนวณเงินอุดหนุนรายหัว 4 รายการพื้นฐาน',
      'ติดตามสถานะการจัดซื้อจัดจ้าง (วิธีเฉพาะเจาะจง / e-Bidding)',
      'แจ้งเตือนยอดงบประมาณคงเหลือแบบเรียลไทม์'
    ],
    version: 'v1.9.4',
    accentColor: 'cyan'
  },
  {
    id: 'school-coop',
    name: 'School Coop',
    thName: 'ระบบบริหารจัดการสหกรณ์ร้านค้าโรงเรียน',
    category: 'services',
    activeUsers: 11,
    dataProcessed: '13k รายการ',
    sparkline: [5, 9, 14, 12, 18, 22, 20, 26, 31, 36],
    githubUrl: 'https://github.com/pattani2-edudev/school-coop-pos',
    liveDemoUrl: '#demo-coop',
    description: 'ระบบขายหน้าร้าน (POS) สหกรณ์โรงเรียน ทะเบียนสมาชิกนักเรียน-ครู บัญชีหุ้นสะสม และคำนวณเงินปันผลประจำปีอัตโนมัติ',
    thaiGovernanceDetails: 'จัดทำตามระเบียบสหกรณ์โรงเรียนของกระทรวงศึกษาธิการ ส่งเสริมกิจกรรมฝึกทักษะอาชีพนักเรียน ออกใบเสร็จรับเงิน และสรุปรายงานทางบัญชีประจำวัน/ประจำเดือน',
    keyFeatures: [
      'ระบบ POS สแกนบาร์โค้ดสินค้าและตัดสต็อกสินค้าทันที',
      'จัดการบัญชีหุ้นสมาชิกนักเรียนและบุคลากร',
      'ระบบคำนวณเงินเฉลี่ยคืนและเงินปันผลประจำปี',
      'รายงานกำไร-ขาดทุน และสินค้าขายดีประจำสัปดาห์'
    ],
    version: 'v1.5.0',
    accentColor: 'cyan'
  },
  {
    id: 'school-digital-library',
    name: 'School Digital Library',
    thName: 'ระบบห้องสมุดดิจิทัลและแหล่งเรียนรู้ สพป.ปัตตานี 2',
    category: 'academic',
    activeUsers: 19,
    dataProcessed: '12.7k ทรัพยากร',
    sparkline: [12, 16, 20, 24, 22, 29, 34, 38, 41, 50],
    githubUrl: 'https://github.com/pattani2-edudev/school-digital-library',
    liveDemoUrl: '#demo-library',
    description: 'คลังทรัพยากรการเรียนรู้ E-Books สื่อการสอนมัลติมีเดีย และระบบยืม-คืนหนังสือดิจิทัล เชื่อมโยง OBEC Content Center',
    thaiGovernanceDetails: 'สอดคล้องกับมาตรฐานห้องสมุดโรงเรียน สพฐ. และนโยบายส่งเสริมนิสัยรักการอ่าน ออกรายงานสถิติการยืม-คืน สำหรับการประเมินประกันคุณภาพการศึกษา (มาตรฐานที่ 1)',
    keyFeatures: [
      'คลัง E-Books นิทานพื้นบ้านภาคใต้ และสื่อการเรียนรู้หลักสูตรแกนกลาง',
      'ระบบยืม-คืนหนังสือผ่าน QR Code สำหรับนักเรียน',
      'ระบบค้นหาอัจฉริยะตามระดับชั้นและกลุ่มสาระการเรียนรู้',
      'สถิติการอ่านสะสมพร้อมมอบเกียรติบัตรยอดนักอ่านดิจิทัล'
    ],
    version: 'v2.2.0',
    accentColor: 'cyan'
  },
  {
    id: 'school-equipment',
    name: 'School Equipment',
    thName: 'ระบบบริหารพัสดุและทะเบียนครุภัณฑ์โรงเรียน',
    category: 'infrastructure',
    activeUsers: 16,
    dataProcessed: '13.8k ชิ้น',
    sparkline: [10, 13, 17, 21, 19, 25, 30, 28, 33, 42],
    githubUrl: 'https://github.com/pattani2-edudev/school-equipment-registry',
    liveDemoUrl: '#demo-equipment',
    description: 'ระบบทะเบียนครุภัณฑ์ประจำโรงเรียน พิมพ์ป้าย QR Code ติดครุภัณฑ์ ระบบบันทึกการเบิกใช้วัสดุ และคำนวณค่าเสื่อมราคาสะสม',
    thaiGovernanceDetails: 'จัดทำตามระเบียบกระทรวงการคลังว่าด้วยการจัดซื้อจัดจ้างและการบริหารพัสดุภาครัฐ พ.ศ. 2560 หมวดการควบคุมและจำหน่ายพัสดุ พร้อมระบบตรวจสอบพัสดุประจำปี',
    keyFeatures: [
      'สร้างรหัสครุภัณฑ์และพิมพ์สติกเกอร์ QR Code ติดทรัพย์สิน',
      'สแกนตรวจนับพัสดุประจำปีผ่านสมาร์ตโฟน',
      'ระบบเบิก-จ่ายวัสดุสิ้นเปลืองแยกตามกลุ่มสาระการเรียนรู้',
      'คำนวณค่าเสื่อมราคาและสร้างรายงานจำหน่ายครุภัณฑ์ชำรุด'
    ],
    version: 'v2.0.1',
    accentColor: 'cyan'
  },
  {
    id: 'school-first-aid',
    name: 'School First Aid',
    thName: 'ระบบบริหารงานห้องพยาบาลและอนามัยโรงเรียน',
    category: 'healthcare',
    activeUsers: 26,
    dataProcessed: '3,890 เคส',
    sparkline: [14, 18, 22, 26, 25, 32, 36, 40, 45, 52],
    githubUrl: 'https://github.com/pattani2-edudev/school-first-aid-system',
    liveDemoUrl: '#demo-firstaid',
    description: 'ระบบงานอนามัยโรงเรียน คัดกรองระดับความเร่งด่วน 4 ระดับ (Triage) ระบบตรวจจับประวัติแพ้ยา (Allergy Guard) และเฝ้าระวังโรคระบาด',
    thaiGovernanceDetails: 'มาตรฐานโรงเรียนส่งเสริมสุขภาพ กรมอนามัย และ สพฐ. คุ้มครองข้อมูลสุขภาพตาม PDPA มาตรา 26 พร้อมระบบส่งต่อด่วน 1669 และแจ้งเตือนผู้ปกครองอัตโนมัติ',
    keyFeatures: [
      'คัดกรองความเร่งด่วน 4 ระดับ (วิกฤต / เร่งด่วน / กึ่งฉุกเฉิน / บริการทั่วไป)',
      'Pre-dispensing Allergy Guard ป้องกันการจ่ายยาซ้ำหรือยาที่นักเรียนแพ้',
      'ระบบควบคุมสต็อกยาสามัญประจำบ้านและเวชภัณฑ์',
      'แจ้งเตือนครูประจำชั้นและผู้ปกครองเมื่อนักเรียนนอนพักเตียงหรือส่งต่อ รพ.'
    ],
    version: 'v3.0.0',
    accentColor: 'cyan',
    isHot: true
  },
  {
    id: 'school-hr',
    name: 'School HR',
    thName: 'ระบบบริหารงานบุคคลและวันลาข้าราชการครู',
    category: 'hr',
    activeUsers: 20,
    dataProcessed: '1,280 บันทึก',
    sparkline: [11, 15, 19, 18, 24, 29, 27, 35, 39, 46],
    githubUrl: 'https://github.com/pattani2-edudev/school-hr-system',
    liveDemoUrl: '#demo-hr',
    description: 'ระบบยื่นใบลาออนไลน์ตามระเบียบสำนักนายกฯ ตรวจสอบสิทธิวันลานับเฉพาะวันทำการ ตารางเวรยาม และจัดสรรภาระงานสอนแทน',
    thaiGovernanceDetails: 'คำนวณโควตาวันลาตามรอบปีงบประมาณ สอดคล้องกับ พ.ร.บ. ข้าราชการครูฯ พ.ศ. 2547 แยกประเภทบุคลากร (ข้าราชการ, พนักงานราชการ, อัตราจ้าง) พร้อมระบบเสนอความเห็นและอนุมัติทางอิเล็กทรอนิกส์',
    keyFeatures: [
      'ยื่นใบลาออนไลน์ (ลาป่วย, ลากิจ, ลาพักผ่อน, ไปราชการ)',
      'อัลกอริทึมคำนวณวันทำการอัตโนมัติ (ไม่หักวันหยุดเสาร์-อาทิตย์และนักขัตฤกษ์)',
      'ระบบมอบหมายครูสอนแทนพร้อมบันทึกเป็นประวัติราชการ',
      'สรุปสถิติวันลาสำหรับประเมินเลื่อนขั้นเงินเดือนรอบ 1 เม.ย. และ 1 ต.ค.'
    ],
    version: 'v2.5.3',
    accentColor: 'cyan'
  },
  {
    id: 'school-lms',
    name: 'School LMS',
    thName: 'ระบบจัดการเรียนรู้ออนไลน์สถานศึกษา (LMS)',
    category: 'academic',
    activeUsers: 28,
    dataProcessed: '23.7k กิจกรรม',
    sparkline: [18, 22, 28, 25, 33, 40, 38, 47, 53, 62],
    githubUrl: 'https://github.com/pattani2-edudev/school-lms-platform',
    liveDemoUrl: '#demo-lms',
    description: 'ระบบสร้างรายวิชา ห้องเรียนออนไลน์ จัดการบทเรียน ส่งการบ้าน คลังข้อสอบอัตโนมัติ และระบบบันทึกเวลาเรียนดิจิทัล',
    thaiGovernanceDetails: 'รองรับการจัดทำแผนบูรณาการ Active Learning ตามหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ปรับปรุง 2560) พร้อมเครื่องมือวัดและประเมินผลตามตัวชี้วัด',
    keyFeatures: [
      'ห้องเรียนดิจิทัลรองรับคลิปวิดีโอ ใบความรู้ และแบบฝึกหัดโต้ตอบ',
      'คลังข้อสอบมาตรฐาน สพฐ. พร้อมระบบสุ่มข้อสอบและตรวจคำตอบอัตโนมัติ',
      'เช็คชื่อการเข้าเรียนออนไลน์และแจ้งเตือนนักเรียนที่ไม่ส่งงาน',
      'แดชบอร์ดคะแนนเก็บและสมุดประเมินผล ปพ.5 ดิจิทัล'
    ],
    version: 'v3.2.0',
    accentColor: 'cyan',
    isHot: true
  },
  {
    id: 'school-website-platform',
    name: 'School Website Platform',
    thName: 'ระบบเว็บไซต์โรงเรียนมาตรฐาน สพฐ. & ITA',
    category: 'infrastructure',
    activeUsers: 25,
    dataProcessed: '15.2k เพจวิว',
    sparkline: [13, 17, 21, 25, 24, 30, 35, 39, 44, 55],
    githubUrl: 'https://github.com/pattani2-edudev/school-website-template',
    liveDemoUrl: '#demo-webplatform',
    description: 'แพลตฟอร์มเว็บไซต์โรงเรียนสำเร็จรูป ออกแบบตามเกณฑ์การประเมินคุณธรรมและความโปร่งใส (OIT / ITA สถานศึกษา)',
    thaiGovernanceDetails: 'รองรับเกณฑ์ OIT 43 ตัวชี้วัดของ ป.ป.ช. และ สพฐ. โครงสร้างเมนูมาตรฐาน: ข้อมูลพื้นฐาน, ข่าวประชาสัมพันธ์, ข้อมูลการจัดซื้อจัดจ้าง, มาตรการส่งเสริมความโปร่งใส',
    keyFeatures: [
      'เทมเพลตเว็บไซต์โรงเรียนยุคใหม่ รองรับทั้งมือถือและแท็บเล็ต',
      'ระบบจัดการเนื้อหา (CMS) ใช้งานง่ายสำหรับครูธุรการและครูคอมพิวเตอร์',
      'หมวดหมู่เอกสารเผยแพร่งาน ITA พร้อมระบบตรวจสอบความสมบูรณ์',
      'ระบบช่องทางรับฟังความคิดเห็นและเรื่องร้องเรียนทุจริต'
    ],
    version: 'v2.1.0',
    accentColor: 'cyan'
  },
  {
    id: 'student-care-and-support',
    name: 'Student Care and Support',
    thName: 'ระบบการดูแลช่วยเหลือนักเรียน 5 ขั้นตอน',
    category: 'student_affairs',
    activeUsers: 47,
    dataProcessed: '10.5k ประเมิน',
    sparkline: [22, 29, 35, 34, 43, 50, 48, 59, 68, 76],
    githubUrl: 'https://github.com/pattani2-edudev/student-care-support',
    liveDemoUrl: '#demo-studentcare',
    description: 'ระบบบันทึกระเบียนสะสม คัดกรองนักเรียนด้วยแบบประเมิน SDQ 3 ด้าน ระบบเยี่ยมบ้านออนไลน์พร้อมพิกัด GPS และระบบส่งต่อไปยังผู้เชี่ยวชาญ',
    thaiGovernanceDetails: 'ขับเคลื่อนตามคู่มือระบบดูแลช่วยเหลือนักเรียนของ สพฐ. จัดกลุ่มนักเรียน 3 กลุ่ม (กลุ่มปกติ, กลุ่มเสี่ยง, กลุ่มมีปัญหา) ปฏิบัติตามมาตรฐานความปลอดภัยของสถานศึกษา (MOE Safety Center)',
    keyFeatures: [
      'แบบประเมิน SDQ ออนไลน์ 3 ด้าน (ฉบับครู, ผู้ปกครอง, และนักเรียน)',
      'คัดกรอง 3 กลุ่มอัตโนมัติ (ปกติ / เสี่ยง / มีปัญหา) พร้อมกราฟสรุปรายห้อง',
      'ระบบบันทึกการเยี่ยมบ้านออนไลน์ ปักหมุด GPS และแนบภาพถ่าย',
      'ระบบส่งต่อภายใน (ครูแนะแนว/ห้องพยาบาล) และส่งต่อภายนอก (รพ./สหวิชาชีพ)'
    ],
    version: 'v3.4.1',
    accentColor: 'cyan',
    isHot: true
  }
];

export const CONTRIBUTORS: Contributor[] = [
  {
    id: 'suwat',
    name: 'Kru Suwat',
    role: 'Lead Architect & EdTech Innovator',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=face',
    badge: 'Core Contributor',
    badgeType: 'core',
    school: 'สพป.ปัตตานี เขต 2',
    contributions: 142
  },
  {
    id: 'anwarr',
    name: 'Anwarr Rahman',
    role: 'Full-Stack Developer (Next.js & Supabase)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face',
    badge: 'Core Contributor',
    badgeType: 'core',
    school: 'ร.ร.บ้านนาประดู่',
    contributions: 98
  },
  {
    id: 'fatimah',
    name: 'Fatimah Yusoh',
    role: 'UX Designer & Frontend Dev',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face',
    badge: 'Core Contributor',
    badgeType: 'core',
    school: 'ร.ร.บ้านโคกโพธิ์',
    contributions: 87
  },
  {
    id: 'ibrahim',
    name: 'Ibrahim Samoh',
    role: 'DevOps & Cloud Specialist',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face',
    badge: 'Innovative Teacher',
    badgeType: 'innovative',
    school: 'ร.ร.บ้านมะกรูด',
    contributions: 64
  },
  {
    id: 'nurin',
    name: 'Nurin Hayeedoloh',
    role: 'QA & Educational Governance',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face',
    badge: 'Innovative Teacher',
    badgeType: 'innovative',
    school: 'ร.ร.บ้านป่าบอน',
    contributions: 53
  }
];

export const FORUM_POSTS: ForumPost[] = [
  {
    id: 'fp-1',
    title: 'แนวทางการตั้งค่า Row Level Security (RLS) แยกสิทธิ์รายโรงเรียนใน Supabase',
    author: 'Kru Suwat',
    category: 'Backend & Security',
    replies: 18,
    views: 342,
    timestamp: '2 ชม. ที่แล้ว',
    isPinned: true
  },
  {
    id: 'fp-2',
    title: 'แจกโค้ดส่วนประกอบฟอร์มแบบประเมิน SDQ ฉบับ 25 ข้อ สำหรับ React + Tailwind',
    author: 'Fatimah Yusoh',
    category: 'Frontend & UI',
    replies: 24,
    views: 520,
    timestamp: '5 ชม. ที่แล้ว'
  },
  {
    id: 'fp-3',
    title: 'วิธีเชื่อมต่อ GitHub Webhook อัปเดตหนังสือเวียนราชการขึ้นหน้าพอร์ทัลอัตโนมัติ',
    author: 'Anwarr Rahman',
    category: 'DevOps & API',
    replies: 12,
    views: 290,
    timestamp: '1 วันที่แล้ว'
  }
];

export const KNOWLEDGE_DOCS: KnowledgeDoc[] = [
  {
    id: 'kd-1',
    title: 'ระเบียบสำนักนายกฯ ว่าด้วยงานสารบรรณ พ.ศ. 2526 และฉบับที่ 4 (พ.ศ. 2564)',
    codeNumber: 'ศธ 04152/คู่มือ-01',
    category: 'งานสารบรรณ',
    pages: 48,
    fileSize: '2.4 MB',
    downloads: 412,
    date: '12 ก.ย. 2569'
  },
  {
    id: 'kd-2',
    title: 'คู่มือการคัดกรองและการดำเนินงานระบบดูแลช่วยเหลือนักเรียน 5 ขั้นตอน สพฐ.',
    codeNumber: 'สพฐ.-สสน-2567',
    category: 'กิจการนักเรียน',
    pages: 112,
    fileSize: '5.8 MB',
    downloads: 735,
    date: '08 ก.ย. 2569'
  },
  {
    id: 'kd-3',
    title: 'แนวทางการจัดซื้อจัดจ้างและการบริหารพัสดุภาครัฐสำหรับสถานศึกษาขนาดเล็ก-กลาง',
    codeNumber: 'กค (กวจ) 0405.2',
    category: 'งานงบประมาณ',
    pages: 64,
    fileSize: '3.1 MB',
    downloads: 389,
    date: '02 ก.ย. 2569'
  }
];

export const INITIAL_STREAM_EVENTS: SupabaseStreamEvent[] = [
  {
    id: 'ev-1',
    time: '11:15:02',
    type: 'INSERT',
    system: 'Student Care',
    message: 'SDQ record saved for student id 1094000344 (Class P.5/1)',
    latencyMs: 14,
    status: '200 OK'
  },
  {
    id: 'ev-2',
    time: '11:15:08',
    type: 'RLS_CHECK',
    system: 'e sarabun',
    message: 'Tenant RLS check passed: school_id: 1094002 verified',
    latencyMs: 8,
    status: 'AUTHENTICATED'
  },
  {
    id: 'ev-3',
    time: '11:15:15',
    type: 'RPC',
    system: 'ISSQA',
    message: 'calculate_cipp_mean_scores() executed successfully',
    latencyMs: 22,
    status: 'MUTATED'
  },
  {
    id: 'ev-4',
    time: '11:15:21',
    type: 'EDGE_FN',
    system: 'School First Aid',
    message: 'Allergy guard verified: No penicillin cross-reaction found',
    latencyMs: 12,
    status: '200 OK'
  }
];
