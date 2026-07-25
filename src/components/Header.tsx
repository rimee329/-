import React from 'react';
import { Compass, BookOpen, Landmark } from 'lucide-react';

interface HeaderProps {
  onOpenGuide: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenGuide }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-2xl text-white font-bold flex items-center justify-center shadow-xs shrink-0">
            <Landmark className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-slate-800 sm:text-xl">
                사회과 교육과정 연계 현장체험학습 추천
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 rounded-full">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                2022 개정 사회과
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              학년별 사회과 성취기준 및 10개 도 단위 권역별 맞춤 추천 리스트
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 text-xs font-medium text-slate-500">
          <button
            id="guide-button"
            onClick={onOpenGuide}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200"
          >
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span>이용 가이드</span>
          </button>
        </div>
      </div>
    </header>
  );
};
