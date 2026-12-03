export type SystemCategory =
  | 'saraban'
  | 'qa_planning'
  | 'portfolio'
  | 'finance'
  | 'services'
  | 'academic'
  | 'infrastructure'
  | 'healthcare'
  | 'hr'
  | 'student_affairs';

export const SYSTEM_CATEGORY_LABELS: Record<SystemCategory, string> = {
  saraban: 'งานสารบรรณ',
  qa_planning: 'ประกันคุณภาพ & แผนกลยุทธ์',
  portfolio: 'วิทยฐานะ & ว.PA',
  finance: 'งบประมาณและการเงิน',
  services: 'สหกรณ์ & บริการ',
  academic: 'วิชาการ & ห้องสมุด / LMS',
  infrastructure: 'โครงสร้างพื้นฐาน & พัสดุ / เว็บไซต์',
  healthcare: 'ห้องพยาบาล & อนามัย',
  hr: 'บริหารงานบุคคล (HR)',
  student_affairs: 'ดูแลช่วยเหลือนักเรียน',
};

export interface SystemCardData {
  id: string;
  name: string;
  thName: string;
  category: SystemCategory;
  activeUsers: number;
  dataProcessed?: string;
  sparkline: number[];
  githubUrl: string;
  liveDemoUrl: string;
  description: string;
  thaiGovernanceDetails: string;
  keyFeatures: string[];
  version: string;
  accentColor?: 'cyan' | 'gold' | 'emerald' | 'blue';
  isHot?: boolean;
}

export type UserRole = 'DIRECTOR' | 'TEACHER' | 'ADMIN';

export interface UserProfile {
  id?: string;
  name: string;
  role: UserRole;
  roleTitle: string;
  username: string;
  department?: string;
  position?: string;
  homeroomClass?: string;
  avatarUrl?: string;
  email?: string;
  phone?: string;
  sourceTable?: 'director' | 'teacher-nikhom';
}

export interface DirectoryUser {
  id: string;
  username: string;
  name: string;
  position: string;
  department: string;
  role: UserRole;
  sourceTable: 'director' | 'teacher-nikhom';
  homeroomClass?: string;
  email?: string;
  phone?: string;
  avatarUrl?: string;
  status?: string;
}

export interface SystemSettings {
  platformTitle: string;
  platformSubtitle: string;
  schoolName: string;
  district: string;
  schoolCode: string;
  academicYear: string;
  academicYears: string[];
  semester: string;
  enableHolographicGrid: boolean;
  enableAutoSync: boolean;
  enableNotifications: boolean;
  defaultSystemsLayout: 'grid' | 'compact';
  obecLogoUrl: string;
}

export const DEFAULT_SYSTEM_SETTINGS: SystemSettings = {
  platformTitle: 'ระบบบริหารจัดการการศึกษาอัจฉริยะ',
  platformSubtitle: 'Nikhom148 Smart School System',
  schoolName: 'โรงเรียนนิคมสร้างตนเองโคกโพธิ์ มิตรภาพที่ 148',
  district: 'สำนักงานเขตพื้นที่การศึกษาประถมศึกษาปัตตานี เขต 2',
  schoolCode: '1094330058',
  academicYear: '2568',
  academicYears: ['2569', '2568', '2567', '2566'],
  semester: '1',
  enableHolographicGrid: true,
  enableAutoSync: true,
  enableNotifications: true,
  defaultSystemsLayout: 'grid',
  obecLogoUrl: '/obec-logo.png',
};

export type AppView = 'landing' | 'systems' | 'manage-systems' | 'settings' | 'auth';

export interface Contributor {
  id: string;
  name: string;
  role: string;
  avatar: string;
  badge: string;
  badgeType: 'core' | 'innovative' | 'expert' | 'lead';
  school: string;
  contributions: number;
}

export interface ForumPost {
  id: string;
  title: string;
  author: string;
  category: string;
  replies: number;
  views: number;
  timestamp: string;
  isPinned?: boolean;
}

export interface KnowledgeDoc {
  id: string;
  title: string;
  codeNumber: string;
  category: string;
  pages: number;
  fileSize: string;
  downloads: number;
  date: string;
}

export interface SupabaseStreamEvent {
  id: string;
  time: string;
  type: 'INSERT' | 'UPDATE' | 'RPC' | 'RLS_CHECK' | 'EDGE_FN';
  system: string;
  message: string;
  latencyMs: number;
  status: '200 OK' | 'MUTATED' | 'AUTHENTICATED';
}
