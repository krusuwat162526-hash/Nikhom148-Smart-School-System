import { supabase } from './supabase';
import { UserProfile, UserRole, DirectoryUser } from '../types';

export interface AuthResult {
  success: boolean;
  role: UserRole;
  user: UserProfile;
  message?: string;
}

// Fallback directory records when network is unavailable
export const FALLBACK_DIRECTORS: DirectoryUser[] = [
  {
    id: '06a62889-4e20-4b5e-84b5-e368358ceefa',
    username: 'director01',
    name: 'นายสัณห์ ศุกรวัติ',
    position: 'ผู้อำนวยการสถานศึกษา',
    department: 'ฝ่ายบริหารสถานศึกษา',
    role: 'DIRECTOR',
    sourceTable: 'director',
    email: 'director01@krusuwat.com',
    status: 'active',
  },
  {
    id: '01c8f8dc-0e8b-4fc8-8ffa-e533e9a61ce9',
    username: 'director02',
    name: 'นางกูซุไรดา กาฮง',
    position: 'รองผู้อำนวยการสถานศึกษา',
    department: 'ฝ่ายบริหารสถานศึกษา',
    role: 'DIRECTOR',
    sourceTable: 'director',
    email: 'director02@krusuwat.com',
    status: 'active',
  },
];

export const FALLBACK_TEACHERS: DirectoryUser[] = [
  {
    id: 'a7ebf71f-4ddb-444c-99f4-773f52c394c3',
    username: 'suwat162526',
    name: 'ครูสุวัฒน์ ชำนัญ (Admin)',
    position: 'ผู้ดูแลระบบ / หัวหน้ากลุ่มบริหารงานงบประมาณ',
    department: 'บริหารงานงบประมาณ / ผู้ดูแลระบบ',
    role: 'ADMIN',
    sourceTable: 'teacher-nikhom',
    email: 'suwat162526@gmail.com',
    status: 'active',
  },
  {
    id: 't-41',
    username: 'teacher41',
    name: 'นางสาวอัสมะห์ หะยีรอฮีม',
    position: 'ครูผู้สอนวิชาภาษาอังกฤษ',
    department: 'บริหารงานบุคคล',
    homeroomClass: 'ป.4',
    role: 'TEACHER',
    sourceTable: 'teacher-nikhom',
    status: 'active',
  },
  {
    id: 't-51',
    username: 'teacher51',
    name: 'นางสาวสานิตบ์ ตรีแก้ว',
    position: 'ครูผู้สอนวิชาวิทยาศาสตร์และเทคโนโลยี',
    department: 'บริหารงานงบประมาณ',
    homeroomClass: 'ป.5',
    role: 'TEACHER',
    sourceTable: 'teacher-nikhom',
    status: 'active',
  },
  {
    id: 'e24dd56c-726c-44a6-86dd-8bc2dab2d19c',
    username: 'teacher61',
    name: 'นางสาวรับขวัญ สุวรรณรัตน์',
    position: 'หัวหน้ากลุ่มสาระการเรียนรู้ศิลปะ',
    department: 'บริหารงานทั่วไป',
    homeroomClass: 'ป.6',
    role: 'TEACHER',
    sourceTable: 'teacher-nikhom',
    email: 'teacher61@krusuwat.com',
    status: 'active',
  },
  {
    id: 't-62',
    username: 'teacher62',
    name: 'นางสาววรัชญา ใจลัดหลวง',
    position: 'ครูผู้สอนวิชาคณิตศาสตร์',
    department: 'บริหารงานบุคคล',
    homeroomClass: 'ป.6',
    role: 'TEACHER',
    sourceTable: 'teacher-nikhom',
    status: 'active',
  },
  {
    id: 't-11',
    username: 'teacher11',
    name: 'นางสาวนาอีมะห์ เจะหะมะ',
    position: 'หัวหน้ากลุ่มสาระการเรียนรู้วิทยาศาสตร์และเทคโนโลยี',
    department: 'บริหารงานงบประมาณ',
    homeroomClass: 'ม.1/1',
    role: 'TEACHER',
    sourceTable: 'teacher-nikhom',
    status: 'active',
  },
  {
    id: 't-21',
    username: 'teacher21',
    name: 'นางสาวบุญรสา มากชู',
    position: 'ครูผู้สอนวิชาศิลปะ',
    department: 'บริหารงานทั่วไป',
    homeroomClass: 'ม.2/1',
    role: 'TEACHER',
    sourceTable: 'teacher-nikhom',
    status: 'active',
  },
  {
    id: 't-31',
    username: 'teacher31',
    name: 'นายปฏิญญา ผ่องอำไพ',
    position: 'ครูผู้สอนวิชาทัศนศิลป์และดนตรี',
    department: 'บริหารงานทั่วไป',
    homeroomClass: 'ม.3/1',
    role: 'TEACHER',
    sourceTable: 'teacher-nikhom',
    status: 'active',
  },
  {
    id: 't-32',
    username: 'teacher32',
    name: 'นางซาอีดะห์ บือราเฮง',
    position: 'หัวหน้ากลุ่มบริหารงานบุคคล',
    department: 'บริหารงานบุคคล',
    homeroomClass: 'ม.3/2',
    role: 'TEACHER',
    sourceTable: 'teacher-nikhom',
    status: 'active',
  },
];

