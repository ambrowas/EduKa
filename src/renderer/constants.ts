import { Subject, Student, ReportCard, GradeStatus, SchoolGeoData } from './types';

export const MOCK_SUBJECTS: Subject[] = [
  { id: 'math', name: 'Matemáticas', weight: 1 },
  { id: 'lang', name: 'Lengua Española y Literatura', weight: 1 },
  { id: 'fr', name: 'Francés', weight: 1 },
  { id: 'sci', name: 'Ciencias de la Naturaleza', weight: 1 },
  { id: 'soc', name: 'Ciencias Sociales (Geografía e Historia)', weight: 1 },
  { id: 'rel', name: 'Formación Cívica y Social', weight: 0.5 },
  { id: 'tech', name: 'Tecnología', weight: 0.5 },
];

export const MOCK_STUDENTS: Student[] = [
  { id: 'S001', firstName: 'Santiago', lastName1: 'Nguema', lastName2: 'Envo', gender: 'M', dob: '2010-05-15', matricula: '2024-MAL-0492', grade: '2º ESBA', baseId: 'b1', schoolId: 's1' },
  { id: 'S002', firstName: 'María', lastName1: 'Obono', lastName2: 'Nchama', gender: 'F', dob: '2010-02-10', matricula: '2024-BAT-0493', grade: '2º ESBA', baseId: 'b2', schoolId: 's2' },
  { id: 'S003', firstName: 'Juan', lastName1: 'Esono', lastName2: 'Abeso', gender: 'M', dob: '2010-08-22', matricula: '2024-EBI-0494', grade: '2º ESBA', baseId: 'b3', schoolId: 's3' },
  { id: 'S004', firstName: 'Teresa', lastName1: 'Mangue', lastName2: 'Oye', gender: 'F', dob: '2010-11-30', matricula: '2024-MON-0495', grade: '2º ESBA', baseId: 'b4', schoolId: 's4' },
];

export const INITIAL_REPORTS: ReportCard[] = [
  {
    id: 'REP-2024-GQ-001',
    studentId: 'S001',
    term: 1,
    year: '2024-2025',
    grades: [
      { subjectId: 'math', score: 4 },
      { subjectId: 'lang', score: 6 },
      { subjectId: 'fr', score: 5 },
      { subjectId: 'sci', score: 7 },
      { subjectId: 'soc', score: 6 },
      { subjectId: 'rel', score: 8 },
      { subjectId: 'tech', score: 9 },
    ],
    conduct: 8,
    punctuality: 7,
    status: GradeStatus.LOCKED,
    issueDate: '2024-12-15',
    teacherSignature: 'EDUK-8f92a9c1'
  }
];

import { MOCK_SCHOOLS } from './mockDataSchools';

export const SCHOOL_LOCATIONS: SchoolGeoData[] = MOCK_SCHOOLS;
