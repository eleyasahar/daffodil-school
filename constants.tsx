
import React from 'react';

export const COLORS = {
  primary: '#FCD34D', // Daffodil Yellow
  secondary: '#10B981', // Stem Green
  accent: '#F59E0B',
  dark: '#064E3B',
};

export const MOCK_STUDENTS = [
  { id: '1', name: 'Aarav Sharma', grade: '5th', parentName: 'Raj Sharma', parentId: 'p1', rollNumber: '501' },
  { id: '2', name: 'Zoya Khan', grade: '3rd', parentName: 'Imran Khan', parentId: 'p2', rollNumber: '305' },
  { id: '3', name: 'Vihaan Gupta', grade: '8th', parentName: 'Sanjay Gupta', parentId: 'p3', rollNumber: '812' },
];

export const MOCK_NOTICES = [
  { id: 'n1', title: 'Summer Vacation', content: 'School will remain closed from June 1st to June 30th.', date: '2024-05-15', type: 'HOLIDAY' },
  { id: 'n2', title: 'Half Yearly Exams', content: 'Exams start from October 15th. Prepare well!', date: '2024-09-20', type: 'EXAM' },
  { id: 'n3', title: 'Parent Teacher Meeting', content: 'PTM scheduled for Saturday morning at 10 AM.', date: '2024-04-10', type: 'NOTICE' },
];