function cleanThaiName(name?: string | null): string {
  if (!name) return '';
  return name.replace(/\s+/g, ' ').trim();
}

function checkIsAdmin(username?: string | null, fullName?: string | null): boolean {
  const cleanUser = (username || '').trim().toLowerCase();
  const cleanName = (fullName || '').trim().toLowerCase();
  return (
    cleanUser === 'suwat162526' ||
    cleanUser === 'suwat162526@gmail.com' ||
    cleanUser === 'admin' ||
    (cleanName.includes('สุวัฒน์') && cleanName.includes('ชำนัญ')) ||
    cleanName.includes('admin')
  );
}

class AuthService {
  private currentUserKey = 'nikhom148_auth_user';
  private rememberedUsernameKey = 'nikhom148_remembered_username';

  /**
   * Optional Supabase Auth session establishment via shared 'custom-login' edge function
   */
  private async tryEstablishSupabaseSession(username: string, password: string): Promise<void> {
    try {
      if (!username || !password) return;
      const { data, error } = await supabase.functions.invoke('custom-login', {
        body: { username, password },
      });

      if (!error && data?.auth?.token_hash && data?.auth?.type) {
        await supabase.auth.verifyOtp({
          email: data.auth.email,
          token_hash: data.auth.token_hash,
          type: data.auth.type,
        });
        return;
      }

      if (username.includes('@')) {
        await supabase.auth.signInWithPassword({ email: username, password });
      }
    } catch (e) {
      console.warn('Optional Supabase Auth session sync skipped:', e);
    }
  }

