import React, { useState } from 'react';
import { AIPlanResponse, RecommendedPlace, GradeType } from '../types';
import {
  Sparkles,
  X,
  Printer,
  Copy,
  Check,
  FileText,
  Calendar,
  ShieldAlert,
  HelpCircle,
  BookOpen,
  MapPin,
  Clock,
  Landmark
} from 'lucide-react';

interface AIPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLoading: boolean;
  planData: AIPlanResponse | null;
  place: RecommendedPlace | null;
  grade: GradeType;
}

export const AIPlanModal: React.FC<AIPlanModalProps> = ({
  isOpen,
  onClose,
  isLoading,
  planData,
  place,
  grade,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    if (!planData) return;
    const text = `
[2022 개정 사회과 현장체험학습 계획서 - ${grade}]
■ 체험학습명: ${planData.title}
■ 장소: ${place?.name} (${place?.province} ${place?.cityRegion}, ${place?.address})
■ 개요: ${planData.overview}

■ 교육목적:
${planData.objectives.map((o, i) => `${i + 1}. ${o}`).join('\n')}

■ 사회과 성취기준 연계:
${planData.matchedStandardsDetail.map((s) => `- ${s.code} ${s.name}`).join('\n')}

■ 추천 일정:
${planData.itinerary.map((it) => `- ${it.time}: ${it.activity} (${it.note})`).join('\n')}

■ 학생 사전 탐구 질문:
${planData.preLearningQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n')}

■ 학생 사후 활동:
${planData.postLearningActivities.map((a, i) => `${i + 1}. ${a}`).join('\n')}

■ 안전 지도 수칙:
${planData.safetyAndTips.map((s, i) => `${i + 1}. ${s}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full my-auto overflow-hidden border border-slate-200 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-white text-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl text-white flex items-center justify-center font-bold shadow-xs">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                AI 맞춤형 사회과 현장체험학습 계획서
              </h2>
              <p className="text-xs text-slate-500">
                {grade} · [{place?.province}] {place?.name}
              </p>
            </div>
          </div>

          <button
            id="close-ai-plan-modal-btn"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 print:p-0">
          {isLoading ? (
            <div className="text-center py-20 space-y-4">
              <div className="inline-block p-4 bg-blue-50 rounded-2xl animate-bounce">
                <Sparkles className="w-10 h-10 text-blue-600" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  [{grade}] 사회과 맞춤 체험학습 계획서를 작성 중입니다...
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  2022 개정 사회과 교육과정 성취기준과 {place?.name}의 지역적·문화적 특성을 분석하고 있습니다. (약 3~5초 소요)
                </p>
              </div>
            </div>
          ) : planData ? (
            <div className="space-y-6 printable-area">
              {/* Document Title Banner */}
              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-2">
                <div className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-100">
                  2022 개정 사회과 교육과정 표준 수업 및 체험 기안서
                </div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-800">
                  {planData.title}
                </h1>
                <p className="text-xs text-slate-600 leading-relaxed pt-1">
                  {planData.overview}
                </p>
              </div>

              {/* Basic Facts Box */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-blue-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800">대상 학년: </span>
                    <span className="text-slate-600">{grade}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800">체험 장소: </span>
                    <span className="text-slate-600">[{place?.province}] {place?.name}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800">권장 시간: </span>
                    <span className="text-slate-600">{place?.recommendedDuration}</span>
                  </div>
                </div>
              </div>

              {/* Educational Objectives */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-600" />
                  1. 교육적 목적 및 기대효과
                </h3>
                <ul className="space-y-1.5 pl-2">
                  {planData.objectives.map((obj, i) => (
                    <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                      <span className="w-5 h-5 rounded-md bg-blue-100 text-blue-700 font-bold text-[11px] flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span className="mt-0.5">{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Matched Standards Detail Table */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600" />
                  2. 2022 개정 사회과 성취기준 연계표
                </h3>
                <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-200 font-bold text-slate-800">
                        <th className="p-2.5 w-28">성취기준 코드</th>
                        <th className="p-2.5">성취기준 내용 및 탐구 주제</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {planData.matchedStandardsDetail.map((std, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="p-2.5 font-bold text-blue-700">{std.code}</td>
                          <td className="p-2.5 text-slate-700">{std.name}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Itinerary Schedule Table */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  3. 추천 일일 현장체험학습 일정표
                </h3>
                <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-200 font-bold text-slate-800">
                        <th className="p-2.5 w-24">시간</th>
                        <th className="p-2.5">활동 내용</th>
                        <th className="p-2.5 w-32">비고/유의사항</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {planData.itinerary.map((item, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="p-2.5 font-bold text-slate-900">{item.time}</td>
                          <td className="p-2.5 text-slate-700">{item.activity}</td>
                          <td className="p-2.5 text-slate-500">{item.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Student Worksheet Questions & Post Activities */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-4 space-y-2">
                  <h4 className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-amber-600" />
                    학생용 사전 탐구 질문 (답사 학습지용)
                  </h4>
                  <ol className="space-y-1.5 list-decimal pl-4 text-xs text-slate-700">
                    {planData.preLearningQuestions.map((q, i) => (
                      <li key={i} className="leading-snug">{q}</li>
                    ))}
                  </ol>
                </div>

                <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-2xl p-4 space-y-2">
                  <h4 className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                    사후 정리 및 평가 활동 아이디어
                  </h4>
                  <ol className="space-y-1.5 list-decimal pl-4 text-xs text-slate-700">
                    {planData.postLearningActivities.map((act, i) => (
                      <li key={i} className="leading-snug">{act}</li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Safety & Teacher Guide */}
              <div className="bg-rose-50/60 border border-rose-200/80 rounded-2xl p-4 space-y-2">
                <h4 className="text-xs font-bold text-rose-900 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  교사 전용 안전 지도 수칙 및 실무 조언
                </h4>
                <ul className="space-y-1 text-xs text-slate-700 pl-2">
                  {planData.safetyAndTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-rose-500 font-bold">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 border-t border-rose-200/60 text-xs text-slate-600 italic">
                  * 지도 교사 팁: {planData.teacherGuide}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 text-slate-500 text-xs">
              계획서를 불러올 수 없습니다.
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <button
            id="plan-modal-close-btn"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors"
          >
            닫기
          </button>

          {planData && (
            <div className="flex items-center gap-2">
              <button
                id="copy-ai-plan-btn"
                onClick={handleCopy}
                className="px-4 py-2.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-1.5 shadow-2xs"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? '복사 완료!' : '텍스트 복사'}</span>
              </button>

              <button
                id="print-ai-plan-btn"
                onClick={handlePrint}
                className="px-5 py-2.5 text-xs font-bold text-white bg-slate-900 border border-slate-900 hover:bg-slate-800 rounded-xl shadow-lg shadow-slate-900/10 transition-colors flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>계획서 인쇄</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
