export enum Role {
  ADMIN = 'ADMIN', // Ministry
  DIRECTOR = 'DIRECTOR', // School Director
  TEACHER = 'TEACHER', // Professor
  PUBLIC = 'PUBLIC' // Public verification
}

export enum GradeStatus {
  PENDING = 'PENDING',
  DRAFT = 'DRAFT',
  LOCKED = 'LOCKED'
}

export interface Student {
  id: string; // Generated per school (e.g. STU-SCHOOL-001)
  baseId: string; // The ID from the base pool
  firstName: string;
  lastName1: string;
  lastName2: string;
  gender: 'M' | 'F';
  dob: string;
  matricula: string;
  grade: string; // e.g. '1º Primaria'
  photoUrl?: string;
  schoolId: string;
}

export interface GradeEntry {
  subjectId: string;
  score: number; // 0-10
  comments?: string;
}

export interface ReportCard {
  id: string;
  studentId: string;
  term: 1 | 2 | 3;
  year: string;
  grades: GradeEntry[];
  conduct: number; // 0-10
  punctuality: number; // 0-10
  teacherSignature?: string; // Digital signature hash
  status: GradeStatus;
  issueDate?: string;
}

export interface Subject {
  id: string;
  name: string;
  weight: number;
}

export interface School {
  id: string;
  name: string;
  district: string;
  level: 'Infantil' | 'Primaria' | 'ESBA' | 'Bachillerato' | 'Profesional';
}

export interface SchoolGeoData extends School {
  lat: number;
  lng: number;
  studentsCount: number;
  directorName: string;
  status: 'active' | 'alert' | 'offline';
  phone?: string;
  email?: string;
  code?: string;
  teachersCount?: number;
  boysCount?: number;
  girlsCount?: number;
  adminStaffCount?: number;
  performanceRating?: number; // 1-10
}

// Mock Database Structure
export interface Teacher {
  id: string; // e.g. DOC-001
  dip: string; // Documento de Identidad Personal
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  schoolId: string; // The ID of the school they are assigned to
  specialization: string; // e.g. Matemáticas, Lengua, General
  level: 'Infantil' | 'Primaria' | 'ESBA' | 'Bachillerato' | 'Profesional';
  status: 'Activo' | 'Baja Médica' | 'Permiso' | 'Jubilado';
  contractType: 'Funcionario' | 'Contratado';
  hireDate: string;
  photoUrl?: string;
  birthDate?: string;
  performanceRating?: number; // 1-10
  observations?: string;
  previousAssignments?: { schoolName: string; durationYears: number; startDate: string; endDate: string }[];
}

export interface Staff {
  id: string; // e.g. ADM-001
  dip: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  schoolId: string;
  role: 'Conserje' | 'Administrativo' | 'Secretario' | 'Mantenimiento';
  status: 'Activo' | 'Baja Médica' | 'Permiso' | 'Jubilado';
  hireDate: string;
}

export type Trimester = '1er Trimestre' | '2do Trimestre' | '3er Trimestre' | 'Ordinaria' | 'Extraordinaria';

export interface SubjectGrade {
  subject: string;
  score: number; // 0-10
}

export interface GradeRecord {
  id: string; // e.g. ACTA-2025-001
  schoolId: string;
  gradeLevel: string; // e.g. 1º Primaria
  year: string; // e.g. 2025-2026
  trimester: Trimester;

  // Stats for the classroom
  totalStudents: number;
  averageScore: number;
  passRate: number; // Percentage

  // Status for ministry Anti-Fraud Workflow
  status: 'Pendiente' | 'Rechazado' | 'Verificado';

  // Verification info (only present if verified)
  verifiedAt?: string;
  verifiedBy?: string;
  verificationCode?: string; // The unique QR/Serial Number
}

export type ComplaintType = 'Fraude Académico' | 'Acoso o Bullying' | 'Corrupción' | 'Infraestructura' | 'Sugerencia General';
export type ComplaintStatus = 'Nueva' | 'En Investigación' | 'Resuelta' | 'Desestimada';

export interface Complaint {
  id: string; // e.g. EXP-2025-001
  type: ComplaintType;
  schoolId?: string; // Optional, might be general or specific
  district?: string;
  date: string;
  description: string;
  isAnonymous: boolean;
  reporterContact?: string; // Only if not anonymous
  status: ComplaintStatus;
  priority: 'Alta' | 'Media' | 'Baja';
  internalNotes?: string[];
}

export interface Database {
  students: Student[];
  subjects: Subject[];
  reportCards: ReportCard[];
  teachers?: Teacher[];
  staff?: Staff[];
}