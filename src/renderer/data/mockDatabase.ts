import { MOCK_SUBJECTS, MOCK_STUDENTS, INITIAL_REPORTS, SCHOOL_LOCATIONS } from '../constants';


import { MOCK_TEACHERS } from '../mockDataTeachers';

// Aggregated stats useful for ministry dashboards
export const AGGREGATES = {
  totalSchools: SCHOOL_LOCATIONS.length,
  totalStudents: SCHOOL_LOCATIONS.reduce((s, x) => s + (x.studentsCount || 0), 0),
  totalTeachers: MOCK_TEACHERS.length,
  totalReportCards: INITIAL_REPORTS.length,
  enrollmentRate: 93.1, // sample
  dropoutRate: 2.4, // sample
};

export const MOCK_DB = {
  students: MOCK_STUDENTS,
  subjects: MOCK_SUBJECTS,
  reportCards: INITIAL_REPORTS,
  schools: SCHOOL_LOCATIONS,
  teachers: MOCK_TEACHERS,
};

export default MOCK_DB;
