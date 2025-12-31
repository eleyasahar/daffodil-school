
export type UserRole = 'ADMIN' | 'TEACHER' | 'PARENT';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
}

export interface Student {
  id: string;
  name: string;
  grade: string;
  parentName: string;
  parentId: string;
  rollNumber: string;
}

export interface ProgressReport {
  studentId: string;
  subject: string;
  marks: number;
  totalMarks: number;
  term: string;
  date: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  amount: number;
  dueDate: string;
  status: 'PAID' | 'PENDING' | 'OVERDUE';
  monthsOverdue: number;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  type: 'NOTICE' | 'HOLIDAY' | 'EXAM';
}

export interface ExamDateSheet {
  id: string;
  grade: string;
  subject: string;
  date: string;
  time: string;
}
