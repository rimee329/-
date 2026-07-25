import React, { useState, useMemo } from 'react';
import {
  AIPlanResponse,
  FilterOptions,
  GradeType,
  ProvinceType,
  RecommendedPlace,
  PROVINCE_LIST,
} from './types';
import { REAL_FIELD_TRIP_PLACES } from './data/placesData';
import { CURRICULUM_STANDARDS } from './data/curriculumData';

import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { Top3Recommendations } from './components/Top3Recommendations';
import { PlaceCard } from './components/PlaceCard';
import { PlaceDetailModal } from './components/PlaceDetailModal';
import { AIPlanModal } from './components/AIPlanModal';
import { GuideModal } from './components/GuideModal';

import { List, BookOpen, AlertCircle, RefreshCw, Compass, Sparkles, MapPin } from 'lucide-react';

export default function App() {
  // Main Filter Options State
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    grade: '초등 3학년',
    selectedProvince: '전체',
    selectedCategory: '전체',
    searchQuery: '',
    sortBy: 'relevance',
  });

  // UI Modals & Active Detail Selections
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [selectedPlaceDetail, setSelectedPlaceDetail] = useState<RecommendedPlace | null>(null);

  // AI Plan Modal State
  const [isAIPlanModalOpen, setIsAIPlanModalOpen] = useState(false);
  const [isAIPlanLoading, setIsAIPlanLoading] = useState(false);
  const [aiPlanData, setAiPlanData] = useState<AIPlanResponse | null>(null);
  const [aiPlanPlace, setAiPlanPlace] = useState<RecommendedPlace | null>(null);

  // Filter & Compute Recommended Places
  const recommendations = useMemo(() => {
    const currentGradeStandards = CURRICULUM_STANDARDS.filter(
      (std) => std.grade === filterOptions.grade
    );

    let filtered = REAL_FIELD_TRIP_PLACES.filter((place) => {
      // 1. Filter by Grade suitability
      if (!place.targetGrades.includes(filterOptions.grade)) {
        return false;
      }

      // 2. Filter by Province
      if (
        filterOptions.selectedProvince !== '전체' &&
        place.province !== filterOptions.selectedProvince
      ) {
        return false;
      }

      // 3. Filter by Category
      if (
        filterOptions.selectedCategory !== '전체' &&
        place.category !== filterOptions.selectedCategory
      ) {
        return false;
      }

      // 4. Search Query Filter
      if (filterOptions.searchQuery.trim() !== '') {
        const query = filterOptions.searchQuery.toLowerCase();
        const matchName = place.name.toLowerCase().includes(query);
        const matchProvince = place.province.toLowerCase().includes(query);
        const matchCity = place.cityRegion.toLowerCase().includes(query);
        const matchAddress = place.address.toLowerCase().includes(query);
        const matchSummary = place.summary.toLowerCase().includes(query);
        const matchCategory = place.category.toLowerCase().includes(query);

        if (!matchName && !matchProvince && !matchCity && !matchAddress && !matchSummary && !matchCategory) {
          return false;
        }
      }

      return true;
    });

    // Compute matched standards for each place
    const evaluated: RecommendedPlace[] = filtered.map((place) => {
      const matchedStandards = currentGradeStandards.filter((std) =>
        place.achievementStandards.includes(std.code)
      );

      const matchedCount = matchedStandards.length;
      const score = Math.min(100, 70 + matchedCount * 12);

      return {
        ...place,
        relevanceScore: score,
        matchedStandardsCount: matchedCount,
        matchedStandardsDetails: matchedStandards,
      };
    });

    // Sort
    if (filterOptions.sortBy === 'name') {
      evaluated.sort((a, b) => a.name.localeCompare(b.name, 'ko'));
    } else {
      // Default 'relevance'
      evaluated.sort((a, b) => b.relevanceScore - a.relevanceScore);
    }

    return evaluated;
  }, [filterOptions]);

  // Compute Province Item Counts for Filter Bar Pills
  const provinceCounts = useMemo(() => {
    const counts: Record<ProvinceType | '전체', number> = {
      '전체': 0,
      '서울': 0,
      '경기': 0,
      '경남': 0,
      '경북': 0,
      '충남': 0,
      '충북': 0,
      '강원도': 0,
      '전남': 0,
      '전북': 0,
      '제주도': 0,
    };

    REAL_FIELD_TRIP_PLACES.forEach((place) => {
      if (place.targetGrades.includes(filterOptions.grade)) {
        counts['전체']++;
        if (counts[place.province] !== undefined) {
          counts[place.province]++;
        }
      }
    });

    return counts;
  }, [filterOptions.grade]);

  // Top 3 Recommendations
  const top3Places = useMemo(() => {
    return recommendations.slice(0, 3);
  }, [recommendations]);

  const handleFilterChange = (updated: Partial<FilterOptions>) => {
    setFilterOptions((prev) => ({ ...prev, ...updated }));
  };

  // Trigger Gemini API for AI Social Studies Lesson Plan
  const handleGenerateAIPlan = async (place: RecommendedPlace) => {
    setAiPlanPlace(place);
    setAiPlanData(null);
    setIsAIPlanModalOpen(true);
    setIsAIPlanLoading(true);

    try {
      const response = await fetch('/api/ai/plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          province: place.province,
          grade: filterOptions.grade,
          placeName: place.name,
          placeCategory: place.category,
          placeAddress: place.address,
          matchedStandards: place.matchedStandardsDetails.map((s) => `${s.code} ${s.title}`),
        }),
      });

      if (!response.ok) {
        throw new Error('AI Plan Request Failed');
      }

      const data: AIPlanResponse = await response.json();
      setAiPlanData(data);
    } catch (err) {
      console.error(err);
      // Fallback response if API call fails
      setAiPlanData({
        title: `2022 개정 사회과 [${filterOptions.grade}] ${place.name} 현장체험학습 계획서`,
        overview: `${place.province} ${place.cityRegion}에 위치한 ${place.name}에서 진행하는 ${filterOptions.grade} 사회과 교육과정 연계 탐구 답사 활동입니다.`,
        objectives: [
          '2022 개정 사회과 성취기준에 부합하는 현장 관람 및 모둠 탐구를 통한 교과 이해도 향상',
          '지역의 역사, 문화, 지리 및 사회 기관을 직접 답사하며 사회 현상에 대한 통찰력 함양',
          '현장 답사 수칙 준수 및 모둠 협동 탐구를 통한 민주시민 공동체 역량 강화',
        ],
        matchedStandardsDetail: place.matchedStandardsDetails.map((s) => ({
          code: s.code,
          name: `${s.title} - ${s.description}`,
        })),
        itinerary: [
          { time: '09:00 - 09:30', activity: '학교 집결, 안전교육 및 현장 답사지 안내', note: '인원 점검' },
          { time: '09:30 - 10:30', activity: `${place.name} 이동 및 입장`, note: `버스 탑승 / 질서 지킴` },
          { time: '10:30 - 12:00', activity: '주요 사회과 유물·전시·체험관 탐구 활동', note: '답사 학습지 작성' },
          { time: '12:00 - 13:00', activity: '중식 및 야외 문화 탐방', note: '지정 장소 식사' },
          { time: '13:00 - 14:30', activity: '모둠별 사회과 주제 탐구 및 질의응답', note: '안전 유의' },
          { time: '14:30 - 15:30', activity: '학교 귀교 및 총평', note: '하교 지도' },
        ],
        preLearningQuestions: [
          '오늘 방문할 장소는 우리 지역/국가의 사회·역사·지리와 어떤 관련이 있나요?',
          '체험 장소에서 사회과 성취기준과 관련하여 조사하고 싶은 핵심 전시물/시설은 무엇인가요?',
          '공공장소에서 지켜야 할 관람 예절과 안전 약속은 무엇인가요?',
        ],
        postLearningActivities: [
          '사회과 현장 답사 학습지 완성 및 생각 나누기',
          '모둠별 탐구 사진을 활용한 뉴스레터 또는 카드뉴스 제작',
          '체험한 사회적·역사적 주제에 대한 교과 연계 토의 및 발표',
        ],
        safetyAndTips: [
          '이동 시 차량 내 안전띠 전원 착용 및 멀미약·비상약 준비',
          '전시관 내 보행 시 질서 유지 및 소란 행위 금지',
          '모둠별 이동 시 담당 교사 및 지도사와의 연락망 유지',
        ],
        teacherGuide: `${place.name}은(는) 대형버스 주차가 용이하고 학생들의 안전한 동선 확보가 우수한 사회과 체험학습 최적지입니다.`,
      });
    } finally {
      setIsAIPlanLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col">
      {/* Header */}
      <Header onOpenGuide={() => setIsGuideOpen(true)} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Filter Section */}
        <FilterBar
          filterOptions={filterOptions}
          onChangeFilter={handleFilterChange}
          provinceCounts={provinceCounts}
        />

        {/* TOP 3 Recommendations for Selected Province & Grade */}
        <Top3Recommendations
          topPlaces={top3Places}
          selectedProvince={filterOptions.selectedProvince}
          grade={filterOptions.grade}
          onSelectPlace={(place) => setSelectedPlaceDetail(place)}
          onGenerateAIPlan={handleGenerateAIPlan}
        />

        {/* Full Recommendation Places List */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between bg-white px-6 py-4 rounded-3xl border border-slate-100 shadow-xs">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-blue-600" />
              <h2 className="font-bold text-slate-800 text-sm sm:text-base">
                [{filterOptions.selectedProvince === '전체' ? '전국' : filterOptions.selectedProvince}] [{filterOptions.grade}] 추천 장소 목록 ({recommendations.length}곳)
              </h2>
            </div>

            <div className="text-xs text-slate-500 font-medium hidden sm:block">
              2022 개정 사회과 성취기준 연계 순 정렬
            </div>
          </div>

          {recommendations.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center space-y-4 shadow-xs">
              <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">
                선택한 조건([${filterOptions.selectedProvince}] / ${filterOptions.selectedCategory})에 해당하는 장소가 없습니다.
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                권역을 '전체'로 변경하거나 카테고리 필터를 조정해보세요.
              </p>
              <button
                id="reset-filter-btn"
                onClick={() =>
                  handleFilterChange({
                    selectedProvince: '전체',
                    selectedCategory: '전체',
                    searchQuery: '',
                  })
                }
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-blue-700 bg-blue-50 border border-blue-100 rounded-xl hover:bg-blue-100 transition-colors shadow-2xs"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>필터 초기화</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {recommendations.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  grade={filterOptions.grade}
                  onSelectPlace={(p) => setSelectedPlaceDetail(p)}
                  onGenerateAIPlan={handleGenerateAIPlan}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Clean Utility Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400 font-medium">
          <p>학교별 맞춤형 체험학습 장소 추천 (2022 개정 사회과 교육과정 연계)</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>도 단위 권역별 추천 시스템</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span>2026.07</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <PlaceDetailModal
        place={selectedPlaceDetail}
        grade={filterOptions.grade}
        onClose={() => setSelectedPlaceDetail(null)}
        onGenerateAIPlan={(place) => {
          setSelectedPlaceDetail(null);
          handleGenerateAIPlan(place);
        }}
      />

      <AIPlanModal
        isOpen={isAIPlanModalOpen}
        onClose={() => setIsAIPlanModalOpen(false)}
        isLoading={isAIPlanLoading}
        planData={aiPlanData}
        place={aiPlanPlace}
        grade={filterOptions.grade}
      />

      <GuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
}
