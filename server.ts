import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { REAL_FIELD_TRIP_PLACES } from './src/data/placesData';
import { AIPlanResponse, GradeType } from './src/types';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is missing.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// 1. Healthcheck
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 2. AI Social Studies Field Trip Plan Generator API (Gemini Integration)
app.post('/api/ai/plan', async (req, res) => {
  const { province, grade, placeName, placeCategory, placeAddress, matchedStandards } = req.body;

  try {
    const ai = getGeminiClient();

    const systemInstruction = `당신은 대한민국 국가 수준 교육과정(2022 개정 사회과 교육과정) 전문 초·중등 교육 및 현장체험학습 기안문 작성 전문가입니다.
교사가 학교 행정(K-에듀파인 기안문) 및 사회과 수업에 즉시 활용할 수 있는 내실 있는 '현장체험학습 계획서 및 학습지 안'을 한글로 작성하세요.`;

    const prompt = `권역/지역: ${province || '전국'}
학년: ${grade} (2022 개정 사회과 교육과정)
체험학습 장소: ${placeName} (${placeCategory})
장소 주소: ${placeAddress}
연계 사회과 성취기준: ${Array.isArray(matchedStandards) ? matchedStandards.join(', ') : matchedStandards}

이 지역과 장소, 사회과 교육과정에 맞춤형인 현장체험학습 계획서 및 학생 안내 가이드를 생성해주세요. JSON 구조로 응답해주세요.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: '현장체험학습 명칭' },
            overview: { type: Type.STRING, description: '체험학습 개요 및 교육적 취지' },
            objectives: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '교육 목적 3가지',
            },
            matchedStandardsDetail: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  code: { type: Type.STRING },
                  name: { type: Type.STRING },
                },
              },
              description: '사회과 성취기준 분석 및 적용',
            },
            itinerary: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  time: { type: Type.STRING },
                  activity: { type: Type.STRING },
                  note: { type: Type.STRING },
                },
              },
              description: '추천 일일 일정표 (출발, 도착, 전시, 중식, 체험, 복귀)',
            },
            preLearningQuestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '사전 탐구 질문 / 답사 동기유발 문항 3가지',
            },
            postLearningActivities: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '사후 정리 및 평가 활동 아이디어 3가지',
            },
            safetyAndTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '교사용 현장 안전 지도 수칙 및 인원 점검 팁',
            },
            teacherGuide: { type: Type.STRING, description: '교사를 위한 종합 조언' },
          },
          required: [
            'title',
            'overview',
            'objectives',
            'matchedStandardsDetail',
            'itinerary',
            'preLearningQuestions',
            'postLearningActivities',
            'safetyAndTips',
            'teacherGuide',
          ],
        },
      },
    });

    const jsonText = response.text || '{}';
    const planData: AIPlanResponse = JSON.parse(jsonText);
    res.json(planData);
  } catch (error: any) {
    console.error('Gemini Plan Error:', error);
    res.status(500).json({
      error: 'AI 체험학습 계획서 생성 중 오류가 발생했습니다.',
      message: error.message,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
