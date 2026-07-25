import React from 'react';
import { RecommendedPlace, GradeType } from '../types';
import { MapPin, BookCheck, Clock, Sparkles, ChevronRight, CheckCircle2, Bus } from 'lucide-react';

interface PlaceCardProps {
  place: RecommendedPlace;
  grade: GradeType;
  onSelectPlace: (place: RecommendedPlace) => void;
  onGenerateAIPlan: (place: RecommendedPlace) => void;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({
  place,
  grade,
  onSelectPlace,
  onGenerateAIPlan,
}) => {
  return (
    <div
      id={`place-card-${place.id}`}
      className="bg-white rounded-3xl border border-slate-100 p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row gap-5 group"
    >
      {/* Thumbnail Image */}
      <div className="sm:w-52 h-44 sm:h-auto relative shrink-0 rounded-2xl overflow-hidden bg-slate-100">
        <img
          src={place.imageUrl}
          alt={place.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2.5 left-2.5">
          <span className="px-2.5 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold rounded-md uppercase border border-amber-100/60 shadow-2xs">
            {place.category}
          </span>
        </div>
        <div className="absolute bottom-2.5 left-2.5 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-semibold px-2 py-0.5 rounded-lg flex items-center gap-1">
          <Clock className="w-3 h-3 text-slate-300" />
          <span>{place.recommendedDuration}</span>
        </div>
      </div>

      {/* Main Details */}
      <div className="flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3
              onClick={() => onSelectPlace(place)}
              className="text-base sm:text-lg font-bold text-slate-800 hover:text-blue-600 transition-colors cursor-pointer"
            >
              {place.name}
            </h3>

            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className="text-blue-700 bg-blue-50 px-2.5 py-1 rounded-xl border border-blue-100 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                {place.province} {place.cityRegion}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-500 mt-1 line-clamp-1">{place.summary}</p>
          <p className="text-[11px] text-slate-400 mt-0.5 truncate">{place.address}</p>
        </div>

        {/* Matched Standards Box */}
        <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span className="flex items-center gap-1">
              <BookCheck className="w-3.5 h-3.5 text-blue-600" />
              {grade} 사회과 성취기준 ({place.matchedStandardsCount}개 매칭)
            </span>
            <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
              <Bus className="w-3 h-3 text-slate-400" />
              대형버스: {place.busParking ? '주차 가능' : '사전 문의'}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {place.matchedStandardsDetails.length > 0 ? (
              place.matchedStandardsDetails.map((std) => (
                <span
                  key={std.code}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100"
                  title={std.description}
                >
                  <CheckCircle2 className="w-3 h-3 text-blue-600" />
                  {std.code} {std.title}
                </span>
              ))
            ) : (
              <span className="text-[11px] text-slate-500 italic">
                2022 개정 사회과 창의적 체험학습 및 지역 탐방 연계 장소
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-1 text-xs">
          <span className="text-slate-500 text-[11px] hidden sm:inline font-medium">
            입장료: {place.admissionFee}
          </span>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              id={`place-card-detail-btn-${place.id}`}
              onClick={() => onSelectPlace(place)}
              className="px-4 py-2 font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-1 shadow-2xs"
            >
              <span>상세 보기</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <button
              id={`place-card-plan-btn-${place.id}`}
              onClick={() => onGenerateAIPlan(place)}
              className="px-4 py-2 font-bold text-white bg-slate-900 border border-slate-900 hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-1 shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>AI 수업계획서</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
