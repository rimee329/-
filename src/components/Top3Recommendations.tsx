import React from 'react';
import { RecommendedPlace, GradeType, ProvinceType } from '../types';
import { Award, MapPin, BookCheck, Sparkles, ChevronRight } from 'lucide-react';

interface Top3RecommendationsProps {
  topPlaces: RecommendedPlace[];
  selectedProvince: ProvinceType | '전체';
  grade: GradeType;
  onSelectPlace: (place: RecommendedPlace) => void;
  onGenerateAIPlan: (place: RecommendedPlace) => void;
}

export const Top3Recommendations: React.FC<Top3RecommendationsProps> = ({
  topPlaces,
  selectedProvince,
  grade,
  onSelectPlace,
  onGenerateAIPlan,
}) => {
  if (topPlaces.length === 0) return null;

  const rankBadges = [
    { label: '대표 추천 1선', bg: 'bg-amber-500 text-white' },
    { label: '대표 추천 2선', bg: 'bg-slate-700 text-white' },
    { label: '대표 추천 3선', bg: 'bg-blue-600 text-white' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-blue-50 text-blue-700 rounded-lg border border-blue-100">
              <Award className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-slate-800">
              [{selectedProvince === '전체' ? '전국' : selectedProvince}] [{grade}] 사회과 주요 추천 장소 3선
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            2022 개정 사회과 성취기준 및 단원 학습목표 연계 적합도 평가 최상위 추천 장소입니다.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full self-start sm:self-auto">
          <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
          <span>사회과 성취기준 매칭 완료</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {topPlaces.slice(0, 3).map((place, idx) => {
          const rank = rankBadges[idx] || rankBadges[2];

          return (
            <div
              key={place.id}
              id={`top-recommendation-card-${idx + 1}`}
              className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col gap-4 relative group"
            >
              {/* Top Row: Province Badge + Category */}
              <div className="flex justify-between items-center">
                <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-[11px] font-bold rounded-lg border border-blue-100 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-blue-600" />
                  {place.province} {place.cityRegion}
                </span>
                <span className="px-2.5 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold rounded-md uppercase border border-amber-100/60">
                  {place.category}
                </span>
              </div>

              {/* Title & Location */}
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">
                  {place.name}
                </h3>
                <p className="text-xs text-slate-500 truncate">{place.address}</p>
              </div>

              {/* Image Preview Thumbnail */}
              <div className="relative h-36 rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src={place.imageUrl}
                  alt={place.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2.5 left-2.5">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold shadow-2xs ${rank.bg}`}>
                    {rank.label}
                  </span>
                </div>
                <div className="absolute bottom-2.5 right-2.5 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-semibold px-2 py-0.5 rounded-lg">
                  소요: {place.recommendedDuration}
                </div>
              </div>

              {/* Matched Standards Box */}
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-tighter text-slate-500 mb-1.5">
                    <span className="flex items-center gap-1">
                      <BookCheck className="w-3.5 h-3.5 text-blue-600" />
                      연계 성취기준 ({place.matchedStandardsCount}개)
                    </span>
                    <span className="text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100 font-bold">
                      매칭도 {place.relevanceScore}점
                    </span>
                  </div>

                  {place.matchedStandardsDetails.length > 0 ? (
                    <div className="space-y-1">
                      {place.matchedStandardsDetails.slice(0, 2).map((std) => (
                        <p key={std.code} className="text-xs text-slate-600 leading-relaxed font-medium line-clamp-2">
                          <span className="font-bold text-slate-800 mr-1">[{std.code}]</span>
                          {std.title}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 italic">
                      사회과 표준 교육활동 연계 장소
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 mt-auto pt-1">
                <button
                  id={`top-recommend-detail-btn-${idx + 1}`}
                  onClick={() => onSelectPlace(place)}
                  className="w-full py-2.5 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-1"
                >
                  <span>상세 보기</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <button
                  id={`top-recommend-ai-plan-btn-${idx + 1}`}
                  onClick={() => onGenerateAIPlan(place)}
                  className="w-full py-2.5 bg-slate-900 text-white border border-slate-900 text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-2xs flex items-center justify-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>AI 수업계획서</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
