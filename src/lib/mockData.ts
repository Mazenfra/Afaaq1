export interface Stats {
  schoolCount: number;
  studentCount: number;
  lessonCount: number;
  teacherCount: number;
}

export interface Level {
  id: string;
  name: string;
  nameAr: string;
  gradesMin: number;
  gradesMax: number;
  color: string;
}

export interface Lesson {
  id: string;
  levelId: string;
  weekNumber: number;
  title: string;
  titleAr: string;
  objective: string;
  objectiveAr: string;
  buildType: string;
  teacherNotes: string;
  teacherNotesAr: string;
  challenge: string;
  challengeAr: string;
  reflections: string;
  reflectionsAr: string;
  thumbnailUrl: string;
  createdAt: string;
}

export interface DashboardData {
  totalLessons: number;
  completedLessons: number;
  totalStudents: number;
  averageRating: number;
}

export interface Announcement {
  id: string;
  title: string;
  titleAr: string;
  content: string;
  contentAr: string;
  createdAt: string;
}

// Mock data
export const mockStats: Stats = {
  schoolCount: 150,
  studentCount: 5000,
  lessonCount: 72,
  teacherCount: 300
};

export const mockLevels: Level[] = [
  {
    id: "1",
    name: "Starter Kit",
    nameAr: "طقم البداية",
    gradesMin: 1,
    gradesMax: 3,
    color: "teal"
  },
  {
    id: "2", 
    name: "Builder Kit",
    nameAr: "طقم البناء",
    gradesMin: 4,
    gradesMax: 6,
    color: "orange"
  },
  {
    id: "3",
    name: "Engineer Kit", 
    nameAr: "طقم المهندس",
    gradesMin: 7,
    gradesMax: 9,
    color: "red"
  }
];

export const mockLessons: Lesson[] = [
  {
    id: "1",
    levelId: "1",
    weekNumber: 1,
    title: "Introduction to Simple Machines",
    titleAr: "مقدمة في الآلات البسيطة",
    objective: "Students will learn about basic mechanical concepts through hands-on building.",
    objectiveAr: "سيتعلم الطلاب المفاهيم الميكانيكية الأساسية من خلال البناء العملي.",
    buildType: "Simple Machine",
    teacherNotes: "Focus on safety and teamwork during the building process.",
    teacherNotesAr: "ركز على السلامة والعمل الجماعي أثناء عملية البناء.",
    challenge: "Modify the machine to lift a heavier object.",
    challengeAr: "عدّل الآلة لرفع جسم أثقل.",
    reflections: "What did you learn about mechanical advantage?",
    reflectionsAr: "ماذا تعلمت عن الميزة الميكانيكية؟",
    thumbnailUrl: "",
    createdAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "2",
    levelId: "1", 
    weekNumber: 2,
    title: "Gears and Motion",
    titleAr: "التروس والحركة",
    objective: "Explore how gears transfer motion and power.",
    objectiveAr: "استكشف كيف تنقل التروس الحركة والقوة.",
    buildType: "Gear System",
    teacherNotes: "Demonstrate gear ratios with different sized gears.",
    teacherNotesAr: "وضح نسب التروس مع أحجام مختلفة من التروس.",
    challenge: "Create a gear system that changes direction.",
    challengeAr: "أنشئ نظام تروس يغير الاتجاه.",
    reflections: "How do gear ratios affect speed and power?",
    reflectionsAr: "كيف تؤثر نسب التروس على السرعة والقوة؟",
    thumbnailUrl: "",
    createdAt: "2024-01-08T00:00:00Z"
  }
];

export const mockDashboardData: DashboardData = {
  totalLessons: 72,
  completedLessons: 45,
  totalStudents: 120,
  averageRating: 4.8
};

export const mockAnnouncements: Announcement[] = [
  {
    id: "1",
    title: "New Curriculum Update",
    titleAr: "تحديث المنهج الجديد",
    content: "We've added new interactive lessons for advanced students.",
    contentAr: "لقد أضفنا دروس تفاعلية جديدة للطلاب المتقدمين.",
    createdAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "2", 
    title: "Teacher Training Workshop",
    titleAr: "ورشة تدريب المعلمين",
    content: "Join our upcoming workshop on implementing STEAM education.",
    contentAr: "انضم إلى ورشة العمل القادمة حول تطبيق تعليم STEAM.",
    createdAt: "2024-01-10T00:00:00Z"
  }
];

// Mock data mapping
export const mockDataMap: Record<string, any> = {
  '/api/public/stats': mockStats,
  '/api/public/levels': mockLevels,
  '/api/lessons': mockLessons,
  '/api/dashboard': mockDashboardData,
  '/api/announcements': { announcements: mockAnnouncements },
  '/api/teacher/lessons': { lessons: mockLessons },
  '/api/teacher/levels': { levels: mockLevels }
};
