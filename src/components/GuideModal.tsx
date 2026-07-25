import React from 'react';
import { X, CheckCircle2, Landmark, BookCheck, MapPin, Sparkles, Target } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full my-auto overflow-hidden border border-slate-100 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white text-slate-800">
          <div className="flex items-center gap-2">
            <Landmark className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-slate-800">서비스 이용 가이드</h2>
          </div>
          <button
            id="close-guide-modal-btn"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 text-slate-800 text-xs sm:text-sm overflow-y-auto max-h-[75vh]">
          {/* Key Value Proposition */}
          <div className="bg-blue-50/60 border border-blue-100/80 rounded-2xl p-4 space-y-2">
            <h3 className="font-bold text-blue-900 text-sm flex items-center gap-1.5">
              <Target className="w-4 h-4 text-blue-600" />
              사회과 교육과정 연계 현장체험학습이란?
            </h3>
            <p className="text-slate-700 leading-relaxed text-xs">
              본 서비스는 <strong>2022 개정 사회과 교육과정 성취기준</strong>(초3~고등)에 기반하여,
              대한민국 10개 주요 도 단위 권역별(서울, 경기, 경남, 경북, 충남, 충북, 강원도, 전남, 전북, 제주도) 
              사회과 현장체험학습 장소를 한눈에 리스트 형태로 추천하고 계획서를 자동 생성해줍니다.
            </p>
          </div>

          {/* Workflow */}
          <div className="space-y-2.5">
            <h3 className="font-bold text-slate-800 text-sm">기능 및 활용 방법</h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1">
                <div className="font-bold text-blue-700 flex items-center gap-1 text-xs">
                  <BookCheck className="w-3.5 h-3.5" />
                  1. 학년 선택
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  초등 3~6학년부터 중·고등학교까지 담당 학년을 지정합니다.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1">
                <div className="font-bold text-blue-700 flex items-center gap-1 text-xs">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  2. 도 권역 선택
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  서울, 경기, 경남, 경북, 충남, 충북, 강원, 전남, 전북, 제주 10개 권역별로 추천 장소를 필터링합니다.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1">
                <div className="font-bold text-blue-700 flex items-center gap-1 text-xs">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  3. AI 계획서 생성
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  'AI 계획서' 버튼으로 수업 및 행정 기안용 표준 계획서를 즉시 생성하여 복사/인쇄합니다.
                </p>
              </div>
            </div>
          </div>

          {/* Key Principles */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-sm">서비스 주요 특징</h3>
            <ul className="space-y-1.5 text-xs text-slate-700 pl-1">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>도 단위 10개 권역 체계:</strong> 서울, 경기, 경남, 경북, 충남, 충북, 강원도, 전남, 전북, 제주도의 검증된 역사·문화·지리 답사지를 제공합니다.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>2022 개정 사회과 성취기준 매칭:</strong> 각 장소별로 연계된 사회과 성취기준 코드와 세부 설명을 한눈에 확인할 수 있습니다.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>교사용 실무 정보:</strong> 대형버스 주차 여부, 관람 추천 시간, 입장료, 누리집 주소 및 전화번호를 함께 안내합니다.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 text-right">
          <button
            id="guide-modal-close-bottom-btn"
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-bold text-white bg-slate-900 border border-slate-900 hover:bg-slate-800 rounded-xl transition-colors shadow-2xs"
          >
            확인 및 둘러보기
          </button>
        </div>
      </div>
    </div>
  );
};
