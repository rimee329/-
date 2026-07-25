import React from 'react';
import { RecommendedPlace, GradeType } from '../types';
import {
  X,
  MapPin,
  Bus,
  Clock,
  BookCheck,
  Phone,
  Globe,
  Sparkles,
  ParkingCircle,
  CreditCard,
  CheckCircle2,
} from 'lucide-react';

interface PlaceDetailModalProps {
  place: RecommendedPlace | null;
  grade: GradeType;
  onClose: () => void;
  onGenerateAIPlan: (place: RecommendedPlace) => void;
}

export const PlaceDetailModal: React.FC<PlaceDetailModalProps> = ({
  place,
  grade,
  onClose,
  onGenerateAIPlan,
}) => {
  if (!place) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full my-auto overflow-hidden border border-slate-100 flex flex-col max-h-[92vh]">
        {/* Top Header Banner */}
        <div className="relative h-48 sm:h-60 bg-slate-900 shrink-0">
          <img
            src={place.imageUrl}
            alt={place.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          <button
            id="close-place-detail-modal-btn"
            onClick={onClose}
            className="absolute top-3 right-3 p-2 text-white bg-slate-900/60 hover:bg-slate-900 rounded-full transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-white shadow-2xs">
                {place.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-600 text-white shadow-2xs">
                {place.province} {place.cityRegion}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-800 text-white shadow-2xs">
                {grade} 사회과 연계
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight drop-shadow-xs">
              {place.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 mt-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              {place.address}
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-800">
          {/* Key Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center">
            <div>
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">권역 위치</div>
              <div className="text-sm font-bold text-blue-700 mt-1">
                {place.province} ({place.cityRegion})
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">권장 관람시간</div>
              <div className="text-sm font-bold text-blue-700 mt-1">
                {place.recommendedDuration}
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">사회과 성취기준</div>
              <div className="text-sm font-bold text-blue-700 mt-1">
                {place.matchedStandardsCount}개 매칭
              </div>
            </div>
          </div>

          {/* Educational Value & Summary */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <BookCheck className="w-4 h-4 text-blue-600" />
              체험학습 개요 및 교육적 가치
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100 font-normal">
              {place.description}
            </p>
          </div>

          {/* Matched Curriculum Standards */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-blue-600" />
              [{grade}] 사회과 교육과정 연계 성취기준 세부 내용
            </h3>
            <div className="space-y-2">
              {place.matchedStandardsDetails.length > 0 ? (
                place.matchedStandardsDetails.map((std) => (
                  <div
                    key={std.code}
                    className="p-3.5 bg-blue-50/50 rounded-2xl border border-blue-100/80 flex items-start gap-3"
                  >
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-600 text-white shrink-0 mt-0.5">
                      {std.code}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-slate-800">
                        [{std.subject}] {std.title}
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                        {std.description}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-500 italic">
                  본 장소는 2022 개정 사회과 및 창의적 체험학습 지역 탐구 활동으로 검증된 현장입니다.
                </div>
              )}
            </div>
          </div>

          {/* Key Learning Points */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              학생 현장 학습 포인트
            </h3>
            <ul className="space-y-1.5 pl-1">
              {place.educationalPoints.map((pt, i) => (
                <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5"></span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Teacher Practical Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs">
            <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <ParkingCircle className="w-4 h-4 text-slate-500 shrink-0" />
              <div>
                <span className="font-bold text-slate-900">대형버스 주차: </span>
                <span className="text-slate-600">
                  {place.busParking ? '가능 (단체 전용 주차장 보유)' : '사전 문의 필요'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <CreditCard className="w-4 h-4 text-slate-500 shrink-0" />
              <div>
                <span className="font-bold text-slate-900">입장료 안내: </span>
                <span className="text-slate-600">{place.admissionFee}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <Phone className="w-4 h-4 text-slate-500 shrink-0" />
              <div>
                <span className="font-bold text-slate-900">문의 전화: </span>
                <span className="text-slate-600">{place.contact}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <Globe className="w-4 h-4 text-slate-500 shrink-0" />
              <div className="truncate">
                <span className="font-bold text-slate-900">공식 누리집: </span>
                <a
                  href={place.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 underline font-medium truncate"
                >
                  {place.website}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <button
            id="detail-modal-close-bottom-btn"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors"
          >
            닫기
          </button>

          <button
            id={`generate-ai-plan-modal-trigger-${place.id}`}
            onClick={() => {
              onGenerateAIPlan(place);
            }}
            className="w-full sm:w-auto px-6 py-2.5 text-xs font-bold text-white bg-slate-900 border border-slate-900 hover:bg-slate-800 rounded-xl shadow-lg shadow-slate-900/10 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>AI 현장체험학습 계획서 자동 생성하기</span>
          </button>
        </div>
      </div>
    </div>
  );
};
