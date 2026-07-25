import React from 'react';
import { 
  GraduationCap, 
  MapPin, 
  Search, 
  Check, 
  Layers, 
  BookOpen, 
  Compass,
  Building2
} from 'lucide-react';
import { FilterOptions, GradeType, CategoryType, ProvinceType, PROVINCE_LIST } from '../types';

interface FilterBarProps {
  filterOptions: FilterOptions;
  onChangeFilter: (newFilters: Partial<FilterOptions>) => void;
  provinceCounts: Record<string, number>;
  totalCount: number;
}

const ALL_GRADES: GradeType[] = [
  '초등 3학년',
  '초등 4학년',
  '초등 5학년',
  '초등 6학년',
  '중학교 1학년',
  '중학교 2학년',
  '중학교 3학년',
  '고등학교',
];

const CATEGORIES: CategoryType[] = [
  '박물관',
  '미술관',
  '과학관',
  '체험관',
  '역사/유적지',
  '생태/자연',
  '기타',
];

export const FilterBar: React.FC<FilterBarProps> = ({
  filterOptions,
  onChangeFilter,
  provinceCounts,
  totalCount,
}) => {
  const toggleCategory = (category: CategoryType) => {
    if (filterOptions.selectedCategory === category) {
      onChangeFilter({ selectedCategory: '전체' });
    } else {
      onChangeFilter({ selectedCategory: category });
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xs border border-slate-100 p-6 sm:p-8 space-y-6">
      {/* Grade Selector Row */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4 text-blue-600" />
            <span>1. 담당 학년 선택 (2022 개정 사회과 성취기준)</span>
          </label>
          <span className="text-xs text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100 font-semibold">
            {filterOptions.grade} 연계 사회과 단원
          </span>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-2.5 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {ALL_GRADES.map((g) => {
            const isSelected = filterOptions.grade === g;
            return (
              <button
                key={g}
                id={`grade-btn-${g.replace(/\s+/g, '-')}`}
                onClick={() => onChangeFilter({ grade: g })}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 border ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {g}
              </button>
            );
          })}
        </div>
      </div>

      {/* Region / Province Selector Row (Requested 10 Provinces) */}
      <div className="flex flex-col gap-2.5 pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-rose-500" />
            <span>2. 도 단위 권역 선택 (10개 주요 도/광역시)</span>
          </label>
          <span className="text-xs text-slate-400 font-medium">
            현재: {filterOptions.selectedProvince === '전체' ? '전국 전체' : `${filterOptions.selectedProvince}`} ({provinceCounts[filterOptions.selectedProvince] || totalCount}개 장소)
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            id="province-all-btn"
            onClick={() => onChangeFilter({ selectedProvince: '전체' })}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
              filterOptions.selectedProvince === '전체'
                ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <span>전체 권역</span>
            <span className={`px-1.5 py-0.2 rounded-md text-[10px] ${
              filterOptions.selectedProvince === '전체' ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
            }`}>
              {totalCount}
            </span>
          </button>

          {PROVINCE_LIST.map((prov) => {
            const isSelected = filterOptions.selectedProvince === prov;
            const count = provinceCounts[prov] || 0;
            return (
              <button
                key={prov}
                id={`province-btn-${prov}`}
                onClick={() => onChangeFilter({ selectedProvince: prov })}
                className={`px-3.5 py-2 rounded-2xl text-xs font-semibold transition-all border flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-2xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{prov}</span>
                <span className={`px-1.5 py-0.2 rounded-md text-[10px] font-bold ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Secondary Controls: Category & Keyword Search */}
      <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Category Filters */}
        <div className="md:col-span-8 flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-1 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" />
            유형:
          </span>
          <button
            id="cat-all-btn"
            onClick={() => onChangeFilter({ selectedCategory: '전체' })}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
              filterOptions.selectedCategory === '전체'
                ? 'bg-slate-800 text-white border-slate-800'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            전체
          </button>

          {CATEGORIES.map((cat) => {
            const isSelected = filterOptions.selectedCategory === cat;
            return (
              <button
                key={cat}
                id={`cat-btn-${cat}`}
                onClick={() => toggleCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1 border ${
                  isSelected
                    ? 'bg-blue-50 border-blue-200 text-blue-700 font-bold shadow-2xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {isSelected && <Check className="w-3 h-3 text-blue-600" />}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Text Filter Search */}
        <div className="md:col-span-4 flex flex-col gap-1">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              id="place-keyword-search"
              type="text"
              value={filterOptions.searchQuery}
              onChange={(e) => onChangeFilter({ searchQuery: e.target.value })}
              placeholder="장소명 / 단원 / 키워드 검색..."
              className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 font-medium transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
