import { CourseSession, DayOfWeek, RoomInfo } from '../types/timetable';
import { normalizeInstructor, normalizeRoomName } from '../utils/time';

export const FALL_2026_METADATA = {
  department: 'Department of Intelligent Systems',
  title: 'Time Table Fall 2026',
  version: 'Version 1.9 (w.e.f 23-11-2026)',
};

export const ROOMS_CATALOG: RoomInfo[] = [
  { id: 'ITC-303', label: 'ITC-303', kind: 'lecture', aliases: ['ITC-303'] },
  { id: 'E2-303', label: 'E2-303', kind: 'lecture', aliases: ['E2-303'] },
  { id: 'E2-304', label: 'E2-304', kind: 'lecture', aliases: ['E2-304'] },
  { id: 'E2-315', label: 'E2-315', kind: 'lecture', aliases: ['E2-315'] },
  { id: 'E2-321', label: 'E2-321', kind: 'lecture', aliases: ['E2-321'] },
  { id: 'E2-425', label: 'E2-425', kind: 'lecture', aliases: ['E2-425'] },
  { id: 'ITC-514', label: 'ITC-514', kind: 'lecture', aliases: ['ITC-514'] },
  { id: 'E2-504', label: 'E2-504', kind: 'lecture', aliases: ['E2-504'] },
  { id: 'E2-505', label: 'E2-505', kind: 'lecture', aliases: ['E2-505'] },
  { id: 'IT Lab E2-209', label: 'IT Lab E2-209', kind: 'lab', aliases: ['E2-209 Lab', 'Lab E2-209', 'ITLAB E1-209'] },
  { id: 'ITLAB E1-205', label: 'ITLAB E1-205', kind: 'lab', aliases: ['IT LAB E1-205', 'IT LAB E1 205'] },
  { id: 'ITLAB E1-206', label: 'ITLAB E1-206', kind: 'lab', aliases: ['IT LAB E1-206', 'IT LAB E1 206'] },
  { id: 'ITLAB E1-307', label: 'ITLAB E1-307', kind: 'lab', aliases: ['IT LAB E1-307'] },
  { id: 'ITLAB E2-502', label: 'ITLAB E2-502', kind: 'lab', aliases: ['ITLAB E2-502'] },
  { id: 'ITLAB E2-504', label: 'ITLAB E2-504', kind: 'lab', aliases: ['ITLAB E2-504'] },
  { id: 'ITLAB E2-507', label: 'ITLAB E2-507', kind: 'lab', aliases: ['ITLAB E2-507'] },
  { id: 'AI Lab 502 (Shahida Hall)', label: 'AI Lab 502 (Shahida Hall)', kind: 'lab', aliases: ['AI Computing LAB 502 Shahida Hall'] },
  { id: 'Electro & Communi LAB E1-105', label: 'Electro & Communi LAB E1-105', kind: 'lab', aliases: ['Electr & Communi LAB E1-105'] },
  { id: 'Project LAB E1-404', label: 'Project LAB E1-404', kind: 'lab', aliases: ['Project LAB CE E1-404', 'Project Lab E1 404', 'Machine LAB E1-404'] },
  { id: 'Electronics & Embedded Lab E1-401', label: 'Electronics & Embedded Lab E1-401', kind: 'lab', aliases: ['Electro and Embedded Lab E1-401', 'Electronics LAB 401'] },
  { id: 'Mechanics LAB E2-110', label: 'Mechanics LAB E2-110', kind: 'lab', aliases: [] },
  { id: 'Electrical Circuits Lab E1-107', label: 'Electrical Circuits Lab E1-107', kind: 'lab', aliases: ['E1 Lab 107'] },
  { id: 'Embedded Systems LAB E1-106', label: 'Embedded Systems LAB E1-106', kind: 'lab', aliases: [] },
  { id: 'Power System LAB E1-305', label: 'Power System LAB E1-305', kind: 'lab', aliases: ['E1-305 Lab'] },
  { id: 'Online (Zoom)', label: 'Online (Zoom)', kind: 'online', aliases: ['Zoom'] },
];

interface RawSession {
  day: DayOfWeek;
  room: string;
  startSlot: number;
  durationSlots: number;
  courseTitle: string;
  sectionLabel: string;
  sections: string[];
  instructor: string;
  notedRoom?: string;
  isLab?: boolean;
  isOnline?: boolean;
}