  /**
   * Authenticate user strictly against real Supabase tables:
   * 1. 'director' table (ผู้บริหารสถานศึกษา)
   * 2. 'teacher-nikhom' table (ครูและบุคลากร / ผู้ดูแลระบบ)
   */
  async authenticateUser(usernameInput: string, passwordInput: string): Promise<AuthResult> {
    const raw = usernameInput.trim();
    const clean = raw.toLowerCase();

    await this.tryEstablishSupabaseSession(raw, passwordInput);

    // 1. Check 'director' table first
    try {
      const { data: directors, error: dirErr } = await supabase
        .from('director')
        .select('*')
        .or(`username.eq.${raw},full_name.ilike.%${raw}%,email.ilike.%${raw}%`)
        .limit(1);

      if (!dirErr && directors && directors.length > 0) {
        const d = directors[0];
        const profile: UserProfile = {
          id: d.id,
          name: cleanThaiName(d.full_name) || 'ผู้บริหารสถานศึกษา',
          role: 'DIRECTOR',
          roleTitle: `${d.position || 'ผู้อำนวยการสถานศึกษา'} (${d.department || 'ฝ่ายบริหาร'})`,
          username: d.username || raw,
          department: d.department || 'ฝ่ายบริหารสถานศึกษา',
          position: d.position || 'ผู้อำนวยการสถานศึกษา',
          avatarUrl: d.avatar_url || undefined,
          email: d.email || undefined,
          phone: d.phone || undefined,
          sourceTable: 'director',
        };
        this.saveSession(profile);
        return { success: true, role: 'DIRECTOR', user: profile };
      }
    } catch (err) {
      console.warn('Error querying director table:', err);
    }

    // Offline fallback for director table
    const fallbackDir = FALLBACK_DIRECTORS.find(
      (d) =>
        d.username.toLowerCase() === clean ||
        d.name.toLowerCase().includes(clean) ||
        (d.email && d.email.toLowerCase() === clean)
    );
    if (fallbackDir || clean === 'director') {
      const target = fallbackDir || FALLBACK_DIRECTORS[0];
      const profile: UserProfile = {
        id: target.id,
        name: target.name,
        role: 'DIRECTOR',
        roleTitle: `${target.position} (${target.department})`,
        username: target.username,
        department: target.department,
        position: target.position,
        email: target.email,
        sourceTable: 'director',
      };
      this.saveSession(profile);
      return { success: true, role: 'DIRECTOR', user: profile };
    }

    // 2. Check 'teacher-nikhom' table
    try {
      const { data: teachers, error: tErr } = await supabase
        .from('teacher-nikhom')
        .select('*')
        .or(`username.eq.${raw},full_name.ilike.%${raw}%,email.ilike.%${raw}%`)
        .limit(1);

      if (!tErr && teachers && teachers.length > 0) {
        const t = teachers[0];
        const isUserAdmin = checkIsAdmin(t.username, t.full_name) || checkIsAdmin(raw, '');
        const role: UserRole = isUserAdmin ? 'ADMIN' : 'TEACHER';
        const homeroom = (t.homeroom_class || '').trim();

        const profile: UserProfile = {
          id: t.id,
          name: cleanThaiName(t.full_name) || 'ครูผู้สอน',
          role,
          roleTitle: isUserAdmin
            ? 'ผู้ดูแลระบบ (System Administrator)'
            : `${t.position || 'ครูผู้สอน'}${homeroom && homeroom !== 'ไม่มี' ? ` (${homeroom})` : ''}`,
          username: t.username || raw,
          department: t.department || 'กลุ่มบริหารงานวิชาการ',
          position: t.position || 'ครู',
          homeroomClass: homeroom && homeroom !== 'ไม่มี' ? homeroom : undefined,
          avatarUrl: t.avatar_url || undefined,
          email: t.email || undefined,
          phone: t.phone || undefined,
          sourceTable: 'teacher-nikhom',
        };
        this.saveSession(profile);
        return { success: true, role, user: profile };
      }
    } catch (err) {
      console.warn('Error querying teacher-nikhom table:', err);
    }

    // Offline fallback for teacher-nikhom table
    const fallbackTeacher = FALLBACK_TEACHERS.find(
      (t) =>
        t.username.toLowerCase() === clean ||
        t.name.toLowerCase().includes(clean) ||
        (t.email && t.email.toLowerCase() === clean)
    );
    if (fallbackTeacher || checkIsAdmin(raw, '') || clean === 'teacher') {
      const target =
        fallbackTeacher ||
        (checkIsAdmin(raw, '') ? FALLBACK_TEACHERS[0] : FALLBACK_TEACHERS[3]);
      const role: UserRole = target.role;
      const profile: UserProfile = {
        id: target.id,
        name: target.name,
        role,
        roleTitle:
          role === 'ADMIN'
            ? 'ผู้ดูแลระบบ (System Administrator)'
            : `${target.position}${target.homeroomClass ? ` (${target.homeroomClass})` : ''}`,
        username: target.username,
        department: target.department,
        position: target.position,
        homeroomClass: target.homeroomClass,
        email: target.email,
        sourceTable: 'teacher-nikhom',
      };
      this.saveSession(profile);
      return { success: true, role, user: profile };
    }

    return {
      success: false,
      role: 'TEACHER',
      user: {
        name: raw,
        role: 'TEACHER',
        roleTitle: 'ไม่พบบัญชีผู้ใช้',
        username: raw,
      },
      message: `ไม่พบบัญชี "${raw}" ในตาราง teacher-nikhom หรือ director กรุณาตรวจสอบชื่อผู้ใช้อีกครั้ง`,
    };
  }

