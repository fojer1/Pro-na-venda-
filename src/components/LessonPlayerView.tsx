import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Headphones,
  Lightbulb,
  Loader2,
  PenLine,
  Play,
  ShieldAlert,
  Square,
  Target,
  Video,
  Wrench,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AcademyLesson, AcademyPillar, QuizAttemptRecord } from '../data/academy/types';
import { ProAiApiError, synthesizeProAiSpeech } from '../services/aiService';
import {
  ActiveAudioPlayback,
  isBrowserSpeechSynthesisSupported,
  playWavBase64,
  speakWithBrowserSynthesis,
} from '../services/voiceSession';

type LessonFormatTab = 'text' | 'audio' | 'video';

interface LessonPlayerViewProps {
  pillar: AcademyPillar;
  lesson: AcademyLesson;
  lessonIndex: number;
  totalInPillar: number;
  isCompleted: boolean;
  savedExerciseText: string;
  savedQuizAttempt?: QuizAttemptRecord;
  isAuthenticated: boolean;
  onBackToPillar: () => void;
  onSelectSiblingLesson: (index: number) => void;
  onToggleComplete: () => void;
  onSaveExercise: (text: string) => void;
  onSubmitQuiz: (
    selectedAnswers: number[],
    correctCount: number,
    totalQuestions: number
  ) => void;
  onRequestAuth: () => void;
}

