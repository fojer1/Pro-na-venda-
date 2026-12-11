import pilar1Img from '../../assets/images/pilar_1_comecar_vender_1796679355581.jpg';
import pilar2Img from '../../assets/images/pilar_2_primeira_venda_1796679357115.jpg';
import pilar3Img from '../../assets/images/pilar_3_multiplicar_vendas_1796679355925.jpg';
import pilar4Img from '../../assets/images/pilar_4_conversao_profissional_1796679357134.jpg';
import { PILLAR_1_MODULES } from './pillar1';
import { PILLAR_2_MODULES } from './pillar2';
import { PILLAR_3_MODULES } from './pillar3';
import { PILLAR_4_MODULES } from './pillar4';
import {
  AcademyLesson,
  AcademyPillar,
  PillarId,
  StudentAcademyProgress,
} from './types';

export const ACADEMY_PILLARS: AcademyPillar[] = [
  {
    id: 'pilar-1',
    order: 1,
    shortTitle: 'Pilar 1',
    title: 'COMEÇAR A VENDER',
    objective: 'Ensinar quem está a começar do zero.',
    summary:
      'Construa bases sólidas desde os conceitos essenciais: mentalidade comercial ética, mente do comprador, público certo, oferta e primeira abordagem.',
    imagePath: pilar1Img,
    imageAlt:
      'Profissional a abrir caderno executivo azul-escuro com caneta dourada sobre mesa branca',
    modules: PILLAR_1_MODULES,
  },
  {
    id: 'pilar-2',
    order: 2,
    shortTitle: 'Pilar 2',
    title: 'CONQUISTAR A PRIMEIRA VENDA',
    objective: 'Ajudar quem tenta vender, mas não consegue resultados.',
    summary:
      'Diagnostique erros ocultos, atraia interessados reais, responda objeções com calma, transmita confiança e conduza conversas até ao fecho.',
    imagePath: pilar2Img,
    imageAlt:
      'Conversa consultiva profissional entre vendedor e cliente à volta de mesa moderna com detalhes dourados',
    modules: PILLAR_2_MODULES,
  },
  {
    id: 'pilar-3',
    order: 3,
    shortTitle: 'Pilar 3',
    title: 'MULTIPLICAR AS VENDAS',
    objective: 'Ajudar quem já vende a aumentar os resultados.',
    summary:
      'Analise indicadores reais, encontre oportunidades imediatas, aumente conversão, eleve o valor de cada venda e organize o processo comercial.',
    imagePath: pilar3Img,
    imageAlt:
      'Blocos geométricos dourados em crescimento ascendente sobre base azul-escuro',
    modules: PILLAR_3_MODULES,
  },
  {
    id: 'pilar-4',
    order: 4,
    shortTitle: 'Pilar 4',
    title: 'CONVERSÃO PROFISSIONAL',
    objective: 'Ensinar a construir um processo de vendas organizado e eficiente.',
    summary:
      'Domine ofertas convincentes, persuasão ética, escrita comercial, páginas que convertem, chamadas para ação, experiência do comprador e otimização.',
    imagePath: pilar4Img,
    imageAlt:
      'Portátil azul-escuro com estrutura de página de vendas ao lado de manual dourado',
    modules: PILLAR_4_MODULES,
  },
];

export function getPillarById(pillarId: PillarId): AcademyPillar {
  return (
    ACADEMY_PILLARS.find((pillar) => pillar.id === pillarId) ??
    ACADEMY_PILLARS[0]
  );
}

export function getLessonLocation(
  pillarId: PillarId,
  lessonId: string
): { pillar: AcademyPillar; lesson: AcademyLesson; index: number } {
  const pillar = getPillarById(pillarId);
  const idx = pillar.modules.findIndex((item) => item.id === lessonId);
  const safeIndex = idx >= 0 ? idx : 0;
  return {
    pillar,
    lesson: pillar.modules[safeIndex],
    index: safeIndex,
  };
}

export function findLessonById(lessonId: string): {
  pillar: AcademyPillar;
  lesson: AcademyLesson;
  index: number;
} | null {
  for (const pillar of ACADEMY_PILLARS) {
    const index = pillar.modules.findIndex((m) => m.id === lessonId);
    if (index >= 0) {
      return { pillar, lesson: pillar.modules[index], index };
    }
  }
  return null;
}

export function getPillarProgressStats(
  pillar: AcademyPillar,
  progress: StudentAcademyProgress
): { completedCount: number; totalCount: number; percent: number } {
  const totalCount = pillar.modules.length;
  const completedCount = pillar.modules.filter((m) =>
    progress.completedLessonIds.includes(m.id)
  ).length;
  const percent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  return { completedCount, totalCount, percent };
}

export function getOverallAcademyStats(progress: StudentAcademyProgress): {
  completedCount: number;
  totalCount: number;
  percent: number;
  quizzesCompleted: number;
  exercisesSaved: number;
} {
  const totalCount = ACADEMY_PILLARS.reduce(
    (sum, p) => sum + p.modules.length,
    0
  );
  const completedCount = progress.completedLessonIds.length;
  const percent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const quizzesCompleted = Object.keys(progress.quizAttempts).length;
  const exercisesSaved = Object.values(progress.exerciseResponses).filter(
    (text) => text.trim().length > 0
  ).length;

  return {
    completedCount,
    totalCount,
    percent,
    quizzesCompleted,
    exercisesSaved,
  };
}

export function getRecommendedContinueRef(progress: StudentAcademyProgress): {
  pillarId: PillarId;
  lessonId: string;
  isResume: boolean;
} {
  if (progress.lastOpenedRef) {
    const valid = findLessonById(progress.lastOpenedRef.lessonId);
    if (valid) {
      return {
        pillarId: valid.pillar.id,
        lessonId: valid.lesson.id,
        isResume: true,
      };
    }
  }

  for (const pillar of ACADEMY_PILLARS) {
    const firstPending = pillar.modules.find(
      (m) => !progress.completedLessonIds.includes(m.id)
    );
    if (firstPending) {
      return {
        pillarId: pillar.id,
        lessonId: firstPending.id,
        isResume: false,
      };
    }
  }

  return {
    pillarId: 'pilar-1',
    lessonId: ACADEMY_PILLARS[0].modules[0].id,
    isResume: false,
  };
}
