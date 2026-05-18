export interface Student {
  id: string;
  studentId: string; // The "School ID"
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: string;
  gradeLevel: number;
  status: 'active' | 'inactive' | 'graduated';
  enrolledAt: any; // Firestore Timestamp
  updatedAt: any; // Firestore Timestamp
}

export interface AcademicRecord {
  id: string;
  subject: string;
  grade: number;
  semester: string;
  year: number;
  recordedAt: any; // Firestore Timestamp
}

export interface PerformanceInsights {
  averageGrade: number;
  summary: string;
  recommendations: string[];
}