export function LessonPlayerView({
  pillar,
  lesson,
  lessonIndex,
  totalInPillar,
  isCompleted,
  savedExerciseText,
  savedQuizAttempt,
  isAuthenticated,
  onBackToPillar,
  onSelectSiblingLesson,
  onToggleComplete,
  onSaveExercise,
  onSubmitQuiz,
  onRequestAuth,
}: LessonPlayerViewProps) {
  const [activeTab, setActiveTab] = useState<LessonFormatTab>('text');
  const [exerciseDraft, setExerciseDraft] = useState(savedExerciseText);
  const [exerciseSavedNotice, setExerciseSavedNotice] = useState(false);

  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(() =>
    savedQuizAttempt?.selectedAnswers ??
    lesson.quiz.map(() => -1)
  );
  const [quizValidationError, setQuizValidationError] = useState<string | null>(
    null
  );

  // Audio playback state
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);
  const activeAudioRef = useRef<ActiveAudioPlayback | null>(null);
  const audioCacheRef = useRef<
    Map<string, { audioBase64: string; mimeType: string }>
  >(new Map());

  // Sync draft & quiz selections when changing lesson
  useEffect(() => {
    setExerciseDraft(savedExerciseText);
    setExerciseSavedNotice(false);
    setSelectedAnswers(
      savedQuizAttempt?.selectedAnswers ?? lesson.quiz.map(() => -1)
    );
    setQuizValidationError(null);
    setAudioError(null);
    setAudioNotice(null);
    if (activeAudioRef.current) {
      activeAudioRef.current.stop();
      activeAudioRef.current = null;
    }
    setAudioPlaying(false);
    setAudioLoading(false);
  }, [lesson.id, lesson.quiz, savedExerciseText, savedQuizAttempt]);

  useEffect(() => {
    return () => {
      activeAudioRef.current?.stop();
    };
  }, []);

  const stopAudio = () => {
    if (activeAudioRef.current) {
      activeAudioRef.current.stop();
      activeAudioRef.current = null;
    }
    setAudioPlaying(false);
  };

  const handlePlayLessonAudio = async () => {
    if (audioPlaying) {
      stopAudio();
      return;
    }

    setAudioError(null);
    setAudioNotice(null);
    setAudioLoading(true);

    const spokenScript = [
      `Pilar ${pillar.order}, Módulo ${lesson.moduleNumber}: ${lesson.title}.`,
      lesson.introduction,
      ...lesson.detailedExplanation,
      `Tarefa para aplicar no dia a dia: ${lesson.dailyTask}`,
    ].join(' ');

    try {
      let cached = audioCacheRef.current.get(lesson.id);
      if (!cached) {
        cached = await synthesizeProAiSpeech(spokenScript);
        audioCacheRef.current.set(lesson.id, cached);
      }

      setAudioLoading(false);
      setAudioPlaying(true);
      const playback = playWavBase64(cached.audioBase64, cached.mimeType);
      activeAudioRef.current = playback;
      await playback.finished;
      if (activeAudioRef.current === playback) {
        activeAudioRef.current = null;
        setAudioPlaying(false);
      }
    } catch (err) {
      setAudioLoading(false);
      setAudioPlaying(false);

      const canFallbackToBrowserVoice =
        err instanceof ProAiApiError &&
        (err.status === 429 ||
          err.status === 503 ||
          err.code === 'QUOTA_EXCEEDED' ||
          err.code === 'TTS_UNAVAILABLE' ||
          err.code === 'API_KEY_NOT_CONFIGURED');

      if (canFallbackToBrowserVoice && isBrowserSpeechSynthesisSupported()) {
        setAudioNotice(
          `${err.message} A reproduzir esta aula com a voz local do navegador para não interromper o seu estudo.`
        );
        try {
          setAudioPlaying(true);
          const localPlayback = speakWithBrowserSynthesis(spokenScript);
          activeAudioRef.current = localPlayback;
          await localPlayback.finished;
          if (activeAudioRef.current === localPlayback) {
            activeAudioRef.current = null;
            setAudioPlaying(false);
          }
        } catch (localErr) {
          setAudioPlaying(false);
          setAudioError(
            localErr instanceof Error
              ? localErr.message
              : 'Não foi possível reproduzir o áudio desta aula.'
          );
        }
        return;
      }

      setAudioError(
        err instanceof Error
          ? err.message
          : 'Não foi possível reproduzir o áudio desta aula.'
      );
    }
  };

  const handleSaveExerciseClick = () => {
    onSaveExercise(exerciseDraft);
    setExerciseSavedNotice(true);
    window.setTimeout(() => setExerciseSavedNotice(false), 3000);
  };

  const handleQuizSubmit = () => {
    if (selectedAnswers.some((ans) => ans < 0)) {
      setQuizValidationError(
        'Selecione uma resposta em todas as perguntas antes de verificar.'
      );
      return;
    }

    setQuizValidationError(null);
    const correctCount = lesson.quiz.reduce(
      (sum, question, idx) =>
        sum + (selectedAnswers[idx] === question.correctIndex ? 1 : 0),
      0
    );
    onSubmitQuiz(selectedAnswers, correctCount, lesson.quiz.length);
  };

  return (
    <div className="bg-[#071327] pb-14 text-white">
      {/* Sticky/Top Breadcrumb & Format Bar */}
      <div className="border-b border-white/10 bg-[#0B1D3A] px-4 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToPillar}
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-[#F3D56B]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Voltar ao {pillar.shortTitle}: {pillar.title}
              </span>
            </button>

            <span className="font-mono text-xs tabular-nums text-[#F3D56B]">
              Módulo {lesson.moduleNumber} de {totalInPillar} ·{' '}
              {lesson.estimatedMinutes} min
            </span>
          </div>

          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
            {lesson.moduleNumber}. {lesson.title}
          </h1>

          {/* Format Selector + Completion Button */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Formato da aula"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/15 bg-[#071327] p-1"
            >
              <button
                type="button"
                onClick={() => setActiveTab('text')}
                aria-pressed={activeTab === 'text'}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'text'
                    ? 'bg-[#D4AF37] text-[#071327]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Leitura em texto</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('audio')}
                aria-pressed={activeTab === 'audio'}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'audio'
                    ? 'bg-[#D4AF37] text-[#071327]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ouvir aula</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('video')}
                aria-pressed={activeTab === 'video'}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'video'
                    ? 'bg-[#D4AF37] text-[#071327]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Video className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Vídeo (em preparação)</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleComplete}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                isCompleted
                  ? 'border border-emerald-400/50 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30'
                  : 'bg-[#D4AF37] text-[#071327] hover:bg-[#E5C14D]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {isCompleted
                  ? 'Aula concluída'
                  : 'Marcar aula como concluída'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Lesson Content Area */}
      <div className="mx-auto mt-8 max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        {!isAuthenticated && (
          <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#D4AF37]/40 bg-[#0B1D3A] p-4 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
              Inicie sessão na sua conta para associar aulas concluídas,
              exercícios e pontuações dos testes ao seu perfil individual.
            </p>
            <button
              type="button"
              onClick={onRequestAuth}
              className="min-h-[40px] rounded-xl bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#071327] whitespace-nowrap shrink-0 hover:bg-[#E5C14D]"
            >
              Entrar ou Criar Conta
            </button>
          </div>
        )}

        {/* Audio Player Panel when audio tab is selected */}
        {activeTab === 'audio' && (
          <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#0B1D3A] p-6">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-[#F3D56B]">
                  Reprodução em Áudio · PRO NA VENDA
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-white">
                  Ouvir explicação desta aula
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Ideal para acompanhar a aula enquanto toma notas ou está em
                  deslocação. Pode continuar a ler o texto completo logo abaixo.
                </p>
              </div>

              <button
                type="button"
                disabled={audioLoading}
                onClick={() => void handlePlayLessonAudio()}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#071327] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E5C14D] disabled:opacity-60"
              >
                {audioLoading ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>A gerar áudio...</span>
                  </>
                ) : audioPlaying ? (
                  <>
                    <Square
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                    <span>Parar reprodução</span>
                  </>
                ) : (
                  <>
                    <Play
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                    <span>Ouvir aula agora</span>
                  </>
                )}
              </button>
            </div>

            {audioNotice && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#D4AF37]/40 bg-[#071327] p-3.5 text-xs leading-relaxed text-[#F3D56B]"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <span>{audioNotice}</span>
              </div>
            )}

            {audioError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-950/80 p-3.5 text-xs text-red-100"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-300"
                  aria-hidden="true"
                />
                <span>{audioError}</span>
              </div>
            )}
          </div>
        )}

        {/* Video Preparation Notice when video tab is selected */}
        {activeTab === 'video' && (
          <div className="rounded-2xl border border-white/15 bg-[#0B1D3A] p-6">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F3D56B]">
                <Video className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#F3D56B]">
                  Formato de Vídeo em Preparação
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-white">
                  Aulas em vídeo serão adicionadas numa atualização futura
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  A estrutura da Academia já está preparada para receber os
                  vídeos de formação deste módulo sem alterar o seu progresso.
                  Entretanto, todo o conteúdo educativo, áudio, exercício e teste
                  estão disponíveis abaixo.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Crisp White Pedagogical Reader Card */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl sm:p-8 lg:p-10 space-y-8">
          {/* 1 & 2: Introdução */}
          <section>
            <p className="text-xs font-semibold tracking-wide text-[#8A680C]">
              Introdução
            </p>
            <p className="mt-2 text-base leading-relaxed text-slate-700 sm:text-lg">
              {lesson.introduction}
            </p>
          </section>

          <hr className="border-slate-200" />

          {/* 3: Explicação detalhada */}
          <section>
            <h2 className="font-display text-xl font-bold text-[#071327]">
              Explicação detalhada
            </h2>
            <div className="mt-3 space-y-4 text-base leading-relaxed text-slate-700">
              {lesson.detailedExplanation.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* 4: Exemplos práticos */}
          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[#071327]">
              <Lightbulb
                className="h-5 w-5 text-[#8A680C] shrink-0"
                aria-hidden="true"
              />
              <h2 className="font-display text-lg font-bold">
                Exemplos práticos
              </h2>
            </div>
            <div className="mt-4 space-y-4">
              {lesson.practicalExamples.map((example) => (
                <div key={example.title}>
                  <h3 className="text-sm font-bold text-[#071327]">
                    {example.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    {example.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5: Situações reais de vendas */}
          <section className="rounded-2xl border border-[#D4AF37]/40 bg-[#071327] p-5 text-white sm:p-6">
            <h2 className="font-display text-lg font-bold text-[#F3D56B]">
              Situações reais de vendas
            </h2>
            <div className="mt-4 space-y-4">
              {lesson.realSalesSituations.map((item) => (
                <div
                  key={item.scenario}
                  className="rounded-xl border border-white/10 bg-[#0B1D3A] p-4"
                >
                  <p className="text-xs font-semibold text-[#F3D56B]">
                    Cenário: {item.scenario}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {item.dialogueOrAction}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 6 & 7: Erros comuns & Como corrigir */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-red-200 bg-red-50/70 p-5">
              <div className="flex items-center gap-2 text-red-900">
                <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-base font-bold">
                  Erros comuns
                </h2>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-red-950">
                {lesson.commonErrors.map((errItem) => (
                  <li key={errItem}>· {errItem}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
              <div className="flex items-center gap-2 text-emerald-900">
                <Wrench className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-base font-bold">
                  Como corrigir esses erros
                </h2>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-emerald-950">
                {lesson.howToFixErrors.map((fixItem) => (
                  <li key={fixItem}>· {fixItem}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* 8: Exercício prático interativo */}
          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[#071327]">
              <PenLine
                className="h-5 w-5 text-[#8A680C] shrink-0"
                aria-hidden="true"
              />
              <h2 className="font-display text-lg font-bold">
                Exercício prático
              </h2>
            </div>
            <p className="mt-2 text-sm font-semibold text-[#071327]">
              {lesson.practicalExercise.prompt}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Orientação: {lesson.practicalExercise.guidance}
            </p>

            <label htmlFor={`exercise-${lesson.id}`} className="sr-only">
              Resposta do exercício prático
            </label>
            <textarea
              id={`exercise-${lesson.id}`}
              rows={4}
              value={exerciseDraft}
              onChange={(e) => setExerciseDraft(e.target.value)}
              placeholder="Escreva aqui a sua resposta prática para registar na sua aprendizagem..."
              className="mt-3 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1D3A] focus:outline-none"
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={!exerciseDraft.trim()}
                onClick={handleSaveExerciseClick}
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#0B1D3A] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#122B52] disabled:opacity-50"
              >
                Guardar exercício
              </button>

              {exerciseSavedNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Exercício guardado!</span>
                </span>
              )}
            </div>
          </section>

          {/* 9: Tarefa para aplicar no dia a dia */}
          <section className="rounded-2xl border border-[#D4AF37]/40 bg-amber-50/50 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[#071327]">
              <Target
                className="h-5 w-5 text-[#8A680C] shrink-0"
                aria-hidden="true"
              />
              <h2 className="font-display text-lg font-bold">
                Tarefa para aplicar no dia a dia
              </h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-800">
              {lesson.dailyTask}
            </p>
          </section>

          {/* 10: Pequeno teste de aprendizagem */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[#071327]">
                <ClipboardCheck
                  className="h-5 w-5 text-[#8A680C] shrink-0"
                  aria-hidden="true"
                />
                <h2 className="font-display text-lg font-bold">
                  Pequeno teste de aprendizagem
                </h2>
              </div>

              {savedQuizAttempt && (
                <span className="font-mono text-xs font-semibold tabular-nums text-[#0B1D3A]">
                  Resultado: {savedQuizAttempt.correctCount}/
                  {savedQuizAttempt.totalQuestions} · +
                  {savedQuizAttempt.pointsEarned} pts
                </span>
              )}
            </div>

            <div className="mt-5 space-y-6">
              {lesson.quiz.map((question, qIndex) => {
                const selectedIdx = selectedAnswers[qIndex] ?? -1;
                const showFeedback = Boolean(savedQuizAttempt);

                return (
                  <div
                    key={question.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <p className="text-sm font-bold text-[#071327]">
                      {qIndex + 1}. {question.question}
                    </p>

                    <div className="mt-3 space-y-2">
                      {question.options.map((option, optIdx) => {
                        const isSelected = selectedIdx === optIdx;
                        const isCorrect = optIdx === question.correctIndex;

                        let stateClasses =
                          'border-slate-200 bg-white text-slate-700 hover:border-[#0B1D3A]';
                        if (showFeedback) {
                          if (isCorrect) {
                            stateClasses =
                              'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                          } else if (isSelected && !isCorrect) {
                            stateClasses =
                              'border-red-400 bg-red-50 text-red-900';
                          }
                        } else if (isSelected) {
                          stateClasses =
                            'border-[#0B1D3A] bg-[#0B1D3A]/5 text-[#071327] font-semibold';
                        }

                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => {
                              const next = [...selectedAnswers];
                              next[qIndex] = optIdx;
                              setSelectedAnswers(next);
                              setQuizValidationError(null);
                            }}
                            className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors ${stateClasses}`}
                          >
                            <span className="font-mono text-xs font-semibold">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <span className="flex-1">{option}</span>
                          </button>
                        );
                      })}
                    </div>

                    {showFeedback && (
                      <p className="mt-3 text-xs leading-relaxed text-slate-700">
                        <strong className="text-[#071327]">Explicação: </strong>
                        {question.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {quizValidationError && (
              <p
                role="alert"
                className="mt-4 flex items-center gap-1.5 text-xs font-medium text-red-700"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{quizValidationError}</span>
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleQuizSubmit}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#D4AF37] px-6 py-2.5 text-sm font-bold text-[#071327] transition-colors hover:bg-[#E5C14D]"
              >
                {savedQuizAttempt
                  ? 'Atualizar respostas do teste'
                  : 'Verificar respostas'}
              </button>

              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>10 pontos por resposta certa</span>
              </span>
            </div>
          </section>
        </article>

        {/* Bottom Completion & Next/Previous Lesson Navigation */}
        <div className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-white/15 bg-[#0B1D3A] p-4 sm:flex-row sm:items-center">
          <button
            type="button"
            disabled={lessonIndex === 0}
            onClick={() => onSelectSiblingLesson(lessonIndex - 1)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Aula anterior</span>
          </button>

          <button
            type="button"
            onClick={onToggleComplete}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors ${
              isCompleted
                ? 'border border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                : 'bg-[#D4AF37] text-[#071327] hover:bg-[#E5C14D]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isCompleted ? 'Concluída' : 'Marcar como concluída'}
            </span>
          </button>

          <button
            type="button"
            disabled={lessonIndex >= totalInPillar - 1}
            onClick={() => onSelectSiblingLesson(lessonIndex + 1)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Próxima aula</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