const RAW_SESSIONS: RawSession[] = [
  // ==================== MONDAY ====================
  { day: 'Monday', room: 'ITC-303', startSlot: 0, durationSlots: 3, courseTitle: 'Linear Algebra and Differential Equations', sectionLabel: '2nd BSES Sec B', sections: ['2nd BSES Sec B'], instructor: 'Mr. Khalid Arif' },
  { day: 'Monday', room: 'ITC-303', startSlot: 3, durationSlots: 3, courseTitle: 'Linear Algebra and Differential Equations', sectionLabel: '2nd BSRAI Sec A', sections: ['2nd BSRAI Sec A'], instructor: 'Mr. Khalid Arif' },
  { day: 'Monday', room: 'ITC-303', startSlot: 8, durationSlots: 4, courseTitle: 'Electronic Devices and Applications', sectionLabel: '3rd BSES Sec A', sections: ['3rd BSES Sec A'], instructor: 'Ms. Kinzah Noor' },
  { day: 'Monday', room: 'ITC-303', startSlot: 12, durationSlots: 3, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSRAI Sec D', sections: ['3rd BSRAI Sec D'], instructor: 'Mr. Wisal Khan' },
  { day: 'Monday', room: 'ITC-303', startSlot: 17, durationSlots: 3, courseTitle: 'Cyber Networks and Security', sectionLabel: '5th BSES Sec A+B+C+D', sections: ['5th BSES Sec A', '5th BSES Sec B', '5th BSES Sec C', '5th BSES Sec D'], instructor: 'Dr. Gauhar Ali', isOnline: true },

  { day: 'Monday', room: 'E2-303', startSlot: 0, durationSlots: 6, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSRAI Sec D', sections: ['3rd BSRAI Sec D'], instructor: 'Mr. Wisal Khan', notedRoom: 'E2-304' },
  { day: 'Monday', room: 'E2-303', startSlot: 6, durationSlots: 2, courseTitle: 'Academic and Business Writing', sectionLabel: '3rd BSRAI Sec B', sections: ['3rd BSRAI Sec B'], instructor: 'Ms. Hamna Naveed', notedRoom: 'ITLAB E1-206' },
  { day: 'Monday', room: 'E2-303', startSlot: 8, durationSlots: 4, courseTitle: 'Electronic Devices and Circuits', sectionLabel: '3rd BSRAI Sec B', sections: ['3rd BSRAI Sec B'], instructor: 'Col. Salamat Ullah' },
  { day: 'Monday', room: 'E2-303', startSlot: 12, durationSlots: 3, courseTitle: 'Academic and Business Writing', sectionLabel: '3rd BSRAI Sec C', sections: ['3rd BSRAI Sec C'], instructor: 'Ms. Hamna Naveed', notedRoom: 'ITLAB E1-205' },

  { day: 'Monday', room: 'E2-304', startSlot: 0, durationSlots: 3, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSRAI Sec B', sections: ['1st BSRAI Sec B'], instructor: 'Hafiz Abubaker Shakoor' },
  { day: 'Monday', room: 'E2-304', startSlot: 3, durationSlots: 3, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSRAI Sec C', sections: ['1st BSRAI Sec C'], instructor: 'Hafiz Abubaker Shakoor' },
  { day: 'Monday', room: 'E2-304', startSlot: 6, durationSlots: 3, courseTitle: 'Exploratory Data Analysis', sectionLabel: '4th BSRAI Sec B', sections: ['4th BSRAI Sec B'], instructor: 'Mr. Ali Hassan Sherazi' },
  { day: 'Monday', room: 'E2-304', startSlot: 9, durationSlots: 3, courseTitle: 'Academic and Business Writing', sectionLabel: '3rd BSRAI Sec D', sections: ['3rd BSRAI Sec D'], instructor: 'Ms. Hamna Naveed' },
  { day: 'Monday', room: 'E2-304', startSlot: 12, durationSlots: 4, courseTitle: 'Programming Fundamentals', sectionLabel: '2nd BSRAI Sec A', sections: ['2nd BSRAI Sec A'], instructor: 'Ms. Samawal Razi' },

  { day: 'Monday', room: 'E2-315', startSlot: 0, durationSlots: 4, courseTitle: 'Robotic Elements Design', sectionLabel: '5th BSRAI Sec B', sections: ['5th BSRAI Sec B'], instructor: 'Mr. Nouman Liaqat' },
  { day: 'Monday', room: 'E2-315', startSlot: 6, durationSlots: 2, courseTitle: 'Programming Fundamentals', sectionLabel: '2nd BSES Sec B', sections: ['2nd BSES Sec B'], instructor: 'Mr. Imran Siddiq', notedRoom: 'ITLAB E1-206' },
  { day: 'Monday', room: 'E2-315', startSlot: 8, durationSlots: 4, courseTitle: 'Civics and Community Engagement', sectionLabel: '2nd BSES Sec A', sections: ['2nd BSES Sec A'], instructor: 'Ms. Iqra Yousaf' },
  { day: 'Monday', room: 'E2-315', startSlot: 12, durationSlots: 3, courseTitle: 'Pre Calculus (Pre-Med / FA-IT)', sectionLabel: '1st BSRAI Sec A+B+C+D', sections: ['1st BSRAI Sec A', '1st BSRAI Sec B', '1st BSRAI Sec C', '1st BSRAI Sec D'], instructor: 'Mr. Amjad Iqbal' },
  { day: 'Monday', room: 'E2-315', startSlot: 15, durationSlots: 3, courseTitle: 'Vector and Tensor Analysis', sectionLabel: '3rd BSRAI Sec A', sections: ['3rd BSRAI Sec A'], instructor: 'Dr. Zafar Iqbal' },

  { day: 'Monday', room: 'E2-321', startSlot: 0, durationSlots: 4, courseTitle: 'Modeling of Dynamic Systems', sectionLabel: '3rd BSRAI Sec C', sections: ['3rd BSRAI Sec C'], instructor: 'Mr. Hamid Iftikhar' },
  { day: 'Monday', room: 'E2-321', startSlot: 6, durationSlots: 3, courseTitle: 'Engineering Mechanics', sectionLabel: '2nd BSRAI Sec B', sections: ['2nd BSRAI Sec B'], instructor: 'Mr. Muhammad Usman' },
  { day: 'Monday', room: 'E2-321', startSlot: 9, durationSlots: 3, courseTitle: 'Engineering Mechanics', sectionLabel: '2nd BSRAI Sec A', sections: ['2nd BSRAI Sec A'], instructor: 'Mr. Muhammad Usman' },
  { day: 'Monday', room: 'E2-321', startSlot: 12, durationSlots: 3, courseTitle: 'Civics and Community Engagement', sectionLabel: '2nd BSES Sec B', sections: ['2nd BSES Sec B'], instructor: 'Ms. Aiman Mujeeb' },

  { day: 'Monday', room: 'E2-425', startSlot: 0, durationSlots: 3, courseTitle: 'Introduction to Robotics', sectionLabel: '4th BSRAI Sec B', sections: ['4th BSRAI Sec B'], instructor: 'Mr. Inzimam Ul Haq' },
  { day: 'Monday', room: 'E2-425', startSlot: 3, durationSlots: 3, courseTitle: 'Introduction to Robotics', sectionLabel: '4th BSRAI Sec A', sections: ['4th BSRAI Sec A'], instructor: 'Mr. Inzimam Ul Haq', notedRoom: 'IT Lab E2-209' },
  { day: 'Monday', room: 'E2-425', startSlot: 6, durationSlots: 4, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSRAI Sec A', sections: ['3rd BSRAI Sec A'], instructor: 'Mr. Shahid Khan' },
  { day: 'Monday', room: 'E2-425', startSlot: 10, durationSlots: 2, courseTitle: 'Functional English', sectionLabel: '2nd BSES Sec B', sections: ['2nd BSES Sec B'], instructor: 'Ms. Ammara Afzaal' },
  { day: 'Monday', room: 'E2-425', startSlot: 12, durationSlots: 3, courseTitle: 'Programming Fundamentals', sectionLabel: '2nd BSRAI Sec B', sections: ['2nd BSRAI Sec B'], instructor: 'Mr. Imran Saddiq' },
  { day: 'Monday', room: 'E2-425', startSlot: 15, durationSlots: 3, courseTitle: 'Linear Algebra and Differential Equations', sectionLabel: '2nd BSRAI Sec B', sections: ['2nd BSRAI Sec B'], instructor: 'Mr. Khalid Arif' },

  { day: 'Monday', room: 'ITC-514', startSlot: 0, durationSlots: 3, courseTitle: 'ICT and Programming', sectionLabel: '1st BSRAI Sec D', sections: ['1st BSRAI Sec D'], instructor: 'Mr. M Amjad Khan', notedRoom: 'E2-505' },
  { day: 'Monday', room: 'ITC-514', startSlot: 3, durationSlots: 3, courseTitle: 'ICT and Prompt Engineering', sectionLabel: '1st BSES Sec E', sections: ['1st BSES Sec E'], instructor: 'Mr. M Amjad Khan' },
  { day: 'Monday', room: 'ITC-514', startSlot: 6, durationSlots: 3, courseTitle: 'Civics and Community Engagement', sectionLabel: '4th BSRAI Sec A', sections: ['4th BSRAI Sec A'], instructor: 'Ms. Aiman Mujeeb' },

  { day: 'Monday', room: 'E2-504', startSlot: 0, durationSlots: 6, courseTitle: 'AI-Driven Security Operations', sectionLabel: '7th BSES Sec A', sections: ['7th BSES Sec A'], instructor: 'Mr. Fasih Ullah' },
  { day: 'Monday', room: 'E2-504', startSlot: 6, durationSlots: 2, courseTitle: 'Functional English', sectionLabel: '2nd BSES Sec A', sections: ['2nd BSES Sec A'], instructor: 'Ms. Ammara Afzaal' },
  { day: 'Monday', room: 'E2-504', startSlot: 8, durationSlots: 4, courseTitle: 'Robotic Elements Design', sectionLabel: '5th BSRAI Sec A', sections: ['5th BSRAI Sec A'], instructor: 'Mr. Anwar Ul Hassan' },
  { day: 'Monday', room: 'E2-504', startSlot: 12, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSES Sec A', sections: ['1st BSES Sec A'], instructor: 'Dr. Muhammad Rafaqat' },

  { day: 'Monday', room: 'IT Lab E2-209', startSlot: 3, durationSlots: 3, courseTitle: 'ICT and Programming', sectionLabel: '1st BSRAI Sec B', sections: ['1st BSRAI Sec B'], instructor: 'Mr. Ali Hassan', isLab: true },
  { day: 'Monday', room: 'IT Lab E2-209', startSlot: 6, durationSlots: 3, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSRAI Sec D', sections: ['1st BSRAI Sec D'], instructor: 'Hafiz Abubaker Shakoor' },
  { day: 'Monday', room: 'IT Lab E2-209', startSlot: 9, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSES Sec B', sections: ['1st BSES Sec B'], instructor: 'Dr. Muhammad Rafaqat' },

  { day: 'Monday', room: 'ITLAB E1-205', startSlot: 1, durationSlots: 5, courseTitle: 'ICT and Prompt Engineering', sectionLabel: '1st BSES Sec B', sections: ['1st BSES Sec B'], instructor: 'Ms. Samawal Razi', isLab: true },
  { day: 'Monday', room: 'ITLAB E1-205', startSlot: 6, durationSlots: 4, courseTitle: 'ICT and Prompt Engineering', sectionLabel: '1st BSES Sec C', sections: ['1st BSES Sec C'], instructor: 'Ms. Saba Mehmood', isLab: true },
  { day: 'Monday', room: 'ITLAB E1-205', startSlot: 12, durationSlots: 4, courseTitle: 'ICT and Prompt Engineering', sectionLabel: '1st BSES Sec E', sections: ['1st BSES Sec E'], instructor: 'Mr. M Amjad Khan', isLab: true },

  { day: 'Monday', room: 'ITLAB E1-206', startSlot: 0, durationSlots: 6, courseTitle: 'Programming Fundamentals', sectionLabel: '2nd BSES Sec A', sections: ['2nd BSES Sec A'], instructor: 'Mr. Imran Saddiq', isLab: true },
  { day: 'Monday', room: 'ITLAB E1-206', startSlot: 6, durationSlots: 2, courseTitle: 'English language Proficiency', sectionLabel: '1st BSRAI Sec A', sections: ['1st BSRAI Sec A'], instructor: 'Ms. Mamoona Sarwar', isLab: true },
  { day: 'Monday', room: 'ITLAB E1-206', startSlot: 8, durationSlots: 2, courseTitle: 'English language Proficiency', sectionLabel: '1st BSRAI Sec B', sections: ['1st BSRAI Sec B'], instructor: 'Ms. Mamoona Sarwar', isLab: true },
  { day: 'Monday', room: 'ITLAB E1-206', startSlot: 10, durationSlots: 2, courseTitle: 'English language Proficiency', sectionLabel: '1st BSRAI Sec C', sections: ['1st BSRAI Sec C'], instructor: 'Ms. Mamoona Sarwar', isLab: true },
  { day: 'Monday', room: 'ITLAB E1-206', startSlot: 12, durationSlots: 5, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSES Sec A', sections: ['3rd BSES Sec A'], instructor: 'Mr. Muhammad Usman Hanif', isLab: true },

  { day: 'Monday', room: 'ITLAB E1-307', startSlot: 1, durationSlots: 5, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSES Sec B', sections: ['3rd BSES Sec B'], instructor: 'Ms. Umaira Ahmad Sial', isLab: true },
  { day: 'Monday', room: 'ITLAB E1-307', startSlot: 6, durationSlots: 4, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSES Sec C', sections: ['3rd BSES Sec C'], instructor: 'Ms. Umaira Ahmad Sial', isLab: true },
  { day: 'Monday', room: 'ITLAB E1-307', startSlot: 12, durationSlots: 4, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSES Sec E', sections: ['3rd BSES Sec E'], instructor: 'Ms. Saba Mehmood', isLab: true },

  { day: 'Monday', room: 'ITLAB E2-507', startSlot: 6, durationSlots: 6, courseTitle: 'Operating System', sectionLabel: '5th BSES Sec B', sections: ['5th BSES Sec B'], instructor: 'Mr. Muhammad Usman Hanif', isLab: true },
  { day: 'Monday', room: 'ITLAB E2-507', startSlot: 12, durationSlots: 5, courseTitle: 'Intelligent Database Systems', sectionLabel: '6th BSES Sec A', sections: ['6th BSES Sec A'], instructor: 'Mr. Shahid Khan', notedRoom: 'AI Lab 502 (Shahida Hall)', isLab: true },

  { day: 'Monday', room: 'Electro & Communi LAB E1-105', startSlot: 0, durationSlots: 6, courseTitle: 'Electronic Devices and Circuits', sectionLabel: '3rd BSRAI Sec A', sections: ['3rd BSRAI Sec A'], instructor: 'Mr. Muhammad Muti Ur Rauf', isLab: true },
  { day: 'Monday', room: 'Electro & Communi LAB E1-105', startSlot: 6, durationSlots: 5, courseTitle: 'Electronic Devices and Circuits', sectionLabel: '3rd BSRAI Sec C', sections: ['3rd BSRAI Sec C'], instructor: 'Mr. Muhammad Muti Ur Rauf', isLab: true },
  { day: 'Monday', room: 'Electro & Communi LAB E1-105', startSlot: 12, durationSlots: 5, courseTitle: 'Electronic Devices and Circuits', sectionLabel: '3rd BSRAI Sec B', sections: ['3rd BSRAI Sec B'], instructor: 'Mr. Muhammad Muti Ur Rauf', isLab: true },

  { day: 'Monday', room: 'Project LAB E1-404', startSlot: 6, durationSlots: 6, courseTitle: 'Intelligent Vision Systems', sectionLabel: '7th BSES Sec A', sections: ['7th BSES Sec A'], instructor: 'Dr. Muhammad Kazim', isLab: true },
  { day: 'Monday', room: 'Project LAB E1-404', startSlot: 12, durationSlots: 6, courseTitle: 'ROS and Robot Programming', sectionLabel: '5th BSRAI Sec B', sections: ['5th BSRAI Sec B'], instructor: 'Dr. Muhammad Kazim', isLab: true },

  { day: 'Monday', room: 'Electronics & Embedded Lab E1-401', startSlot: 0, durationSlots: 6, courseTitle: 'Embedded Software Systems', sectionLabel: '5th BSRAI Sec A', sections: ['5th BSRAI Sec A'], instructor: 'Mr. Layeq Ali', isLab: true },
  { day: 'Monday', room: 'Electronics & Embedded Lab E1-401', startSlot: 6, durationSlots: 6, courseTitle: 'Embedded Systems Development', sectionLabel: '5th BSES Sec C', sections: ['5th BSES Sec C'], instructor: 'Mr. Layeq Ali', isLab: true },

  { day: 'Monday', room: 'Electrical Circuits Lab E1-107', startSlot: 1, durationSlots: 5, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSRAI Sec A', sections: ['1st BSRAI Sec A'], instructor: 'Mr. Abaid ur Rehman', isLab: true },
  { day: 'Monday', room: 'Electrical Circuits Lab E1-107', startSlot: 6, durationSlots: 6, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSES Sec A', sections: ['1st BSES Sec A'], instructor: 'Mr. Faheem Ur Rehman', isLab: true },
  { day: 'Monday', room: 'Electrical Circuits Lab E1-107', startSlot: 12, durationSlots: 6, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSRAI Sec B', sections: ['1st BSRAI Sec B'], instructor: 'Mr. Abdul Rehman EE', isLab: true },

  { day: 'Monday', room: 'Embedded Systems LAB E1-106', startSlot: 0, durationSlots: 6, courseTitle: 'Digital Electronics', sectionLabel: '2nd BSRAI Sec B', sections: ['2nd BSRAI Sec B'], instructor: 'Mr. Saqib Khalid', isLab: true },
  { day: 'Monday', room: 'Embedded Systems LAB E1-106', startSlot: 6, durationSlots: 6, courseTitle: 'Digital System Design', sectionLabel: '3rd BSES Sec E', sections: ['3rd BSES Sec E'], instructor: 'Ms. Ayesha Awan', isLab: true },
  { day: 'Monday', room: 'Embedded Systems LAB E1-106', startSlot: 12, durationSlots: 6, courseTitle: 'Digital Logic Design', sectionLabel: '2nd BSES Sec A', sections: ['2nd BSES Sec A'], instructor: 'Ms. Ayesha Awan', isLab: true },

  // ==================== TUESDAY ====================
  { day: 'Tuesday', room: 'ITC-303', startSlot: 0, durationSlots: 3, courseTitle: 'Vector and Tensor Analysis', sectionLabel: '3rd BSRAI Sec B', sections: ['3rd BSRAI Sec B'], instructor: 'Dr. Zafar Iqbal' },
  { day: 'Tuesday', room: 'ITC-303', startSlot: 3, durationSlots: 3, courseTitle: 'Vector and Tensor Analysis', sectionLabel: '3rd BSRAI Sec C', sections: ['3rd BSRAI Sec C'], instructor: 'Dr. Zafar Iqbal' },
  { day: 'Tuesday', room: 'ITC-303', startSlot: 6, durationSlots: 3, courseTitle: 'Digital System Design', sectionLabel: '3rd BSES Sec C', sections: ['3rd BSES Sec C'], instructor: 'Mr. Bilal Saqib' },
  { day: 'Tuesday', room: 'ITC-303', startSlot: 9, durationSlots: 3, courseTitle: 'Electronic Devices and Circuits', sectionLabel: '3rd BSRAI Sec A', sections: ['3rd BSRAI Sec A'], instructor: 'Col. Salamat Ullah' },
  { day: 'Tuesday', room: 'ITC-303', startSlot: 12, durationSlots: 4, courseTitle: 'Electronic Devices and Applications', sectionLabel: '3rd BSES Sec C', sections: ['3rd BSES Sec C'], instructor: 'Ms. Kinzah Noor' },

  { day: 'Tuesday', room: 'E2-303', startSlot: 0, durationSlots: 3, courseTitle: 'Linear Algebra and Differential Equations', sectionLabel: '2nd BSES Sec A', sections: ['2nd BSES Sec A'], instructor: 'Mr. Khalid Arif' },
  { day: 'Tuesday', room: 'E2-303', startSlot: 3, durationSlots: 3, courseTitle: 'Linear Algebra and Differential Equations', sectionLabel: '2nd BSES Sec B', sections: ['2nd BSES Sec B'], instructor: 'Mr. Khalid Arif', notedRoom: 'E2-304' },
  { day: 'Tuesday', room: 'E2-303', startSlot: 6, durationSlots: 4, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSES Sec C', sections: ['1st BSES Sec C'], instructor: 'Dr. Adeel Saleem' },
  { day: 'Tuesday', room: 'E2-303', startSlot: 10, durationSlots: 2, courseTitle: 'Exploratory Data Analysis', sectionLabel: '4th BSRAI Sec B', sections: ['4th BSRAI Sec B'], instructor: 'Mr. Ali Hassan Sherazi' },
  { day: 'Tuesday', room: 'E2-303', startSlot: 12, durationSlots: 4, courseTitle: 'ICT and Prompt Engineering', sectionLabel: '1st BSES Sec C', sections: ['1st BSES Sec C'], instructor: 'Ms. Saba Mehmood' },

  { day: 'Tuesday', room: 'E2-304', startSlot: 0, durationSlots: 3, courseTitle: 'Digital Logic Design', sectionLabel: '2nd BSES Sec B', sections: ['2nd BSES Sec B'], instructor: 'Ms. Ayesha Awan' },
  { day: 'Tuesday', room: 'E2-304', startSlot: 3, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSRAI Sec D', sections: ['1st BSRAI Sec D'], instructor: 'Mr. Waseem Ahmad' },
  { day: 'Tuesday', room: 'E2-304', startSlot: 6, durationSlots: 4, courseTitle: 'Digital Logic Design', sectionLabel: '2nd BSES Sec A', sections: ['2nd BSES Sec A'], instructor: 'Ms. Ayesha Awan' },
  { day: 'Tuesday', room: 'E2-304', startSlot: 10, durationSlots: 3, courseTitle: 'Pre Calculus (Pre-Med / FA-IT)', sectionLabel: '1st BSES Sec A+B+C+E', sections: ['1st BSES Sec A', '1st BSES Sec B', '1st BSES Sec C', '1st BSES Sec E'], instructor: 'Mr. Amjad Iqbal' },
  { day: 'Tuesday', room: 'E2-304', startSlot: 13, durationSlots: 3, courseTitle: 'Pre Calculus (Pre-Med / FA-IT)', sectionLabel: '1st BSRAI Sec A+B+C+D', sections: ['1st BSRAI Sec A', '1st BSRAI Sec B', '1st BSRAI Sec C', '1st BSRAI Sec D'], instructor: 'Mr. Amjad Iqbal' },

  { day: 'Tuesday', room: 'E2-315', startSlot: 0, durationSlots: 4, courseTitle: 'Intelligent Database Systems', sectionLabel: '6th BSES Sec A', sections: ['6th BSES Sec A'], instructor: 'Mr. Shahid Khan' },
  { day: 'Tuesday', room: 'E2-315', startSlot: 4, durationSlots: 2, courseTitle: 'Robotic Sensors & Actuators', sectionLabel: '4th BSRAI Sec A', sections: ['4th BSRAI Sec A'], instructor: 'Mr. Inzimam Ul Haq', notedRoom: 'Electrical Circuits Lab E1-107' },
  { day: 'Tuesday', room: 'E2-315', startSlot: 6, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSRAI Sec C', sections: ['1st BSRAI Sec C'], instructor: 'Ms. Nighat Batool' },
  { day: 'Tuesday', room: 'E2-315', startSlot: 9, durationSlots: 3, courseTitle: 'Electronic Devices and Applications', sectionLabel: '3rd BSES Sec B', sections: ['3rd BSES Sec B'], instructor: 'Ms. Kinzah Noor' },
  { day: 'Tuesday', room: 'E2-315', startSlot: 12, durationSlots: 4, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSES Sec E', sections: ['1st BSES Sec E'], instructor: 'Dr. Adeel Saleem' },

  { day: 'Tuesday', room: 'E2-321', startSlot: 0, durationSlots: 2, courseTitle: 'Functional English', sectionLabel: '2nd BSRAI Sec A', sections: ['2nd BSRAI Sec A'], instructor: 'Ms. Ammara Afzaal' },
  { day: 'Tuesday', room: 'E2-321', startSlot: 2, durationSlots: 4, courseTitle: 'Modeling of Dynamic Systems', sectionLabel: '3rd BSRAI Sec D', sections: ['3rd BSRAI Sec D'], instructor: 'Mr. Hamid Iftikhar', notedRoom: 'ITLAB E1-206' },
  { day: 'Tuesday', room: 'E2-321', startSlot: 6, durationSlots: 4, courseTitle: 'Introduction to Robotics', sectionLabel: '4th BSRAI Sec B', sections: ['4th BSRAI Sec B'], instructor: 'Mr. Inzimam Ul Haq' },
  { day: 'Tuesday', room: 'E2-321', startSlot: 10, durationSlots: 3, courseTitle: 'Introduction to Robotics', sectionLabel: '4th BSRAI Sec A', sections: ['4th BSRAI Sec A'], instructor: 'Mr. Inzimam Ul Haq' },
  { day: 'Tuesday', room: 'E2-321', startSlot: 13, durationSlots: 4, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSES Sec B', sections: ['3rd BSES Sec B'], instructor: 'Ms. Umaira Ahmad Sial' },

  { day: 'Tuesday', room: 'E2-425', startSlot: 0, durationSlots: 2, courseTitle: 'Robotic Sensors & Actuators', sectionLabel: '4th BSRAI Sec B', sections: ['4th BSRAI Sec B'], instructor: 'Mr. Inzimam Ul Haq' },
  { day: 'Tuesday', room: 'E2-425', startSlot: 2, durationSlots: 4, courseTitle: 'Numerical Computing Systems', sectionLabel: '3rd BSES Sec C', sections: ['3rd BSES Sec C'], instructor: 'Mr. Asim Maqsood', notedRoom: 'ITC-514' },
  { day: 'Tuesday', room: 'E2-425', startSlot: 6, durationSlots: 4, courseTitle: 'Numerical Computing Systems', sectionLabel: '3rd BSES Sec A', sections: ['3rd BSES Sec A'], instructor: 'Mr. Asim Maqsood' },
  { day: 'Tuesday', room: 'E2-425', startSlot: 10, durationSlots: 3, courseTitle: 'Numerical Computing with Python', sectionLabel: '3rd BSRAI Sec C', sections: ['3rd BSRAI Sec C'], instructor: 'Mr. Asim Maqsood' },
  { day: 'Tuesday', room: 'E2-425', startSlot: 13, durationSlots: 3, courseTitle: 'Vector and Tensor Analysis', sectionLabel: '3rd BSRAI Sec D', sections: ['3rd BSRAI Sec D'], instructor: 'Dr. Zafar Iqbal', notedRoom: 'E2-304' },
  { day: 'Tuesday', room: 'E2-425', startSlot: 16, durationSlots: 3, courseTitle: 'Linear Algebra and Differential Equations', sectionLabel: '2nd BSRAI Sec A', sections: ['2nd BSRAI Sec A'], instructor: 'Mr. Khalid Arif' },

  { day: 'Tuesday', room: 'ITC-514', startSlot: 2, durationSlots: 4, courseTitle: 'Numerical Computing Systems', sectionLabel: '3rd BSES Sec E', sections: ['3rd BSES Sec E'], instructor: 'Mr. Asim Maqsood' },
  { day: 'Tuesday', room: 'ITC-514', startSlot: 6, durationSlots: 3, courseTitle: 'Academic and Business Writing', sectionLabel: '3rd BSRAI Sec A', sections: ['3rd BSRAI Sec A'], instructor: 'Ms. Hamna Naveed' },
  { day: 'Tuesday', room: 'ITC-514', startSlot: 10, durationSlots: 3, courseTitle: 'Numerical Computing With Python', sectionLabel: '3rd BSRAI Sec B', sections: ['3rd BSRAI Sec B'], instructor: 'Mr. Asim Maqsood' },
  { day: 'Tuesday', room: 'ITC-514', startSlot: 13, durationSlots: 3, courseTitle: 'Academic and Business Writing', sectionLabel: '3rd BSRAI Sec C', sections: ['3rd BSRAI Sec C'], instructor: 'Ms. Hamna Naveed' },
  { day: 'Tuesday', room: 'ITC-514', startSlot: 16, durationSlots: 3, courseTitle: 'Embedded System Architecture', sectionLabel: '5th BSES Sec A+B+C+D', sections: ['5th BSES Sec A', '5th BSES Sec B', '5th BSES Sec C', '5th BSES Sec D'], instructor: 'Dr. Muhammad Irfan', isOnline: true },

  { day: 'Tuesday', room: 'E2-504', startSlot: 0, durationSlots: 3, courseTitle: 'Power Electronics', sectionLabel: '4th BSRAI Sec A', sections: ['4th BSRAI Sec A'], instructor: 'Dr. Ghulam Shabbir' },
  { day: 'Tuesday', room: 'E2-504', startSlot: 3, durationSlots: 3, courseTitle: 'Functional English', sectionLabel: '2nd BSES Sec A', sections: ['2nd BSES Sec A'], instructor: 'Ms. Ammara Afzaal' },
  { day: 'Tuesday', room: 'E2-504', startSlot: 6, durationSlots: 3, courseTitle: 'Exploratory Data Analysis', sectionLabel: '4th BSRAI Sec A', sections: ['4th BSRAI Sec A'], instructor: 'Mr. Ali Hassan Sherazi' },
  { day: 'Tuesday', room: 'E2-504', startSlot: 12, durationSlots: 5, courseTitle: 'Intelligent Control', sectionLabel: '7th BSES Sec A', sections: ['7th BSES Sec A'], instructor: 'Dr. Muhammad Kazim' },

  { day: 'Tuesday', room: 'ITLAB E1-206', startSlot: 0, durationSlots: 3, courseTitle: 'Materials and Manufacturing Methods', sectionLabel: '5th BSRAI Sec A', sections: ['5th BSRAI Sec A'], instructor: 'Hafiz Waqas Khalid' },
  { day: 'Tuesday', room: 'ITLAB E1-206', startSlot: 4, durationSlots: 2, courseTitle: 'Computer Aided Design', sectionLabel: '2nd BSRAI Sec B', sections: ['2nd BSRAI Sec B'], instructor: 'Hafiz Waqas Khalid' },

  { day: 'Tuesday', room: 'ITLAB E1-205', startSlot: 0, durationSlots: 6, courseTitle: 'Robotic Elements Design', sectionLabel: '5th BSRAI Sec B', sections: ['5th BSRAI Sec B'], instructor: 'Mr. Nouman Liaqat', isLab: true },
  { day: 'Tuesday', room: 'ITLAB E1-205', startSlot: 6, durationSlots: 5, courseTitle: 'Programming Fundamentals', sectionLabel: '2nd BSES Sec B', sections: ['2nd BSES Sec B'], instructor: 'Mr. Imran Siddiq', isLab: true },
  { day: 'Tuesday', room: 'ITLAB E1-205', startSlot: 12, durationSlots: 5, courseTitle: 'Programming Fundamentals', sectionLabel: '2nd BSRAI Sec A', sections: ['2nd BSRAI Sec A'], instructor: 'Ms. Samawal Razi', isLab: true },

  { day: 'Tuesday', room: 'ITLAB E1-206', startSlot: 2, durationSlots: 2, courseTitle: 'English Composition and Comprehension', sectionLabel: '1st BSES Sec A', sections: ['1st BSES Sec A'], instructor: 'Ms. Asia Khan', isLab: true },
  { day: 'Tuesday', room: 'ITLAB E1-206', startSlot: 4, durationSlots: 2, courseTitle: 'English Composition and Comprehension', sectionLabel: '1st BSES Sec B', sections: ['1st BSES Sec B'], instructor: 'Ms. Asia Khan', isLab: true },
  { day: 'Tuesday', room: 'ITLAB E1-206', startSlot: 6, durationSlots: 2, courseTitle: 'English Composition and Comprehension', sectionLabel: '1st BSES Sec E', sections: ['1st BSES Sec E'], instructor: 'Ms. Asia Khan', isLab: true },
  { day: 'Tuesday', room: 'ITLAB E1-206', startSlot: 10, durationSlots: 2, courseTitle: 'Functional English', sectionLabel: '2nd BSRAI Sec B', sections: ['2nd BSRAI Sec B'], instructor: 'Ms. Ammara Afzaal', isLab: true },
  { day: 'Tuesday', room: 'ITLAB E1-206', startSlot: 12, durationSlots: 5, courseTitle: 'Computer Aided Design', sectionLabel: '2nd BSRAI Sec B', sections: ['2nd BSRAI Sec B'], instructor: 'Hafiz Waqas Khalid', isLab: true },

  { day: 'Tuesday', room: 'ITLAB E1-307', startSlot: 0, durationSlots: 6, courseTitle: 'Exploratory Data Analysis', sectionLabel: '4th BSES Sec A', sections: ['4th BSES Sec A'], instructor: 'Mr. Ali Hassan Sherazi', isLab: true },
  { day: 'Tuesday', room: 'ITLAB E1-307', startSlot: 6, durationSlots: 5, courseTitle: 'Robotic Elements Design', sectionLabel: '5th BSRAI Sec A', sections: ['5th BSRAI Sec A'], instructor: 'Mr. Nouman Liaqat', isLab: true },
  { day: 'Tuesday', room: 'ITLAB E1-307', startSlot: 12, durationSlots: 5, courseTitle: 'Data Structures and Algorithms', sectionLabel: '4th BSES Sec A', sections: ['4th BSES Sec A'], instructor: 'Mr. Atique ur Rehman', isLab: true },

  { day: 'Tuesday', room: 'ITLAB E2-502', startSlot: 12, durationSlots: 5, courseTitle: 'Robotic Elements Design', sectionLabel: '5th BSRAI Sec C', sections: ['5th BSRAI Sec C'], instructor: 'Mr. Nouman Liaqat', isLab: true },

  { day: 'Tuesday', room: 'IT Lab E2-209', startSlot: 2, durationSlots: 4, courseTitle: 'Digital Electronics', sectionLabel: '2nd BSRAI Sec A', sections: ['2nd BSRAI Sec A'], instructor: 'Dr. Adeel Saleem', isLab: true },
  { day: 'Tuesday', room: 'IT Lab E2-209', startSlot: 6, durationSlots: 4, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSES Sec A', sections: ['1st BSES Sec A'], instructor: 'Mr. Faheem Ur Rehman', notedRoom: 'E2-505' },
  { day: 'Tuesday', room: 'IT Lab E2-209', startSlot: 13, durationSlots: 4, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSES Sec A', sections: ['1st BSES Sec A'], instructor: 'Dr. Muhammad Rafaqat', notedRoom: 'E2-504' },

  { day: 'Tuesday', room: 'Project LAB E1-404', startSlot: 0, durationSlots: 6, courseTitle: 'Cybersecurity for IoT Systems', sectionLabel: '7th BSES Sec A', sections: ['7th BSES Sec A'], instructor: 'Dr. Sohaib Khatak', isLab: true },
  { day: 'Tuesday', room: 'Project LAB E1-404', startSlot: 6, durationSlots: 5, courseTitle: 'Artificial Intelligence Accelerators', sectionLabel: '6th BSES Sec A', sections: ['6th BSES Sec A'], instructor: 'Mr. Nouman Akbar', isLab: true },
  { day: 'Tuesday', room: 'Project LAB E1-404', startSlot: 12, durationSlots: 5, courseTitle: 'Python for Embedded Systems', sectionLabel: '6th BSES Sec A', sections: ['6th BSES Sec A'], instructor: 'Dr. Tahir Akram', isLab: true },

  { day: 'Tuesday', room: 'Electronics & Embedded Lab E1-401', startSlot: 6, durationSlots: 5, courseTitle: 'Digital Electronics', sectionLabel: '2nd BSRAI Sec A', sections: ['2nd BSRAI Sec A'], instructor: 'Mr. Saqib Khalid', isLab: true },
  { day: 'Tuesday', room: 'Electronics & Embedded Lab E1-401', startSlot: 12, durationSlots: 5, courseTitle: 'Embedded Systems Development', sectionLabel: '5th BSES Sec A', sections: ['5th BSES Sec A'], instructor: 'Mr. Layeq Ali', isLab: true },

  { day: 'Tuesday', room: 'Electro & Communi LAB E1-105', startSlot: 0, durationSlots: 6, courseTitle: 'Electronic Devices and Applications', sectionLabel: '3rd BSES Sec B', sections: ['3rd BSES Sec B'], instructor: 'Mr. Abaid ur Rehman', isLab: true },
  { day: 'Tuesday', room: 'Electro & Communi LAB E1-105', startSlot: 6, durationSlots: 5, courseTitle: 'Electronic Devices and Circuits', sectionLabel: '3rd BSRAI Sec D', sections: ['3rd BSRAI Sec D'], instructor: 'Mr. Abaid ur Rehman', isLab: true },
  { day: 'Tuesday', room: 'Electro & Communi LAB E1-105', startSlot: 12, durationSlots: 5, courseTitle: 'Electronic Devices and Applications', sectionLabel: '3rd BSES Sec A', sections: ['3rd BSES Sec A'], instructor: 'Mr. Abaid ur Rehman', isLab: true },

  { day: 'Tuesday', room: 'Electrical Circuits Lab E1-107', startSlot: 0, durationSlots: 6, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSRAI Sec C', sections: ['1st BSRAI Sec C'], instructor: 'Hafiz Abubaker Shakoor', isLab: true },
  { day: 'Tuesday', room: 'Electrical Circuits Lab E1-107', startSlot: 6, durationSlots: 5, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSRAI Sec D', sections: ['1st BSRAI Sec D'], instructor: 'Hafiz Abubaker Shakoor', isLab: true },
  { day: 'Tuesday', room: 'Electrical Circuits Lab E1-107', startSlot: 12, durationSlots: 5, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSES Sec B', sections: ['1st BSES Sec B'], instructor: 'Mr. Faheem Ur Rehman', isLab: true },

  { day: 'Tuesday', room: 'Embedded Systems LAB E1-106', startSlot: 0, durationSlots: 6, courseTitle: 'Digital System Design', sectionLabel: '3rd BSES Sec A', sections: ['3rd BSES Sec A'], instructor: 'Mr. Bilal Saqib', isLab: true },
  { day: 'Tuesday', room: 'Embedded Systems LAB E1-106', startSlot: 6, durationSlots: 6, courseTitle: 'Embedded Software Systems', sectionLabel: '5th BSRAI Sec C', sections: ['5th BSRAI Sec C'], instructor: 'Mr. Layeq Ali', isLab: true },
  { day: 'Tuesday', room: 'Embedded Systems LAB E1-106', startSlot: 12, durationSlots: 5, courseTitle: 'Introduction to Embedded Systems', sectionLabel: '3rd BSES Sec E', sections: ['3rd BSES Sec E'], instructor: 'Mr. Zeeshan Malik', isLab: true },

  // ==================== WEDNESDAY ====================
  { day: 'Wednesday', room: 'ITC-303', startSlot: 0, durationSlots: 4, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSRAI Sec C', sections: ['5th BSRAI Sec C'], instructor: 'Dr. Muhammad Awais' },
  { day: 'Wednesday', room: 'ITC-303', startSlot: 4, durationSlots: 3, courseTitle: 'Materials and Manufacturing Methods', sectionLabel: '5th BSRAI Sec C', sections: ['5th BSRAI Sec C'], instructor: 'Mr. Anwar Ul Hassan' },
  { day: 'Wednesday', room: 'ITC-303', startSlot: 7, durationSlots: 4, courseTitle: 'Digital System Design', sectionLabel: '3rd BSES Sec A', sections: ['3rd BSES Sec A'], instructor: 'Mr. Bilal Saqib' },
  { day: 'Wednesday', room: 'ITC-303', startSlot: 11, durationSlots: 3, courseTitle: 'Academic and Business Writing', sectionLabel: '3rd BSRAI Sec D', sections: ['3rd BSRAI Sec D'], instructor: 'Ms. Hamna Naveed' },
  { day: 'Wednesday', room: 'ITC-303', startSlot: 14, durationSlots: 3, courseTitle: 'Academic and Business Writing', sectionLabel: '3rd BSRAI Sec B', sections: ['3rd BSRAI Sec B'], instructor: 'Ms. Hamna Naveed' },

  { day: 'Wednesday', room: 'E2-303', startSlot: 0, durationSlots: 4, courseTitle: 'Data Structures and Algorithms', sectionLabel: '4th BSES Sec A', sections: ['4th BSES Sec A'], instructor: 'Mr. Atique ur Rehman' },
  { day: 'Wednesday', room: 'E2-303', startSlot: 8, durationSlots: 2, courseTitle: 'English Composition and Comprehension', sectionLabel: '1st BSES Sec B', sections: ['1st BSES Sec B'], instructor: 'Ms. Asia Khan' },
  { day: 'Wednesday', room: 'E2-303', startSlot: 10, durationSlots: 2, courseTitle: 'English Composition and Comprehension', sectionLabel: '1st BSES Sec C', sections: ['1st BSES Sec C'], instructor: 'Ms. Asia Khan' },
  { day: 'Wednesday', room: 'E2-303', startSlot: 12, durationSlots: 3, courseTitle: 'Vector and Tensor Analysis', sectionLabel: '3rd BSRAI Sec C', sections: ['3rd BSRAI Sec C'], instructor: 'Dr. Zafar Iqbal', notedRoom: 'E2-304' },
  { day: 'Wednesday', room: 'E2-303', startSlot: 15, durationSlots: 4, courseTitle: 'Data Structures and Algorithms', sectionLabel: '4th BSES Sec B', sections: ['4th BSES Sec B'], instructor: 'Mr. Atique ur Rehman' },

  { day: 'Wednesday', room: 'E2-304', startSlot: 0, durationSlots: 3, courseTitle: 'Digital Logic Design', sectionLabel: '2nd BSES Sec B', sections: ['2nd BSES Sec B'], instructor: 'Ms. Ayesha Awan' },
  { day: 'Wednesday', room: 'E2-304', startSlot: 3, durationSlots: 3, courseTitle: 'Software Architecture', sectionLabel: '3rd BSES Sec E', sections: ['3rd BSES Sec E'], instructor: 'Mr. Sikandar Hayat' },
  { day: 'Wednesday', room: 'E2-304', startSlot: 6, durationSlots: 3, courseTitle: 'Digital Logic Design', sectionLabel: '2nd BSES Sec A', sections: ['2nd BSES Sec A'], instructor: 'Ms. Ayesha Awan' },
  { day: 'Wednesday', room: 'E2-304', startSlot: 9, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSRAI Sec A', sections: ['1st BSRAI Sec A'], instructor: 'Ms. Nighat Batool' },
  { day: 'Wednesday', room: 'E2-304', startSlot: 12, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSRAI Sec B', sections: ['1st BSRAI Sec B'], instructor: 'Ms. Nighat Batool' },
  { day: 'Wednesday', room: 'E2-304', startSlot: 15, durationSlots: 4, courseTitle: 'Embedded System Architecture', sectionLabel: '5th BSES Sec A+B+C+D', sections: ['5th BSES Sec A', '5th BSES Sec B', '5th BSES Sec C', '5th BSES Sec D'], instructor: 'Dr. Muhammad Irfan', isOnline: true },

  { day: 'Wednesday', room: 'E2-315', startSlot: 0, durationSlots: 3, courseTitle: 'Software Architecture', sectionLabel: '3rd BSES Sec A', sections: ['3rd BSES Sec A'], instructor: 'Mr. Sikandar Hayat' },
  { day: 'Wednesday', room: 'E2-315', startSlot: 3, durationSlots: 4, courseTitle: 'Integrated Circuits', sectionLabel: '4th BSES Sec A', sections: ['4th BSES Sec A'], instructor: 'Dr. Ghulam Shabbir', notedRoom: 'Electrical Circuits Lab E1-107' },
  { day: 'Wednesday', room: 'E2-315', startSlot: 7, durationSlots: 3, courseTitle: 'Power Electronics', sectionLabel: '4th BSRAI Sec B', sections: ['4th BSRAI Sec B'], instructor: 'Dr. Ghulam Shabbir' },
  { day: 'Wednesday', room: 'E2-315', startSlot: 10, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSES Sec B', sections: ['1st BSES Sec B'], instructor: 'Dr. Muhammad Rafaqat' },
  { day: 'Wednesday', room: 'E2-315', startSlot: 13, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSES Sec C', sections: ['1st BSES Sec C'], instructor: 'Dr. Muhammad Rafaqat' },

  { day: 'Wednesday', room: 'E2-321', startSlot: 0, durationSlots: 3, courseTitle: 'Engineering Mechanics', sectionLabel: '2nd BSRAI Sec B', sections: ['2nd BSRAI Sec B'], instructor: 'Mr. Muhammad Usman' },
  { day: 'Wednesday', room: 'E2-321', startSlot: 3, durationSlots: 4, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSRAI Sec C', sections: ['3rd BSRAI Sec C'], instructor: 'Mr. Shahid Khan' },
  { day: 'Wednesday', room: 'E2-321', startSlot: 7, durationSlots: 3, courseTitle: 'Vector and Tensor Analysis', sectionLabel: '3rd BSRAI Sec B', sections: ['3rd BSRAI Sec B'], instructor: 'Dr. Zafar Iqbal' },
  { day: 'Wednesday', room: 'E2-321', startSlot: 10, durationSlots: 4, courseTitle: 'Modeling of Dynamic Systems', sectionLabel: '3rd BSRAI Sec B', sections: ['3rd BSRAI Sec B'], instructor: 'Dr. Khurram Hameed' },
  { day: 'Wednesday', room: 'E2-321', startSlot: 14, durationSlots: 3, courseTitle: 'Digital Electronics', sectionLabel: '2nd BSRAI Sec B', sections: ['2nd BSRAI Sec B'], instructor: 'Dr. Adeel Saleem' },

  { day: 'Wednesday', room: 'E2-425', startSlot: 0, durationSlots: 4, courseTitle: 'Entrepreneurship', sectionLabel: '4th BSRAI Sec B', sections: ['4th BSRAI Sec B'], instructor: 'Mr. Ahmad Atta' },
  { day: 'Wednesday', room: 'E2-425', startSlot: 4, durationSlots: 3, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSRAI Sec C', sections: ['1st BSRAI Sec C'], instructor: 'Hafiz Abubaker Shakoor' },
  { day: 'Wednesday', room: 'E2-425', startSlot: 10, durationSlots: 2, courseTitle: 'English language Proficiency', sectionLabel: '1st BSRAI Sec C', sections: ['1st BSRAI Sec C'], instructor: 'Ms. Mamoona Sarwar' },
  { day: 'Wednesday', room: 'E2-425', startSlot: 12, durationSlots: 2, courseTitle: 'English language Proficiency', sectionLabel: '1st BSRAI Sec D', sections: ['1st BSRAI Sec D'], instructor: 'Ms. Mamoona Sarwar' },
  { day: 'Wednesday', room: 'E2-425', startSlot: 15, durationSlots: 4, courseTitle: 'Entrepreneurship', sectionLabel: '4th BSRAI Sec A', sections: ['4th BSRAI Sec A'], instructor: 'Mr. Ahmad Atta', notedRoom: 'E2-304' },

  { day: 'Wednesday', room: 'ITC-514', startSlot: 0, durationSlots: 4, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSES Sec B', sections: ['1st BSES Sec B'], instructor: 'Mr. Faheem Ur Rehman' },
  { day: 'Wednesday', room: 'ITC-514', startSlot: 4, durationSlots: 4, courseTitle: 'Numerical Computing with Python', sectionLabel: '3rd BSRAI Sec D', sections: ['3rd BSRAI Sec D'], instructor: 'Ms. Roufa Asghar' },
  { day: 'Wednesday', room: 'ITC-514', startSlot: 8, durationSlots: 4, courseTitle: 'Numerical Computing Systems', sectionLabel: '3rd BSES Sec B', sections: ['3rd BSES Sec B'], instructor: 'Ms. Roufa Asghar' },
  { day: 'Wednesday', room: 'ITC-514', startSlot: 12, durationSlots: 3, courseTitle: 'Software Architecture', sectionLabel: '3rd BSES Sec C', sections: ['3rd BSES Sec C'], instructor: 'Mr. Sikandar Hayat' },
  { day: 'Wednesday', room: 'ITC-514', startSlot: 15, durationSlots: 3, courseTitle: 'Software Architecture', sectionLabel: '3rd BSES Sec B', sections: ['3rd BSES Sec B'], instructor: 'Mr. Sikandar Hayat' },

  { day: 'Wednesday', room: 'E2-504', startSlot: 0, durationSlots: 4, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSRAI Sec B', sections: ['3rd BSRAI Sec B'], instructor: 'Ms. Roufa Asghar' },
  { day: 'Wednesday', room: 'E2-504', startSlot: 4, durationSlots: 4, courseTitle: 'Exploratory Data Analysis', sectionLabel: '4th BSRAI Sec A', sections: ['4th BSRAI Sec A'], instructor: 'Mr. Ali Hassan Sherazi' },
  { day: 'Wednesday', room: 'E2-504', startSlot: 8, durationSlots: 4, courseTitle: 'Expository Writing', sectionLabel: '4th BSES Sec A', sections: ['4th BSES Sec A'], instructor: 'Ms. Zainab Masood' },
  { day: 'Wednesday', room: 'E2-504', startSlot: 12, durationSlots: 4, courseTitle: 'Expository Writing', sectionLabel: '4th BSES Sec B', sections: ['4th BSES Sec B'], instructor: 'Ms. Saher Zeeshan', notedRoom: 'ITLAB E1-205' },

  { day: 'Wednesday', room: 'IT Lab E2-209', startSlot: 0, durationSlots: 3, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSRAI Sec B', sections: ['1st BSRAI Sec B'], instructor: 'Hafiz Abubaker Shakoor' },
  { day: 'Wednesday', room: 'IT Lab E2-209', startSlot: 3, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSES Sec E', sections: ['1st BSES Sec E'], instructor: 'Mr. Waseem Ahmad' },

  { day: 'Wednesday', room: 'ITLAB E1-205', startSlot: 1, durationSlots: 5, courseTitle: 'ICT and Programming', sectionLabel: '1st BSRAI Sec A', sections: ['1st BSRAI Sec A'], instructor: 'Ms. Samawal Razi', isLab: true },
  { day: 'Wednesday', room: 'ITLAB E1-205', startSlot: 6, durationSlots: 2, courseTitle: 'English Composition and Comprehension', sectionLabel: '1st BSES Sec C', sections: ['1st BSES Sec C'], instructor: 'Ms. Asia Khan', isLab: true },
  { day: 'Wednesday', room: 'ITLAB E1-205', startSlot: 8, durationSlots: 5, courseTitle: 'ICT and Programming', sectionLabel: '1st BSRAI Sec B', sections: ['1st BSRAI Sec B'], instructor: 'Mr. Ali Hassan', isLab: true },
  { day: 'Wednesday', room: 'ITLAB E1-205', startSlot: 13, durationSlots: 5, courseTitle: 'ICT and Programming', sectionLabel: '1st BSRAI Sec C', sections: ['1st BSRAI Sec C'], instructor: 'Ms. Saba Mehmood', isLab: true },

  { day: 'Wednesday', room: 'ITLAB E1-206', startSlot: 1, durationSlots: 5, courseTitle: 'ICT and Programming', sectionLabel: '1st BSRAI Sec D', sections: ['1st BSRAI Sec D'], instructor: 'Mr. M Amjad Khan', isLab: true },
  { day: 'Wednesday', room: 'ITLAB E1-206', startSlot: 6, durationSlots: 5, courseTitle: 'ICT and Prompt Engineering', sectionLabel: '1st BSES Sec A', sections: ['1st BSES Sec A'], instructor: 'Ms. Samawal Razi', isLab: true },
  { day: 'Wednesday', room: 'ITLAB E1-206', startSlot: 12, durationSlots: 5, courseTitle: 'Numerical Computing Systems', sectionLabel: '3rd BSES Sec E', sections: ['3rd BSES Sec E'], instructor: 'Mr. Asim Maqsood', isLab: true },

  { day: 'Wednesday', room: 'ITLAB E1-307', startSlot: 0, durationSlots: 6, courseTitle: 'Exploratory Data Analysis', sectionLabel: '4th BSES Sec B', sections: ['4th BSES Sec B'], instructor: 'Mr. Ali Hassan Sherazi', isLab: true },
  { day: 'Wednesday', room: 'ITLAB E1-307', startSlot: 6, durationSlots: 6, courseTitle: 'Data Structures and Algorithms', sectionLabel: '4th BSES Sec B', sections: ['4th BSES Sec B'], instructor: 'Mr. Imran Saddiq', isLab: true },

  { day: 'Wednesday', room: 'ITLAB E2-502', startSlot: 6, durationSlots: 6, courseTitle: 'Operating System', sectionLabel: '5th BSES Sec A', sections: ['5th BSES Sec A'], instructor: 'Mr. Muhammad Usman Hanif', isLab: true },

  { day: 'Wednesday', room: 'Electro & Communi LAB E1-105', startSlot: 1, durationSlots: 5, courseTitle: 'Electronic Devices and Applications', sectionLabel: '3rd BSES Sec C', sections: ['3rd BSES Sec C'], instructor: 'Mr. Abaid ur Rehman', isLab: true },
  { day: 'Wednesday', room: 'Electro & Communi LAB E1-105', startSlot: 6, durationSlots: 5, courseTitle: 'Electronic Devices and Applications', sectionLabel: '3rd BSES Sec E', sections: ['3rd BSES Sec E'], instructor: 'Mr. Abaid ur Rehman', isLab: true },

  { day: 'Wednesday', room: 'Mechanics LAB E2-110', startSlot: 1, durationSlots: 5, courseTitle: 'Engineering Mechanics', sectionLabel: '2nd BSRAI Sec A', sections: ['2nd BSRAI Sec A'], instructor: 'Ms. Hamna Saleem', isLab: true },
  { day: 'Wednesday', room: 'Mechanics LAB E2-110', startSlot: 6, durationSlots: 5, courseTitle: 'Engineering Mechanics', sectionLabel: '2nd BSRAI Sec B', sections: ['2nd BSRAI Sec B'], instructor: 'Ms. Hamna Saleem', isLab: true },

  { day: 'Wednesday', room: 'Project LAB E1-404', startSlot: 6, durationSlots: 6, courseTitle: 'Machine Learning Operations', sectionLabel: '6th BSES Sec A', sections: ['6th BSES Sec A'], instructor: 'Mr. Sikandar Hayat', isLab: true },

  { day: 'Wednesday', room: 'Electrical Circuits Lab E1-107', startSlot: 1, durationSlots: 5, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSES Sec C', sections: ['1st BSES Sec C'], instructor: 'Dr. Adeel Saleem', isLab: true },
  { day: 'Wednesday', room: 'Electrical Circuits Lab E1-107', startSlot: 6, durationSlots: 6, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSES Sec E', sections: ['1st BSES Sec E'], instructor: 'Dr. Adeel Saleem', isLab: true },
  { day: 'Wednesday', room: 'Electrical Circuits Lab E1-107', startSlot: 13, durationSlots: 5, courseTitle: 'Robotic Sensors & Actuators', sectionLabel: '4th BSRAI Sec B', sections: ['4th BSRAI Sec B'], instructor: 'Mr. Inzimam Ul Haq', isLab: true },

  { day: 'Wednesday', room: 'Embedded Systems LAB E1-106', startSlot: 1, durationSlots: 6, courseTitle: 'Digital System Design', sectionLabel: '3rd BSES Sec B', sections: ['3rd BSES Sec B'], instructor: 'Mr. Bilal Saqib', isLab: true },
  { day: 'Wednesday', room: 'Embedded Systems LAB E1-106', startSlot: 8, durationSlots: 5, courseTitle: 'Robotic Sensors & Actuators', sectionLabel: '4th BSRAI Sec A', sections: ['4th BSRAI Sec A'], instructor: 'Mr. Inzimam Ul Haq', isLab: true },
  { day: 'Wednesday', room: 'Embedded Systems LAB E1-106', startSlot: 13, durationSlots: 5, courseTitle: 'Introduction to Embedded Systems', sectionLabel: '3rd BSES Sec A', sections: ['3rd BSES Sec A'], instructor: 'Mr. Zeeshan Malik', isLab: true },

  // ==================== THURSDAY ====================
  { day: 'Thursday', room: 'ITC-303', startSlot: 0, durationSlots: 3, courseTitle: 'Vector and Tensor Analysis', sectionLabel: '3rd BSRAI Sec A', sections: ['3rd BSRAI Sec A'], instructor: 'Dr. Zafar Iqbal' },
  { day: 'Thursday', room: 'ITC-303', startSlot: 3, durationSlots: 3, courseTitle: 'Robotic Elements Design', sectionLabel: '5th BSRAI Sec C', sections: ['5th BSRAI Sec C'], instructor: 'Mr. Nouman Liaqat' },
  { day: 'Thursday', room: 'ITC-303', startSlot: 6, durationSlots: 4, courseTitle: 'Digital System Design', sectionLabel: '3rd BSES Sec B', sections: ['3rd BSES Sec B'], instructor: 'Mr. Bilal Saqib' },
  { day: 'Thursday', room: 'ITC-303', startSlot: 10, durationSlots: 3, courseTitle: 'Functional English', sectionLabel: '2nd BSES Sec B', sections: ['2nd BSES Sec B'], instructor: 'Ms. Ammara Afzaal' },
  { day: 'Thursday', room: 'ITC-303', startSlot: 13, durationSlots: 4, courseTitle: 'Functional English', sectionLabel: '2nd BSRAI Sec A', sections: ['2nd BSRAI Sec A'], instructor: 'Ms. Ammara Afzaal' },

  { day: 'Thursday', room: 'E2-303', startSlot: 0, durationSlots: 3, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSRAI Sec D', sections: ['1st BSRAI Sec D'], instructor: 'Hafiz Abubaker Shakoor' },
  { day: 'Thursday', room: 'E2-303', startSlot: 3, durationSlots: 5, courseTitle: 'ICT and Programming', sectionLabel: '1st BSRAI Sec C', sections: ['1st BSRAI Sec C'], instructor: 'Ms. Saba Mehmood' },
  { day: 'Thursday', room: 'E2-303', startSlot: 9, durationSlots: 4, courseTitle: 'Modeling of Dynamic Systems', sectionLabel: '3rd BSRAI Sec A', sections: ['3rd BSRAI Sec A'], instructor: 'Mr. Anwar Ul Hassan' },
  { day: 'Thursday', room: 'E2-303', startSlot: 13, durationSlots: 3, courseTitle: 'Civics and Community Engagement', sectionLabel: '4th BSRAI Sec B', sections: ['4th BSRAI Sec B'], instructor: 'Ms. Aiman Mujeeb' },

  { day: 'Thursday', room: 'E2-315', startSlot: 4, durationSlots: 3, courseTitle: 'Electronic Devices and Circuits', sectionLabel: '3rd BSRAI Sec D', sections: ['3rd BSRAI Sec D'], instructor: 'Ms. Kinzah Noor' },
  { day: 'Thursday', room: 'E2-315', startSlot: 7, durationSlots: 3, courseTitle: 'Vector and Tensor Analysis', sectionLabel: '3rd BSRAI Sec D', sections: ['3rd BSRAI Sec D'], instructor: 'Dr. Zafar Iqbal' },
  { day: 'Thursday', room: 'E2-315', startSlot: 10, durationSlots: 3, courseTitle: 'Engineering Mechanics', sectionLabel: '2nd BSRAI Sec A', sections: ['2nd BSRAI Sec A'], instructor: 'Mr. Muhammad Usman' },
  { day: 'Thursday', room: 'E2-315', startSlot: 13, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSES Sec C', sections: ['1st BSES Sec C'], instructor: 'Dr. Muhammad Rafaqat' },

  { day: 'Thursday', room: 'E2-321', startSlot: 3, durationSlots: 3, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSRAI Sec A', sections: ['1st BSRAI Sec A'], instructor: 'Hafiz Abubaker Shakoor' },
  { day: 'Thursday', room: 'E2-321', startSlot: 6, durationSlots: 4, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSES Sec A', sections: ['5th BSES Sec A'], instructor: 'Dr. Muhammad Awais' },
  { day: 'Thursday', room: 'E2-321', startSlot: 10, durationSlots: 3, courseTitle: 'Electronic Devices and Circuits', sectionLabel: '3rd BSRAI Sec C', sections: ['3rd BSRAI Sec C'], instructor: 'Col. Salamat Ullah' },
  { day: 'Thursday', room: 'E2-321', startSlot: 13, durationSlots: 3, courseTitle: 'Academic and Business Writing', sectionLabel: '3rd BSRAI Sec A', sections: ['3rd BSRAI Sec A'], instructor: 'Ms. Hamna Naveed', notedRoom: 'ITC-514' },

  { day: 'Thursday', room: 'E2-425', startSlot: 0, durationSlots: 3, courseTitle: 'Linear Algebra and Differential Equations', sectionLabel: '2nd BSRAI Sec B', sections: ['2nd BSRAI Sec B'], instructor: 'Mr. Khalid Arif' },
  { day: 'Thursday', room: 'E2-425', startSlot: 3, durationSlots: 3, courseTitle: 'Power Electronics', sectionLabel: '4th BSRAI Sec B', sections: ['4th BSRAI Sec B'], instructor: 'Dr. Ghulam Shabbir', notedRoom: 'IT Lab E2-209' },
  { day: 'Thursday', room: 'E2-425', startSlot: 6, durationSlots: 3, courseTitle: 'Power Electronics', sectionLabel: '4th BSRAI Sec A', sections: ['4th BSRAI Sec A'], instructor: 'Dr. Ghulam Shabbir' },
  { day: 'Thursday', room: 'E2-425', startSlot: 9, durationSlots: 2, courseTitle: 'Computer Aided Design', sectionLabel: '2nd BSRAI Sec A', sections: ['2nd BSRAI Sec A'], instructor: 'Hafiz Waqas Khalid' },
  { day: 'Thursday', room: 'E2-425', startSlot: 11, durationSlots: 5, courseTitle: 'Integrated Circuits', sectionLabel: '4th BSES Sec B', sections: ['4th BSES Sec B'], instructor: 'Dr. Ghulam Shabbir' },

  { day: 'Thursday', room: 'E2-304', startSlot: 0, durationSlots: 4, courseTitle: 'Programming Fundamentals', sectionLabel: '2nd BSES Sec A', sections: ['2nd BSES Sec A'], instructor: 'Mr. Imran Saddiq' },
  { day: 'Thursday', room: 'E2-304', startSlot: 4, durationSlots: 3, courseTitle: 'Linear Algebra and Differential Equations', sectionLabel: '2nd BSES Sec A', sections: ['2nd BSES Sec A'], instructor: 'Mr. Khalid Arif' },
  { day: 'Thursday', room: 'E2-304', startSlot: 8, durationSlots: 3, courseTitle: 'Software Architecture', sectionLabel: '3rd BSES Sec C', sections: ['3rd BSES Sec C'], instructor: 'Mr. Sikandar Hayat' },
  { day: 'Thursday', room: 'E2-304', startSlot: 11, durationSlots: 3, courseTitle: 'Software Architecture', sectionLabel: '3rd BSES Sec E', sections: ['3rd BSES Sec E'], instructor: 'Mr. Sikandar Hayat' },
  { day: 'Thursday', room: 'E2-304', startSlot: 14, durationSlots: 4, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSES Sec E', sections: ['3rd BSES Sec E'], instructor: 'Ms. Saba Mehmood' },

  { day: 'Thursday', room: 'ITC-514', startSlot: 0, durationSlots: 3, courseTitle: 'Software Architecture', sectionLabel: '3rd BSES Sec A', sections: ['3rd BSES Sec A'], instructor: 'Mr. Sikandar Hayat' },
  { day: 'Thursday', room: 'ITC-514', startSlot: 3, durationSlots: 3, courseTitle: 'Software Architecture', sectionLabel: '3rd BSES Sec B', sections: ['3rd BSES Sec B'], instructor: 'Mr. Sikandar Hayat' },
  { day: 'Thursday', room: 'ITC-514', startSlot: 6, durationSlots: 4, courseTitle: 'Functional English', sectionLabel: '2nd BSRAI Sec B', sections: ['2nd BSRAI Sec B'], instructor: 'Ms. Ammara Afzaal' },
  { day: 'Thursday', room: 'ITC-514', startSlot: 10, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSRAI Sec B', sections: ['1st BSRAI Sec B'], instructor: 'Mr. Waseem Ahmad' },
  { day: 'Thursday', room: 'ITC-514', startSlot: 13, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSRAI Sec D', sections: ['1st BSRAI Sec D'], instructor: 'Mr. Waseem Ahmad' },
  { day: 'Thursday', room: 'ITC-514', startSlot: 17, durationSlots: 3, courseTitle: 'Cyber Networks and Security', sectionLabel: '5th BSES Sec A+B+C+D', sections: ['5th BSES Sec A', '5th BSES Sec B', '5th BSES Sec C', '5th BSES Sec D'], instructor: 'Dr. Gauhar Ali', isOnline: true },

  { day: 'Thursday', room: 'E2-504', startSlot: 0, durationSlots: 4, courseTitle: 'Exploratory Data Analysis', sectionLabel: '4th BSES Sec B', sections: ['4th BSES Sec B'], instructor: 'Mr. Ali Hassan Sherazi' },
  { day: 'Thursday', room: 'E2-504', startSlot: 4, durationSlots: 4, courseTitle: 'Exploratory Data Analysis', sectionLabel: '4th BSES Sec A', sections: ['4th BSES Sec A'], instructor: 'Mr. Ali Hassan Sherazi' },
  { day: 'Thursday', room: 'E2-504', startSlot: 8, durationSlots: 4, courseTitle: 'Entrepreneurship', sectionLabel: '4th BSES Sec B', sections: ['4th BSES Sec B'], instructor: 'Mr. Ahmad Atta' },
  { day: 'Thursday', room: 'E2-504', startSlot: 12, durationSlots: 4, courseTitle: 'Entrepreneurship', sectionLabel: '4th BSES Sec A', sections: ['4th BSES Sec A'], instructor: 'Mr. Ahmad Atta' },

  { day: 'Thursday', room: 'ITLAB E1-205', startSlot: 1, durationSlots: 5, courseTitle: 'Linux Fundamentals', sectionLabel: '4th BSRAI Sec A', sections: ['4th BSRAI Sec A'], instructor: 'Ms. Umaira Ahmad Sial', isLab: true },
  { day: 'Thursday', room: 'ITLAB E1-205', startSlot: 6, durationSlots: 5, courseTitle: 'Linux Fundamentals', sectionLabel: '4th BSRAI Sec B', sections: ['4th BSRAI Sec B'], instructor: 'Ms. Umaira Ahmad Sial', isLab: true },
  { day: 'Thursday', room: 'ITLAB E1-205', startSlot: 12, durationSlots: 5, courseTitle: 'Programming Fundamentals', sectionLabel: '2nd BSRAI Sec B', sections: ['2nd BSRAI Sec B'], instructor: 'Mr. Imran Saddiq', isLab: true },

  { day: 'Thursday', room: 'ITLAB E1-206', startSlot: 1, durationSlots: 5, courseTitle: 'Computer Aided Design', sectionLabel: '2nd BSRAI Sec A', sections: ['2nd BSRAI Sec A'], instructor: 'Hafiz Waqas Khalid', isLab: true },
  { day: 'Thursday', room: 'ITLAB E1-206', startSlot: 6, durationSlots: 5, courseTitle: 'Numerical Computing Systems', sectionLabel: '3rd BSES Sec A', sections: ['3rd BSES Sec A'], instructor: 'Mr. Asim Maqsood', isLab: true },
  { day: 'Thursday', room: 'ITLAB E1-206', startSlot: 11, durationSlots: 2, courseTitle: 'English language Proficiency', sectionLabel: '1st BSRAI Sec D', sections: ['1st BSRAI Sec D'], instructor: 'Ms. Mamoona Sarwar', isLab: true },
  { day: 'Thursday', room: 'ITLAB E1-206', startSlot: 13, durationSlots: 5, courseTitle: 'Numerical Computing Systems', sectionLabel: '3rd BSES Sec C', sections: ['3rd BSES Sec C'], instructor: 'Mr. Asim Maqsood', isLab: true },

  { day: 'Thursday', room: 'ITLAB E2-502', startSlot: 0, durationSlots: 6, courseTitle: 'Operating System', sectionLabel: '5th BSES Sec C', sections: ['5th BSES Sec C'], instructor: 'Mr. Muhammad Usman Hanif', isLab: true },

  { day: 'Thursday', room: 'Project LAB E1-404', startSlot: 6, durationSlots: 6, courseTitle: 'ROS and Robot Programming', sectionLabel: '5th BSRAI Sec A', sections: ['5th BSRAI Sec A'], instructor: 'Dr. Muhammad Kazim', isLab: true },
  { day: 'Thursday', room: 'Project LAB E1-404', startSlot: 12, durationSlots: 6, courseTitle: 'ROS and Robot Programming', sectionLabel: '5th BSRAI Sec C', sections: ['5th BSRAI Sec C'], instructor: 'Dr. Muhammad Kazim', isLab: true },

  { day: 'Thursday', room: 'IT Lab E2-209', startSlot: 3, durationSlots: 5, courseTitle: 'ICT and Prompt Engineering', sectionLabel: '1st BSES Sec B', sections: ['1st BSES Sec B'], instructor: 'Ms. Samawal Razi', isLab: true },
  { day: 'Thursday', room: 'IT Lab E2-209', startSlot: 8, durationSlots: 3, courseTitle: 'Pre Calculus (Pre-Med / FA-IT)', sectionLabel: '1st BSES Sec A+B+C+E', sections: ['1st BSES Sec A', '1st BSES Sec B', '1st BSES Sec C', '1st BSES Sec E'], instructor: 'Mr. Amjad Iqbal' },
  { day: 'Thursday', room: 'IT Lab E2-209', startSlot: 12, durationSlots: 5, courseTitle: 'Deep and Reinforcement Learning', sectionLabel: '7th BSES Sec A', sections: ['7th BSES Sec A'], instructor: 'Ms. Roufa Asghar', notedRoom: 'E2-505', isLab: true },

  { day: 'Thursday', room: 'Electronics & Embedded Lab E1-401', startSlot: 1, durationSlots: 5, courseTitle: 'System On-Chip Design', sectionLabel: '5th BSES Sec A', sections: ['5th BSES Sec A'], instructor: 'Mr. Nouman Akbar', isLab: true },
  { day: 'Thursday', room: 'Electronics & Embedded Lab E1-401', startSlot: 6, durationSlots: 5, courseTitle: 'System On-Chip Design', sectionLabel: '5th BSES Sec B', sections: ['5th BSES Sec B'], instructor: 'Mr. Nouman Akbar', isLab: true },
  { day: 'Thursday', room: 'Electronics & Embedded Lab E1-401', startSlot: 12, durationSlots: 5, courseTitle: 'System On-Chip Design', sectionLabel: '5th BSES Sec C', sections: ['5th BSES Sec C'], instructor: 'Mr. Nouman Akbar', isLab: true },

  { day: 'Thursday', room: 'Electrical Circuits Lab E1-107', startSlot: 0, durationSlots: 6, courseTitle: 'Embedded Software Systems', sectionLabel: '5th BSRAI Sec B', sections: ['5th BSRAI Sec B'], instructor: 'Mr. Layeq Ali', isLab: true },
  { day: 'Thursday', room: 'Electrical Circuits Lab E1-107', startSlot: 6, durationSlots: 6, courseTitle: 'Embedded Software Systems', sectionLabel: '5th BSRAI Sec C', sections: ['5th BSRAI Sec C'], instructor: 'Mr. Layeq Ali', isLab: true },
  { day: 'Thursday', room: 'Electrical Circuits Lab E1-107', startSlot: 12, durationSlots: 6, courseTitle: 'Embedded Software Systems', sectionLabel: '5th BSRAI Sec A', sections: ['5th BSRAI Sec A'], instructor: 'Mr. Layeq Ali', isLab: true },

  { day: 'Thursday', room: 'Embedded Systems LAB E1-106', startSlot: 1, durationSlots: 5, courseTitle: 'Digital System Design', sectionLabel: '3rd BSES Sec C', sections: ['3rd BSES Sec C'], instructor: 'Mr. Bilal Saqib', isLab: true },
  { day: 'Thursday', room: 'Embedded Systems LAB E1-106', startSlot: 6, durationSlots: 5, courseTitle: 'Introduction to Embedded Systems', sectionLabel: '3rd BSES Sec E', sections: ['3rd BSES Sec E'], instructor: 'Dr. Tahir Akram', isLab: true },
  { day: 'Thursday', room: 'Embedded Systems LAB E1-106', startSlot: 12, durationSlots: 5, courseTitle: 'Introduction to Embedded Systems', sectionLabel: '3rd BSES Sec B', sections: ['3rd BSES Sec B'], instructor: 'Mr. Zeeshan Malik', isLab: true },

  // ==================== FRIDAY ====================
  { day: 'Friday', room: 'ITC-303', startSlot: 0, durationSlots: 2, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSES Sec E', sections: ['1st BSES Sec E'], instructor: 'Mr. Waseem Ahmad' },
  { day: 'Friday', room: 'ITC-303', startSlot: 2, durationSlots: 2, courseTitle: 'English Composition and Comprehension', sectionLabel: '1st BSES Sec E', sections: ['1st BSES Sec E'], instructor: 'Ms. Asia Khan' },
  { day: 'Friday', room: 'ITC-303', startSlot: 4, durationSlots: 2, courseTitle: 'English Composition and Comprehension', sectionLabel: '1st BSES Sec A', sections: ['1st BSES Sec A'], instructor: 'Ms. Asia Khan' },
  { day: 'Friday', room: 'ITC-303', startSlot: 6, durationSlots: 4, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSES Sec C', sections: ['3rd BSES Sec C'], instructor: 'Ms. Umaira Ahmad Sial' },
  { day: 'Friday', room: 'ITC-303', startSlot: 12, durationSlots: 3, courseTitle: 'Expository Writing', sectionLabel: '4th BSES Sec B', sections: ['4th BSES Sec B'], instructor: 'Ms. Saher Zeeshan' },
  { day: 'Friday', room: 'ITC-303', startSlot: 15, durationSlots: 3, courseTitle: 'Expository Writing', sectionLabel: '4th BSES Sec A', sections: ['4th BSES Sec A'], instructor: 'Ms. Zainab Masood' },

  { day: 'Friday', room: 'E2-303', startSlot: 0, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSRAI Sec A', sections: ['1st BSRAI Sec A'], instructor: 'Ms. Nighat Batool' },
  { day: 'Friday', room: 'E2-303', startSlot: 3, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSRAI Sec C', sections: ['1st BSRAI Sec C'], instructor: 'Ms. Nighat Batool' },
  { day: 'Friday', room: 'E2-303', startSlot: 6, durationSlots: 3, courseTitle: 'Robotic Elements Design', sectionLabel: '5th BSRAI Sec B', sections: ['5th BSRAI Sec B'], instructor: 'Mr. Nouman Liaqat' },
  { day: 'Friday', room: 'E2-303', startSlot: 12, durationSlots: 3, courseTitle: 'Computer Architecture', sectionLabel: '4th BSES Sec A', sections: ['4th BSES Sec A'], instructor: 'Mr. Wisal Khan' },
  { day: 'Friday', room: 'E2-303', startSlot: 15, durationSlots: 3, courseTitle: 'Computer Architecture', sectionLabel: '4th BSES Sec B', sections: ['4th BSES Sec B'], instructor: 'Mr. Wisal Khan' },

  { day: 'Friday', room: 'E2-315', startSlot: 3, durationSlots: 3, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSRAI Sec A', sections: ['1st BSRAI Sec A'], instructor: 'Hafiz Abubaker Shakoor' },
  { day: 'Friday', room: 'E2-315', startSlot: 6, durationSlots: 2, courseTitle: 'English language Proficiency', sectionLabel: '1st BSRAI Sec A', sections: ['1st BSRAI Sec A'], instructor: 'Ms. Mamoona Sarwar' },
  { day: 'Friday', room: 'E2-315', startSlot: 8, durationSlots: 2, courseTitle: 'English language Proficiency', sectionLabel: '1st BSRAI Sec B', sections: ['1st BSRAI Sec B'], instructor: 'Ms. Mamoona Sarwar' },
  { day: 'Friday', room: 'E2-315', startSlot: 12, durationSlots: 6, courseTitle: 'Software Architecture', sectionLabel: '3rd BSES Sec D', sections: ['3rd BSES Sec D'], instructor: 'Mr. Sikandar Hayat' },
  { day: 'Friday', room: 'E2-315', startSlot: 18, durationSlots: 2, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSES Sec D', sections: ['3rd BSES Sec D'], instructor: 'Mr. Wisal Khan' },

  { day: 'Friday', room: 'E2-304', startSlot: 0, durationSlots: 5, courseTitle: 'Digital System Design', sectionLabel: '3rd BSES Sec E', sections: ['3rd BSES Sec E'], instructor: 'Ms. Ayesha Awan' },
  { day: 'Friday', room: 'E2-304', startSlot: 5, durationSlots: 4, courseTitle: 'Electronic Devices and Applications', sectionLabel: '3rd BSES Sec E', sections: ['3rd BSES Sec E'], instructor: 'Ms. Kinzah Noor' },
  { day: 'Friday', room: 'E2-304', startSlot: 12, durationSlots: 4, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSRAI Sec A', sections: ['5th BSRAI Sec A'], instructor: 'Dr. Muhammad Awais' },

  { day: 'Friday', room: 'E2-321', startSlot: 0, durationSlots: 4, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSES Sec C', sections: ['5th BSES Sec C'], instructor: 'Dr. Muhammad Awais' },
  { day: 'Friday', room: 'E2-321', startSlot: 6, durationSlots: 4, courseTitle: 'Materials and Manufacturing Methods', sectionLabel: '5th BSRAI Sec C', sections: ['5th BSRAI Sec C'], instructor: 'Mr. Anwar Ul Hassan' },
  { day: 'Friday', room: 'E2-321', startSlot: 12, durationSlots: 4, courseTitle: 'Robotic Elements Design', sectionLabel: '5th BSRAI Sec C', sections: ['5th BSRAI Sec C'], instructor: 'Mr. Nouman Liaqat' },
  { day: 'Friday', room: 'E2-321', startSlot: 16, durationSlots: 2, courseTitle: 'Robotic Elements Design', sectionLabel: '5th BSRAI Sec A', sections: ['5th BSRAI Sec A'], instructor: 'Mr. Anwar Ul Hassan' },

  { day: 'Friday', room: 'E2-425', startSlot: 1, durationSlots: 4, courseTitle: 'Numerical Computing With Python', sectionLabel: '3rd BSRAI Sec A', sections: ['3rd BSRAI Sec A'], instructor: 'Mr. Asim Maqsood' },
  { day: 'Friday', room: 'E2-425', startSlot: 5, durationSlots: 4, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSES Sec B', sections: ['5th BSES Sec B'], instructor: 'Dr. Muhammad Awais' },
  { day: 'Friday', room: 'E2-425', startSlot: 12, durationSlots: 3, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSES Sec A', sections: ['3rd BSES Sec A'], instructor: 'Mr. Muhammad Usman Hanif' },

  { day: 'Friday', room: 'ITC-514', startSlot: 6, durationSlots: 4, courseTitle: 'ICT and Prompt Engineering', sectionLabel: '1st BSES Sec A', sections: ['1st BSES Sec A'], instructor: 'Ms. Samawal Razi' },
  { day: 'Friday', room: 'ITC-514', startSlot: 12, durationSlots: 4, courseTitle: 'ICT and Programming', sectionLabel: '1st BSRAI Sec A', sections: ['1st BSRAI Sec A'], instructor: 'Ms. Samawal Razi' },

  { day: 'Friday', room: 'E2-504', startSlot: 0, durationSlots: 3, courseTitle: 'Materials and Manufacturing Methods', sectionLabel: '5th BSRAI Sec A', sections: ['5th BSRAI Sec A'], instructor: 'Hafiz Waqas Khalid' },
  { day: 'Friday', room: 'E2-504', startSlot: 4, durationSlots: 2, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSES Sec E', sections: ['1st BSES Sec E'], instructor: 'Mr. Waseem Ahmad' },
  { day: 'Friday', room: 'E2-504', startSlot: 12, durationSlots: 3, courseTitle: 'Materials and Manufacturing Methods', sectionLabel: '5th BSRAI Sec B', sections: ['5th BSRAI Sec B'], instructor: 'Hafiz Waqas Khalid' },

  { day: 'Friday', room: 'ITLAB E1-205', startSlot: 0, durationSlots: 5, courseTitle: 'Numerical Computing with Python', sectionLabel: '3rd BSRAI Sec D', sections: ['3rd BSRAI Sec D'], instructor: 'Ms. Roufa Asghar', isLab: true },
  { day: 'Friday', room: 'ITLAB E1-205', startSlot: 6, durationSlots: 4, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSRAI Sec A', sections: ['3rd BSRAI Sec A'], instructor: 'Mr. Shahid Khan', isLab: true },
  { day: 'Friday', room: 'ITLAB E1-205', startSlot: 12, durationSlots: 4, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSRAI Sec B', sections: ['3rd BSRAI Sec B'], instructor: 'Ms. Roufa Asghar', isLab: true },

  { day: 'Friday', room: 'ITLAB E1-206', startSlot: 0, durationSlots: 5, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSRAI Sec C', sections: ['3rd BSRAI Sec C'], instructor: 'Mr. Shahid Khan', isLab: true },
  { day: 'Friday', room: 'ITLAB E1-206', startSlot: 6, durationSlots: 4, courseTitle: 'Numerical Computing with Python', sectionLabel: '3rd BSRAI Sec C', sections: ['3rd BSRAI Sec C'], instructor: 'Mr. Asim Maqsood', isLab: true },
  { day: 'Friday', room: 'ITLAB E1-206', startSlot: 16, durationSlots: 4, courseTitle: 'Operating System', sectionLabel: '5th BSES Sec D', sections: ['5th BSES Sec D'], instructor: 'Mr. Muhammad Usman Hanif', isLab: true },

  { day: 'Friday', room: 'ITLAB E1-307', startSlot: 0, durationSlots: 6, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSRAI Sec C', sections: ['5th BSRAI Sec C'], instructor: 'Mr. Atteq Ur Rehman', isLab: true },
  { day: 'Friday', room: 'ITLAB E1-307', startSlot: 6, durationSlots: 4, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSRAI Sec A', sections: ['5th BSRAI Sec A'], instructor: 'Mr. Atteq Ur Rehman', isLab: true },
  { day: 'Friday', room: 'ITLAB E1-307', startSlot: 12, durationSlots: 4, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSES Sec A', sections: ['5th BSES Sec A'], instructor: 'Mr. Atique ur Rehman', isLab: true },

  { day: 'Friday', room: 'ITLAB E2-502', startSlot: 0, durationSlots: 5, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSES Sec B', sections: ['5th BSES Sec B'], instructor: 'Mr. Ali Hassan', isLab: true },
  { day: 'Friday', room: 'AI Lab 502 (Shahida Hall)', startSlot: 5, durationSlots: 5, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSES Sec C', sections: ['5th BSES Sec C'], instructor: 'Mr. Ali Hassan', isLab: true },

  { day: 'Friday', room: 'Project LAB E1-404', startSlot: 0, durationSlots: 5, courseTitle: 'Embedded Software Systems', sectionLabel: '5th BSRAI Sec B', sections: ['5th BSRAI Sec B'], instructor: 'Mr. Layeq Ali', isLab: true },
  { day: 'Friday', room: 'Project LAB E1-404', startSlot: 5, durationSlots: 5, courseTitle: 'Secure Embedded Systems', sectionLabel: '6th BSES Sec A (6th+7th)', sections: ['6th BSES Sec A', '7th BSES Sec A'], instructor: 'Dr. Sohaib Aslam', isLab: true },
  { day: 'Friday', room: 'Project LAB E1-404', startSlot: 12, durationSlots: 5, courseTitle: 'Python for Embedded Systems', sectionLabel: '6th BSES Sec A', sections: ['6th BSES Sec A'], instructor: 'Dr. Tahir Akram', isLab: true },

  { day: 'Friday', room: 'Electro & Communi LAB E1-105', startSlot: 0, durationSlots: 5, courseTitle: 'Power Electronics', sectionLabel: '4th BSRAI Sec B', sections: ['4th BSRAI Sec B'], instructor: 'Dr. Ghulam Shabbir', isLab: true },
  { day: 'Friday', room: 'Electro & Communi LAB E1-105', startSlot: 5, durationSlots: 5, courseTitle: 'Power Electronics', sectionLabel: '4th BSRAI Sec A', sections: ['4th BSRAI Sec A'], instructor: 'Dr. Ghulam Shabbir', isLab: true },

  { day: 'Friday', room: 'Electrical Circuits Lab E1-107', startSlot: 0, durationSlots: 5, courseTitle: 'Embedded Software Systems Lab', sectionLabel: '4th BSES Sec B', sections: ['4th BSES Sec B'], instructor: 'Mr. Abdul Hannan', isLab: true },
  { day: 'Friday', room: 'Electrical Circuits Lab E1-107', startSlot: 5, durationSlots: 5, courseTitle: 'Embedded Software Systems Lab', sectionLabel: '4th BSES Sec A', sections: ['4th BSES Sec A'], instructor: 'Mr. Abdul Hannan', isLab: true },
  { day: 'Friday', room: 'Electrical Circuits Lab E1-107', startSlot: 12, durationSlots: 5, courseTitle: 'Embedded Systems Development', sectionLabel: '5th BSES Sec B', sections: ['5th BSES Sec B'], instructor: 'Mr. Layeq Ali', isLab: true },

  { day: 'Friday', room: 'IT Lab E2-209', startSlot: 12, durationSlots: 4, courseTitle: 'System On-Chip Design', sectionLabel: '5th BSES Sec D', sections: ['5th BSES Sec D'], instructor: 'Mr. Abdul Hannan', notedRoom: 'Power System LAB E1-305', isLab: true },

  { day: 'Friday', room: 'Embedded Systems LAB E1-106', startSlot: 0, durationSlots: 5, courseTitle: 'Introduction to Embedded Systems', sectionLabel: '3rd BSES Sec A', sections: ['3rd BSES Sec A'], instructor: 'Dr. Tahir Akram', isLab: true },
  { day: 'Friday', room: 'Embedded Systems LAB E1-106', startSlot: 5, durationSlots: 5, courseTitle: 'Digital Logic Design', sectionLabel: '2nd BSES Sec B', sections: ['2nd BSES Sec B'], instructor: 'Ms. Ayesha Awan', isLab: true },
  { day: 'Friday', room: 'Embedded Systems LAB E1-106', startSlot: 12, durationSlots: 5, courseTitle: 'Introduction to Embedded Systems', sectionLabel: '3rd BSES Sec C', sections: ['3rd BSES Sec C'], instructor: 'Mr. Zeeshan Malik', isLab: true },

  // ==================== SATURDAY ====================
  { day: 'Saturday', room: 'E2-315', startSlot: 4, durationSlots: 3, courseTitle: 'Object Oriented Design', sectionLabel: '3rd BSES Sec D', sections: ['3rd BSES Sec D'], instructor: 'Mr. Wisal Khan' },
  { day: 'Saturday', room: 'E2-315', startSlot: 7, durationSlots: 4, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSES Sec D', sections: ['5th BSES Sec D'], instructor: 'Dr. Muhammad Awais' },
  { day: 'Saturday', room: 'E2-315', startSlot: 11, durationSlots: 4, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSRAI Sec B', sections: ['5th BSRAI Sec B'], instructor: 'Dr. Muhammad Awais' },

  { day: 'Saturday', room: 'E2-321', startSlot: 2, durationSlots: 4, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSES Sec D', sections: ['1st BSES Sec D'], instructor: 'Dr. Adeel Saleem' },
  { day: 'Saturday', room: 'E2-321', startSlot: 9, durationSlots: 2, courseTitle: 'Computer Architecture', sectionLabel: '4th BSES Sec A', sections: ['4th BSES Sec A'], instructor: 'Mr. Wisal Khan' },
  { day: 'Saturday', room: 'E2-321', startSlot: 12, durationSlots: 3, courseTitle: 'Computer Architecture', sectionLabel: '4th BSES Sec B', sections: ['4th BSES Sec B'], instructor: 'Mr. Wisal Khan' },

  { day: 'Saturday', room: 'E2-425', startSlot: 0, durationSlots: 3, courseTitle: 'Materials and Manufacturing Methods', sectionLabel: '5th BSRAI Sec B', sections: ['5th BSRAI Sec B'], instructor: 'Hafiz Waqas Khalid' },

  { day: 'Saturday', room: 'ITLAB E1-205', startSlot: 0, durationSlots: 4, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSES Sec D', sections: ['5th BSES Sec D'], instructor: 'Mr. Ali Hassan Sherazi', isLab: true },
  { day: 'Saturday', room: 'ITLAB E1-205', startSlot: 12, durationSlots: 5, courseTitle: 'ICT and Prompt Engineering', sectionLabel: '1st BSES Sec D', sections: ['1st BSES Sec D'], instructor: 'Mr. M Amjad Khan', isLab: true },

  { day: 'Saturday', room: 'ITLAB E1-206', startSlot: 1, durationSlots: 5, courseTitle: 'Numerical Computing With Python', sectionLabel: '3rd BSRAI Sec B', sections: ['3rd BSRAI Sec B'], instructor: 'Mr. Asim Maqsood', isLab: true },
  { day: 'Saturday', room: 'ITLAB E1-206', startSlot: 6, durationSlots: 5, courseTitle: 'Numerical Computing With Python', sectionLabel: '3rd BSRAI Sec A', sections: ['3rd BSRAI Sec A'], instructor: 'Mr. Asim Maqsood', isLab: true },
  { day: 'Saturday', room: 'ITLAB E1-206', startSlot: 11, durationSlots: 5, courseTitle: 'Numerical Computing Systems', sectionLabel: '3rd BSES Sec B', sections: ['3rd BSES Sec B'], instructor: 'Ms. Roufa Asghar', isLab: true },

  { day: 'Saturday', room: 'ITLAB E2-504', startSlot: 6, durationSlots: 4, courseTitle: 'Introduction of Artificial Intelligence', sectionLabel: '5th BSRAI Sec B', sections: ['5th BSRAI Sec B'], instructor: 'Mr. Ali Hassan Sherazi', isLab: true },

  { day: 'Saturday', room: 'Electro & Communi LAB E1-105', startSlot: 1, durationSlots: 5, courseTitle: 'Integrated Circuits', sectionLabel: '4th BSES Sec A', sections: ['4th BSES Sec A'], instructor: 'Mr. Muhammad Muti Ur Rauf', isLab: true },
  { day: 'Saturday', room: 'Electro & Communi LAB E1-105', startSlot: 6, durationSlots: 5, courseTitle: 'Integrated Circuits', sectionLabel: '4th BSES Sec B', sections: ['4th BSES Sec B'], instructor: 'Mr. Muhammad Muti Ur Rauf', isLab: true },

  { day: 'Saturday', room: 'Project LAB E1-404', startSlot: 1, durationSlots: 5, courseTitle: 'System On-Chip Design', sectionLabel: '5th BSES Sec C', sections: ['5th BSES Sec C'], instructor: 'Mr. Nouman Akbar', isLab: true },
  { day: 'Saturday', room: 'Project LAB E1-404', startSlot: 6, durationSlots: 5, courseTitle: 'System On-Chip Design', sectionLabel: '5th BSES Sec A', sections: ['5th BSES Sec A'], instructor: 'Mr. Nouman Akbar', isLab: true },
  { day: 'Saturday', room: 'Project LAB E1-404', startSlot: 12, durationSlots: 5, courseTitle: 'System On-Chip Design', sectionLabel: '5th BSES Sec B', sections: ['5th BSES Sec B'], instructor: 'Mr. Nouman Akbar', isLab: true },

  { day: 'Saturday', room: 'Electronics & Embedded Lab E1-401', startSlot: 0, durationSlots: 5, courseTitle: 'Embedded Systems Development', sectionLabel: '5th BSES Sec A', sections: ['5th BSES Sec A'], instructor: 'Mr. Layeq Ali', isLab: true },
  { day: 'Saturday', room: 'Electronics & Embedded Lab E1-401', startSlot: 6, durationSlots: 5, courseTitle: 'Embedded Systems Development', sectionLabel: '5th BSES Sec B', sections: ['5th BSES Sec B'], instructor: 'Mr. Layeq Ali', isLab: true },
  { day: 'Saturday', room: 'Electronics & Embedded Lab E1-401', startSlot: 11, durationSlots: 5, courseTitle: 'Embedded Systems Development', sectionLabel: '5th BSES Sec C', sections: ['5th BSES Sec C'], instructor: 'Mr. Layeq Ali', isLab: true },

  { day: 'Saturday', room: 'Electrical Circuits Lab E1-107', startSlot: 1, durationSlots: 5, courseTitle: 'Embedded Software Systems Lab', sectionLabel: '4th BSES Sec B', sections: ['4th BSES Sec B'], instructor: 'Mr. Abdul Hannan', isLab: true },
  { day: 'Saturday', room: 'Electrical Circuits Lab E1-107', startSlot: 6, durationSlots: 5, courseTitle: 'Linear Circuit and Network Analysis', sectionLabel: '1st BSES Sec D', sections: ['1st BSES Sec D'], instructor: 'Dr. Adeel Saleem', isLab: true },
  { day: 'Saturday', room: 'Electrical Circuits Lab E1-107', startSlot: 12, durationSlots: 6, courseTitle: 'Embedded Software Systems Lab', sectionLabel: '4th BSES Sec A', sections: ['4th BSES Sec A'], instructor: 'Mr. Abdul Hannan', isLab: true },

  { day: 'Saturday', room: 'Embedded Systems LAB E1-106', startSlot: 1, durationSlots: 5, courseTitle: 'Introduction to Embedded Systems', sectionLabel: '3rd BSES Sec B', sections: ['3rd BSES Sec B'], instructor: 'Dr. Tahir Akram', isLab: true },
  { day: 'Saturday', room: 'Embedded Systems LAB E1-106', startSlot: 6, durationSlots: 5, courseTitle: 'Digital System Design', sectionLabel: '3rd BSES Sec D', sections: ['3rd BSES Sec D'], instructor: 'Mr. Abdul Hannan', isLab: true },
  { day: 'Saturday', room: 'Embedded Systems LAB E1-106', startSlot: 11, durationSlots: 5, courseTitle: 'Introduction to Embedded Systems', sectionLabel: '3rd BSES Sec C', sections: ['3rd BSES Sec C'], instructor: 'Dr. Tahir Akram', isLab: true },

  // ==================== SUNDAY ====================
  { day: 'Sunday', room: 'E2-504', startSlot: 1, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSES Sec D', sections: ['1st BSES Sec D'], instructor: 'Dr. Muhammad Rafaqat' },
  { day: 'Sunday', room: 'E2-504', startSlot: 4, durationSlots: 3, courseTitle: 'Calculus and Analytical Geometry', sectionLabel: '1st BSES Sec D', sections: ['1st BSES Sec D'], instructor: 'Dr. Muhammad Rafaqat' },
  { day: 'Sunday', room: 'E2-504', startSlot: 9, durationSlots: 2, courseTitle: 'English Composition and Comprehension', sectionLabel: '1st BSES Sec D', sections: ['1st BSES Sec D'], instructor: 'Mr. Jawad Khan Niazi' },
  { day: 'Sunday', room: 'E2-504', startSlot: 11, durationSlots: 4, courseTitle: 'ICT and Prompt Engineering', sectionLabel: '1st BSES Sec D', sections: ['1st BSES Sec D'], instructor: 'Mr. M Amjad Khan' },

  { day: 'Sunday', room: 'E2-425', startSlot: 1, durationSlots: 3, courseTitle: 'Expository Writing', sectionLabel: '5th BSES Sec D', sections: ['5th BSES Sec D'], instructor: 'Mr. Jawad Khan Niazi' },
  { day: 'Sunday', room: 'E2-425', startSlot: 4, durationSlots: 3, courseTitle: 'Expository Writing', sectionLabel: '5th BSES Sec D', sections: ['5th BSES Sec D'], instructor: 'Mr. Jawad Khan Niazi' },
  { day: 'Sunday', room: 'E2-425', startSlot: 8, durationSlots: 3, courseTitle: 'Numerical Computing Systems', sectionLabel: '3rd BSES Sec D', sections: ['3rd BSES Sec D'], instructor: 'Mr. Arsalan Ilyas' },
  { day: 'Sunday', room: 'E2-425', startSlot: 11, durationSlots: 3, courseTitle: 'Electronic Devices and Applications', sectionLabel: '3rd BSES Sec D', sections: ['3rd BSES Sec D'], instructor: 'Mr. Arsalan Ilyas' },

  { day: 'Sunday', room: 'ITLAB E1-205', startSlot: 7, durationSlots: 2, courseTitle: 'English Composition and Comprehension', sectionLabel: '1st BSES Sec D', sections: ['1st BSES Sec D'], instructor: 'Mr. Jawad Khan Niazi', isLab: true },
  { day: 'Sunday', room: 'ITLAB E1-205', startSlot: 14, durationSlots: 4, courseTitle: 'Numerical Computing Systems', sectionLabel: '3rd BSES Sec D', sections: ['3rd BSES Sec D'], instructor: 'Mr. Arsalan Ilyas', isLab: true },

  { day: 'Sunday', room: 'Embedded Systems LAB E1-106', startSlot: 0, durationSlots: 4, courseTitle: 'Electronic Devices and Applications', sectionLabel: '3rd BSES Sec D', sections: ['3rd BSES Sec D'], instructor: 'Mr. Arsalan Ilyas', isLab: true },
  { day: 'Sunday', room: 'Embedded Systems LAB E1-106', startSlot: 4, durationSlots: 5, courseTitle: 'Digital System Design', sectionLabel: '3rd BSES Sec D', sections: ['3rd BSES Sec D'], instructor: 'Mr. Abdul Hannan', isLab: true },
];

export const FALL_2026_SESSIONS: CourseSession[] = RAW_SESSIONS.map((s, idx) => ({
  id: `f26-${String(idx + 1).padStart(3, '0')}`,
  courseTitle: s.courseTitle,
  sections: s.sections,
  sectionLabel: s.sectionLabel,
  instructor: normalizeInstructor(s.instructor),
  day: s.day,
  startSlot: s.startSlot,
  durationSlots: s.durationSlots,
  room: normalizeRoomName(s.room),
  notedRoom: s.notedRoom ? normalizeRoomName(s.notedRoom) : undefined,
  isLab: Boolean(s.isLab),
  isOnline: Boolean(s.isOnline),
}));
