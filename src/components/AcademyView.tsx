import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  History,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  ACADEMY_PILLARS,
  getLessonLocation,
  getOverallAcademyStats,
  getPillarById,
  getPillarProgressStats,
  getRecommendedContinueRef,
} from '../data/academy';
import {
  LearningHistoryEntry,
  PillarId,
  StudentAcademyProgress,
} from '../data/academy/types';
import { AppScreen } from '../types/app';
import { LessonPlayerView } from './LessonPlayerView';

interface AcademyViewProps {
  progress: StudentAcademyProgress;
  isAuthenticated: boolean;
  isLoadingProgress: boolean;
  saveError: string | null;
  onUpdateProgress: (
    updater: (prev: StudentAcademyProgress) => StudentAcademyProgress
  ) => void;
  onNavigate: (screen: AppScreen) => void;
}

type AcademySubView =
  | { mode: 'overview' }
  | { mode: 'pillar'; pillarId: PillarId }
  | { mode: 'lesson'; pillarId: PillarId; lessonId: string };

function formatHistoryTimestamp(iso: string): string {
  try {
    return new Date(iso).toLocaleString('pt-PT', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export function AcademyView({
  progress,
  isAuthenticated,
  isLoadingProgress,
  saveError,
  onUpdateProgress,
  onNavigate,
}: AcademyViewProps) {
  const [subView, setSubView] = useState<AcademySubView>({ mode: 'overview' });
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const overallStats = getOverallAcademyStats(progress);
  const continueRef = getRecommendedContinueRef(progress);
  const continueLocation = getLessonLocation(
    continueRef.pillarId,
    continueRef.lessonId
  );

  const openLesson = (pillarId: PillarId, lessonId: string) => {
    const loc = getLessonLocation(pillarId, lessonId);
    onUpdateProgress((prev) => {
      const entry: LearningHistoryEntry = {
        id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        pillarId,
        lessonId: loc.lesson.id,
        lessonTitle: loc.lesson.title,
        action: 'lesson_opened',
        detail: `${loc.pillar.shortTitle} · Módulo ${loc.lesson.moduleNumber}`,
        timestamp: new Date().toISOString(),
      };
      return {
        ...prev,
        lastOpenedRef: { pillarId, lessonId: loc.lesson.id },
        history: [entry, ...prev.history].slice(0, 50),
      };
    });
    setSubView({ mode: 'lesson', pillarId, lessonId: loc.lesson.id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (subView.mode === 'lesson') {
    const { pillar, lesson, index } = getLessonLocation(
      subView.pillarId,
      subView.lessonId
    );
    const isCompleted = progress.completedLessonIds.includes(lesson.id);

    return (
      <LessonPlayerView
        pillar={pillar}
        lesson={lesson}
        lessonIndex={index}
        totalInPillar={pillar.modules.length}
        isCompleted={isCompleted}
        savedExerciseText={progress.exerciseResponses[lesson.id] ?? ''}
        savedQuizAttempt={progress.quizAttempts[lesson.id]}
        isAuthenticated={isAuthenticated}
        onBackToPillar={() => {
          setSubView({ mode: 'pillar', pillarId: pillar.id });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectSiblingLesson={(nextIndex) => {
          const target = pillar.modules[nextIndex];
          if (target) {
            openLesson(pillar.id, target.id);
          }
        }}
        onToggleComplete={() => {
          onUpdateProgress((prev) => {
            const already = prev.completedLessonIds.includes(lesson.id);
            const nextCompleted = already
              ? prev.completedLessonIds.filter((id) => id !== lesson.id)
              : [...prev.completedLessonIds, lesson.id];

            const nextHistory = already
              ? prev.history
              : [
                  {
                    id: `hist-${Date.now()}`,
                    pillarId: pillar.id,
                    lessonId: lesson.id,
                    lessonTitle: lesson.title,
                    action: 'lesson_completed' as const,
                    detail: 'Aula marcada como concluída',
                    timestamp: new Date().toISOString(),
                  },
                  ...prev.history,
                ].slice(0, 50);

            return {
              ...prev,
              completedLessonIds: nextCompleted,
              lastOpenedRef: { pillarId: pillar.id, lessonId: lesson.id },
              history: nextHistory,
            };
          });
        }}
        onSaveExercise={(text) => {
          onUpdateProgress((prev) => ({
            ...prev,
            exerciseResponses: {
              ...prev.exerciseResponses,
              [lesson.id]: text,
            },
            lastOpenedRef: { pillarId: pillar.id, lessonId: lesson.id },
            history: [
              {
                id: `hist-${Date.now()}`,
                pillarId: pillar.id,
                lessonId: lesson.id,
                lessonTitle: lesson.title,
                action: 'exercise_saved' as const,
                detail: 'Exercício prático guardado',
                timestamp: new Date().toISOString(),
              },
              ...prev.history,
            ].slice(0, 50),
          }));
        }}
        onSubmitQuiz={(selectedAnswers, correctCount, totalQuestions) => {
          const pointsEarned = correctCount * 10;
          onUpdateProgress((prev) => {
            const nextAttempts = {
              ...prev.quizAttempts,
              [lesson.id]: {
                selectedAnswers,
                correctCount,
                totalQuestions,
                pointsEarned,
                submittedAt: new Date().toISOString(),
              },
            };
            const totalScore = Object.values(nextAttempts).reduce(
              (sum, attempt) => sum + attempt.pointsEarned,
              0
            );
            return {
              ...prev,
              quizAttempts: nextAttempts,
              totalScore,
              lastOpenedRef: { pillarId: pillar.id, lessonId: lesson.id },
              history: [
                {
                  id: `hist-${Date.now()}`,
                  pillarId: pillar.id,
                  lessonId: lesson.id,
                  lessonTitle: lesson.title,
                  action: 'quiz_submitted' as const,
                  detail: `Teste: ${correctCount}/${totalQuestions} (+${pointsEarned} pts)`,
                  timestamp: new Date().toISOString(),
                },
                ...prev.history,
              ].slice(0, 50),
            };
          });
        }}
        onRequestAuth={() => onNavigate('auth-choice')}
      />
    );
  }

  if (subView.mode === 'pillar') {
    const pillar = getPillarById(subView.pillarId);
    const stats = getPillarProgressStats(pillar, progress);

    return (
      <section className="min-h-[calc(100vh-4rem)] bg-[#071327] text-white">
        <div className="border-b border-white/10 bg-[#0B1D3A] px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <button
              type="button"
              onClick={() => setSubView({ mode: 'overview' })}
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-[#F3D56B]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Voltar à Academia PRO NA VENDA</span>
            </button>

            <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wide text-[#F3D56B]">
                  {pillar.shortTitle} · 10 Módulos Completos
                </p>
                <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {pillar.title}
                </h1>
                <p className="mt-2 text-sm font-medium text-[#F3D56B]">
                  Objetivo: {pillar.objective}
                </p>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
                  {pillar.summary}
                </p>

                <div className="mt-6 max-w-md">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-300">
                    <span>Progresso neste pilar</span>
                    <span className="font-mono tabular-nums text-[#F3D56B]">
                      {stats.completedCount}/{stats.totalCount} módulos (
                      {stats.percent}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#D4AF37] transition-all duration-300"
                      style={{ width: `${stats.percent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#071327]">
                  {!failedImages[pillar.id] ? (
                    <img
                      src={pillar.imagePath}
                      alt={pillar.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [pillar.id]: true,
                        }))
                      }
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-[#0B1D3A] to-[#122B52] p-6">
                      <BookOpen
                        className="h-10 w-10 text-[#D4AF37]"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 10 Modules List */}
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {pillar.modules.map((mod) => {
              const isCompleted = progress.completedLessonIds.includes(mod.id);
              const quizAttempt = progress.quizAttempts[mod.id];
              const hasExercise = Boolean(
                progress.exerciseResponses[mod.id]?.trim()
              );

              return (
                <article
                  key={mod.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                    isCompleted
                      ? 'border-[#D4AF37]/50 bg-[#0B1D3A]'
                      : 'border-white/10 bg-[#0B1D3A]/60 hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-mono font-semibold tabular-nums text-[#F3D56B]">
                        Módulo {String(mod.moduleNumber).padStart(2, '0')} ·{' '}
                        {mod.estimatedMinutes} min
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold ${
                          isCompleted ? 'text-emerald-300' : 'text-slate-400'
                        }`}
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          {isCompleted ? 'Concluída' : 'Por concluir'}
                        </span>
                      </span>
                    </div>

                    <h2 className="mt-2.5 font-display text-lg font-bold text-white">
                      {mod.moduleNumber}. {mod.title}
                    </h2>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-300">
                      {mod.introduction}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="flex items-center gap-3 text-xs text-slate-300 font-mono tabular-nums">
                      {quizAttempt && (
                        <span>
                          Teste: {quizAttempt.correctCount}/
                          {quizAttempt.totalQuestions}
                        </span>
                      )}
                      {hasExercise && <span>· Exercício guardado</span>}
                    </div>

                    <button
                      type="button"
                      onClick={() => openLesson(pillar.id, mod.id)}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#071327] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E5C14D]"
                    >
                      <span>{isCompleted ? 'Rever aula' : 'Abrir aula'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // Overview: ACADEMIA PRO NA VENDA + 4 Pillars + Continue Learning + Learning History
  return (
    <section className="min-h-[calc(100vh-4rem)] bg-[#071327] text-white">
      {/* Header Hero Band */}
      <div className="border-b border-white/10 bg-[#0B1D3A] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#F3D56B]">
                Formação Completa em Vendas · 4 Pilares · 40 Módulos
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                ACADEMIA PRO NA VENDA
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Aprenda vendas reais do zero ao nível profissional: do
                diagnóstico ético à conversão previsível, com leitura, áudio,
                exercícios práticos e testes de aprendizagem.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                openLesson(continueRef.pillarId, continueRef.lessonId)
              }
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#071327] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E5C14D]"
            >
              <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
              <span>
                {continueRef.isResume
                  ? `Continuar: ${continueLocation.pillar.shortTitle} · Aula ${continueLocation.lesson.moduleNumber}`
                  : 'Começar Pilar 1 · Aula 1'}
              </span>
            </button>
          </div>

          {/* Real KPI Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#071327] p-4">
              <p className="text-xs font-medium text-slate-400">
                Progresso Global
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                {overallStats.completedCount}/{overallStats.totalCount}{' '}
                <span className="text-sm font-semibold text-[#F3D56B]">
                  ({overallStats.percent}%)
                </span>
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#071327] p-4">
              <p className="text-xs font-medium text-slate-400">
                Pontuação nos Testes
              </p>
              <p className="mt-1 flex items-center gap-2 font-mono text-2xl font-bold tabular-nums text-[#F3D56B]">
                <Award className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{progress.totalScore} pts</span>
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#071327] p-4">
              <p className="text-xs font-medium text-slate-400">
                Prática e Testes
              </p>
              <p className="mt-1 flex items-center gap-2 font-mono text-lg font-bold tabular-nums text-white">
                <ClipboardCheck
                  className="h-5 w-5 text-[#F3D56B] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {overallStats.exercisesSaved} exercícios ·{' '}
                  {overallStats.quizzesCompleted} testes
                </span>
              </p>
            </div>
          </div>

          {/* Account Sync Status */}
          {!isAuthenticated && (
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D4AF37]/40 bg-[#071327] p-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#F3D56B]"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                  Pode explorar todos os módulos livremente. Para associar e
                  guardar o seu progresso, pontuações e exercícios na sua conta
                  pessoal, entre ou crie uma conta.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('auth-choice')}
                className="min-h-[42px] rounded-xl border border-[#D4AF37] px-4 py-2 text-xs font-bold text-[#F3D56B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#D4AF37] hover:text-[#071327]"
              >
                Entrar / Criar Conta
              </button>
            </div>
          )}

          {isLoadingProgress && (
            <p className="mt-4 text-xs text-slate-300">
              A sincronizar o seu progresso da academia...
            </p>
          )}

          {saveError && (
            <p role="alert" className="mt-4 text-xs font-medium text-red-300">
              {saveError}
            </p>
          )}
        </div>
      </div>

      {/* Four Pillars Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {ACADEMY_PILLARS.map((pillar, idx) => {
            const stats = getPillarProgressStats(pillar, progress);
            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.25,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-white text-slate-900 shadow-xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1D3A]">
                  {!failedImages[pillar.id] ? (
                    <img
                      src={pillar.imagePath}
                      alt={pillar.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [pillar.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0B1D3A] to-[#122B52]">
                      <BookOpen
                        className="h-10 w-10 text-[#D4AF37]"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071327]/85 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-mono text-xs font-semibold text-[#F3D56B]">
                      {pillar.shortTitle.toUpperCase()} · {pillar.modules.length}{' '}
                      MÓDULOS
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                      {pillar.title}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-[#8A680C]">
                      Objetivo: {pillar.objective}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-200 pt-5">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                      <span>Progresso do pilar</span>
                      <span className="font-mono tabular-nums text-[#0B1D3A]">
                        {stats.completedCount}/{stats.totalCount} aulas (
                        {stats.percent}%)
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-[#0B1D3A] transition-all duration-300"
                        style={{ width: `${stats.percent}%` }}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubView({ mode: 'pillar', pillarId: pillar.id });
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1D3A] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#122B52]"
                    >
                      <span>Explorar os 10 módulos</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Learning History Section */}
        <div className="mt-12 rounded-2xl border border-white/15 bg-[#0B1D3A] p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <History
              className="h-5 w-5 text-[#F3D56B] shrink-0"
              aria-hidden="true"
            />
            <h2 className="font-display text-xl font-bold text-white">
              Histórico de aprendizagem
            </h2>
          </div>

          {progress.history.length === 0 ? (
            <p className="mt-3 text-sm text-slate-300">
              Ainda não iniciou nenhuma aula nesta sessão. Abra o Pilar 1 para
              registar automaticamente o seu histórico e retomar sempre onde
              parou.
            </p>
          ) : (
            <div className="mt-5 divide-y divide-white/10">
              {progress.history.slice(0, 8).map((entry) => (
                <div
                  key={entry.id}
                  className="flex flex-col items-start justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {entry.lessonTitle}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      {entry.detail} ·{' '}
                      <span className="font-mono tabular-nums text-slate-400">
                        {formatHistoryTimestamp(entry.timestamp)}
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openLesson(entry.pillarId, entry.lessonId)}
                    className="min-h-[38px] rounded-lg border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-[#F3D56B] whitespace-nowrap shrink-0 transition-colors hover:bg-white/10"
                  >
                    Abrir aula
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