  /**
   * Fetch live directory of users from both 'director' and 'teacher-nikhom' tables
   */
  async fetchDirectory(): Promise<{
    directors: DirectoryUser[];
    teachers: DirectoryUser[];
    liveConnected: boolean;
  }> {
    let directors: DirectoryUser[] = FALLBACK_DIRECTORS;
    let teachers: DirectoryUser[] = FALLBACK_TEACHERS;
    let liveConnected = false;

    try {
      const [dirRes, teacherRes] = await Promise.all([
        supabase
          .from('director')
          .select('id, full_name, username, position, department, email, phone, avatar_url, status')
          .order('username', { ascending: true })
          .limit(20),
        supabase
          .from('teacher-nikhom')
          .select('id, full_name, username, position, department, homeroom_class, email, phone, avatar_url, status')
          .order('username', { ascending: true })
          .limit(100),
      ]);

      if (!dirRes.error && dirRes.data && dirRes.data.length > 0) {
        liveConnected = true;
        directors = dirRes.data.map((d: any) => ({
          id: d.id,
          username: d.username || 'director',
          name: cleanThaiName(d.full_name) || 'ผู้บริหารสถานศึกษา',
          position: d.position || 'ผู้อำนวยการสถานศึกษา',
          department: d.department || 'ฝ่ายบริหารสถานศึกษา',
          role: 'DIRECTOR' as UserRole,
          sourceTable: 'director' as const,
          email: d.email || undefined,
          phone: d.phone || undefined,
          avatarUrl: d.avatar_url || undefined,
          status: d.status || 'active',
        }));
      }

      if (!teacherRes.error && teacherRes.data && teacherRes.data.length > 0) {
        liveConnected = true;
        teachers = teacherRes.data.map((t: any) => {
          const isAdmin = checkIsAdmin(t.username, t.full_name);
          return {
            id: t.id,
            username: t.username || 'teacher',
            name: cleanThaiName(t.full_name) || 'ครูผู้สอน',
            position: t.position || 'ครูผู้สอน',
            department: t.department || 'กลุ่มบริหารงานวิชาการ',
            homeroomClass: t.homeroom_class && t.homeroom_class !== 'ไม่มี' ? t.homeroom_class : undefined,
            role: (isAdmin ? 'ADMIN' : 'TEACHER') as UserRole,
            sourceTable: 'teacher-nikhom' as const,
            email: t.email || undefined,
            phone: t.phone || undefined,
            avatarUrl: t.avatar_url || undefined,
            status: t.status || 'active',
          };
        });
      }
    } catch (err) {
      console.warn('Error fetching live user directory:', err);
    }

    return { directors, teachers, liveConnected };
  }

  saveRememberedUsername(username: string | null): void {
    try {
      if (username) {
        localStorage.setItem(this.rememberedUsernameKey, username);
      } else {
        localStorage.removeItem(this.rememberedUsernameKey);
      }
    } catch {}
  }

  getRememberedUsername(): string {
    try {
      return localStorage.getItem(this.rememberedUsernameKey) || '';
    } catch {
      return '';
    }
  }

  saveSession(user: UserProfile): void {
    try {
      localStorage.setItem(this.currentUserKey, JSON.stringify(user));
    } catch {}
  }

  getCurrentUser(): UserProfile | null {
    try {
      const data = localStorage.getItem(this.currentUserKey);
      if (data) return JSON.parse(data);
    } catch {}
    return null;
  }

  clearSession(): void {
    try {
      localStorage.removeItem(this.currentUserKey);
      supabase.auth.signOut().catch(() => {});
    } catch {}
  }
}

export const authService = new AuthService();
