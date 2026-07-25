export type CategoryType = '박물관' | '미술관' | '과학관' | '체험관' | '역사/유적지' | '생태/자연' | '기타';

export type GradeType = 
  | '초등 3학년'
  | '초등 4학년'
  | '초등 5학년'
  | '초등 6학년'
  | '중학교 1학년'
  | '중학교 2학년'
  | '중학교 3학년'
  | '고등학교';

export type ProvinceType = 
  | '서울'
  | '경기'
  | '경남'
  | '경북'
  | '충남'
  | '충북'
  | '강원도'
  | '전남'
  | '전북'
  | '제주도';

export const PROVINCE_LIST: ProvinceType[] = [
  '서울',
  '경기',
  '경남',
  '경북',
  '충남',
  '충북',
  '강원도',
  '전남',
  '전북',
  '제주도'
];

export interface School {
  id: string;
  name: string;
  region: string;
  address: string;
  lat: number;
  lng: number;
  level: string;
}

export interface AchievementStandard {
  code: string; // e.g. "[4사06-02]"
  subject: string; // "사회", "역사", "지리", "통합사회"
  grade: GradeType;
  title: string;
  description: string;
}

export interface FieldTripPlace {
  id: string;
  name: string;
  category: CategoryType;
  province: ProvinceType; // e.g. "경남", "서울"
  region?: string;
  cityRegion: string; // e.g. "진주시", "종로구"
  address: string;
  lat: number;
  lng: number;
  targetGrades: GradeType[];
  achievementStandards: string[]; // Codes of matching social studies achievement standards
  summary: string; // One line overview
  description: string; // Detailed educational value
  educationalPoints: string[]; // Key learning points for students
  recommendedDuration: string; // e.g., "2~3시간", "반일", "전일"
  busParking: boolean; // Bus parking availability
  admissionFee: string; // Fee structure (e.g., "학생 2,000원 / 교사 무료")
  contact: string;
  website: string;
  imageUrl: string;
}

export interface RecommendedPlace extends FieldTripPlace {
  distanceKm?: number;
  estimatedDriveTimeMins?: number;
  matchedStandardsCount: number; // How many standards match the grade
  matchedStandardsDetails: AchievementStandard[]; // Full matched standard objects
  relevanceScore: number; // Score based on standard matches
}

export interface FilterOptions {
  grade: GradeType;
  selectedProvince: ProvinceType | '전체';
  selectedCategory: CategoryType | '전체';
  searchQuery: string;
  sortBy: 'relevance' | 'name';
  school?: School | null;
  maxRadiusKm?: number;
  selectedCategories?: CategoryType[];
}

export interface AIPlanRequest {
  grade: GradeType;
  province?: ProvinceType;
  placeName: string;
  placeCategory: string;
  placeAddress: string;
  matchedStandards: string[];
}

export interface AIPlanResponse {
  title: string;
  overview: string;
  objectives: string[];
  matchedStandardsDetail: { code: string; name: string }[];
  itinerary: { time: string; activity: string; note: string }[];
  preLearningQuestions: string[];
  postLearningActivities: string[];
  safetyAndTips: string[];
  teacherGuide: string;
}
