import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Edit3,
  Globe,
  Layers,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useEffect, useState } from 'react';
import {
  getLessonLocation,
  getOverallAcademyStats,
  getRecommendedContinueRef,
} from '../data/academy';
import {
  createEmptyAcademyProgress,
  StudentAcademyProgress,
} from '../data/academy/types';
import { COUNTRIES, findCountryByIso } from '../data/countries';
import { updateFirebaseStudentProfile } from '../services/firebaseStudentService';
import { AppScreen, StudentProfile } from '../types/app';

interface StudentDashboardViewProps {
  student: StudentProfile;
  isFirebaseGoogle?: boolean;
  academyProgress?: StudentAcademyProgress;
  onNavigate: (screen: AppScreen) => void;
  onProfileUpdated?: (student: StudentProfile) => void;
  onSignOut: () => void;
}

export function StudentDashboardView({
  student,
  isFirebaseGoogle = false,
  academyProgress,
  onNavigate,
  onProfileUpdated,
  onSignOut,
}: StudentDashboardViewProps) {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [fullNameInput, setFullNameInput] = useState(student.fullName);
  const [countryIsoInput, setCountryIsoInput] = useState(student.countryIso);
  const [dialCodeInput, setDialCodeInput] = useState(student.dialCode);
  const [phoneInput, setPhoneInput] = useState(student.phoneNumber);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    setFullNameInput(student.fullName);
    setCountryIsoInput(student.countryIso);
    setDialCodeInput(student.dialCode);
    setPhoneInput(student.phoneNumber);
  }, [student]);

  const firstName = student.fullName.split(/\s+/)[0] || student.fullName;
  const formattedDate = new Date(student.createdAt).toLocaleDateString('pt-PT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  const effectiveProgress = academyProgress ?? createEmptyAcademyProgress();
  const overallStats = getOverallAcademyStats(effectiveProgress);
  const continueRef = getRecommendedContinueRef(effectiveProgress);
  const continueLoc = getLessonLocation(
    continueRef.pillarId,
    continueRef.lessonId
  );

  const handleSaveProfile = async (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = fullNameInput.trim();
    if (trimmedName.length < 2) {
      setProfileMessage({
        type: 'error',
        text: 'O nome completo deve ter pelo menos 2 caracteres.',
      });
      return;
    }

    setIsSavingProfile(true);
    setProfileMessage(null);
    try {
      const updated = await updateFirebaseStudentProfile(student.id, {
        fullName: trimmedName,
        countryIso: countryIsoInput,
        dialCode: dialCodeInput,
        phoneNumber: phoneInput,
      });
      onProfileUpdated?.(updated);
      setIsEditingProfile(false);
      setProfileMessage({
        type: 'success',
        text: 'Dados privados atualizados no Cloud Firestore.',
      });
    } catch (err) {
      setProfileMessage({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Não foi possível atualizar os seus dados neste momento.',
      });
    } finally {
      setIsSavingProfile(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] bg-[#071327] text-white">
      {/* Header Band */}
      <div className="border-b border-white/10 bg-[#0B1D3A] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#F3D56B]">
              Painel Principal · PRO NA VENDA
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Bem-vindo(a), {firstName}!
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              A sua conta pessoal está ativa. Aceda à mentoria por voz e texto
              no PRO AI ou acompanhe a estrutura da academia.
            </p>
          </div>

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37]/60 hover:bg-white/10"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Terminar sessão</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Primary Learning Actions (Left 7 cols) */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-[#D4AF37]/50 bg-[#0B1D3A] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F3D56B]">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-semibold tabular-nums text-[#F3D56B]">
                  {overallStats.completedCount}/{overallStats.totalCount} aulas ·{' '}
                  {effectiveProgress.totalScore} pts
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold text-white">
                ACADEMIA PRO NA VENDA
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Formação completa em quatro pilares — do nível iniciante à
                conversão profissional, com 40 módulos, áudio, exercícios e
                testes associados à sua conta.
              </p>

              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>
                    {continueRef.isResume
                      ? `Última aula: ${continueLoc.pillar.shortTitle} · Módulo ${continueLoc.lesson.moduleNumber}`
                      : 'Pronto para iniciar o Pilar 1'}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-[#F3D56B]">
                    {overallStats.percent}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#D4AF37] transition-all duration-300"
                    style={{ width: `${overallStats.percent}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('academy')}
                className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#071327] transition-colors hover:bg-[#E5C14D]"
              >
                <span>
                  {continueRef.isResume
                    ? 'Continuar na Academia'
                    : 'Entrar na Academia PRO NA VENDA'}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-2xl border border-white/15 bg-[#0B1D3A] p-6 sm:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F3D56B]">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-white">
                PRO AI — Treinador de Vendas
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Converse por voz em tempo real ou por texto para treinar
                prospeção, diagnóstico consultivo, objeções de preço e fecho de
                negócios.
              </p>

              <button
                type="button"
                onClick={() => onNavigate('pro-ai')}
                className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-[#D4AF37]/10 px-6 py-3 text-sm font-bold text-[#F3D56B] transition-colors hover:bg-[#D4AF37] hover:text-[#071327]"
              >
                <span>Abrir área PRO AI</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-2xl border border-white/15 bg-[#0B1D3A]/60 p-6 sm:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#F3D56B]">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-white">
                Estrutura e Próximos Módulos
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Consulte a organização completa da plataforma, incluindo
                Treinamentos Diários, Exercícios Práticos, Comunidade e
                Certificados.
              </p>

              <button
                type="button"
                onClick={() => onNavigate('architecture')}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37]/60 hover:bg-white/10"
              >
                <span>Ver estrutura da plataforma</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Private Student Profile Card (Right 5 cols) */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#8A680C]">
                    {isFirebaseGoogle
                      ? 'Conta Google · Cloud Firestore'
                      : 'Conta Individual'}
                  </p>
                  <h2 className="mt-0.5 font-display text-xl font-bold text-[#071327]">
                    Os seus dados privados
                  </h2>
                </div>
                <ShieldCheck
                  className="h-5 w-5 text-[#0B1D3A]"
                  aria-hidden="true"
                />
              </div>

              {profileMessage && (
                <div
                  role={profileMessage.type === 'error' ? 'alert' : 'status'}
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3 text-xs ${
                    profileMessage.type === 'error'
                      ? 'border-red-200 bg-red-50 text-red-900'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  }`}
                >
                  {profileMessage.type === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  )}
                  <span>{profileMessage.text}</span>
                </div>
              )}

              {isEditingProfile && isFirebaseGoogle ? (
                <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="dash-fullname"
                      className="block text-xs font-semibold text-[#071327]"
                    >
                      Nome completo
                    </label>
                    <input
                      id="dash-fullname"
                      type="text"
                      value={fullNameInput}
                      onChange={(e) => setFullNameInput(e.target.value)}
                      className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm text-slate-900 focus:border-[#0B1D3A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dash-country"
                      className="block text-xs font-semibold text-[#071327]"
                    >
                      País de residência
                    </label>
                    <select
                      id="dash-country"
                      value={countryIsoInput}
                      onChange={(e) => {
                        const matched = findCountryByIso(e.target.value);
                        setCountryIsoInput(matched.iso);
                        setDialCodeInput(matched.dialCode);
                      }}
                      className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#0B1D3A] focus:outline-none"
                    >
                      {COUNTRIES.map((country) => (
                        <option key={country.iso} value={country.iso}>
                          {country.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label
                        htmlFor="dash-dial"
                        className="block text-xs font-semibold text-[#071327]"
                      >
                        Indicativo
                      </label>
                      <input
                        id="dash-dial"
                        type="text"
                        value={dialCodeInput}
                        onChange={(e) => setDialCodeInput(e.target.value)}
                        className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 font-mono text-sm text-slate-900 focus:border-[#0B1D3A] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="col-span-2">
                      <label
                        htmlFor="dash-phone"
                        className="block text-xs font-semibold text-[#071327]"
                      >
                        Telefone
                      </label>
                      <input
                        id="dash-phone"
                        type="tel"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        placeholder={findCountryByIso(countryIsoInput).placeholder}
                        className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 font-mono text-sm text-slate-900 focus:border-[#0B1D3A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <button
                      type="submit"
                      disabled={isSavingProfile}
                      className="min-h-[42px] flex-1 rounded-xl bg-[#0B1D3A] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#122B52] disabled:opacity-60"
                    >
                      {isSavingProfile ? 'A guardar...' : 'Guardar alterações'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditingProfile(false);
                        setFullNameInput(student.fullName);
                        setCountryIsoInput(student.countryIso);
                        setDialCodeInput(student.dialCode);
                        setPhoneInput(student.phoneNumber);
                      }}
                      className="min-h-[42px] rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <dl className="mt-5 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <User
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-medium text-slate-500">
                          Nome completo
                        </dt>
                        <dd className="mt-0.5 font-semibold text-[#071327]">
                          {student.fullName}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-medium text-slate-500">
                          Endereço de e-mail
                        </dt>
                        <dd className="mt-0.5 font-medium text-slate-800 break-all">
                          {student.email}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Globe
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-medium text-slate-500">
                          País de residência
                        </dt>
                        <dd className="mt-0.5 font-medium text-slate-800">
                          {student.countryName}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-medium text-slate-500">
                          Telefone
                        </dt>
                        <dd className="mt-0.5 font-mono text-sm tabular-nums text-slate-800">
                          {student.phoneNumber
                            ? `${student.dialCode} ${student.phoneNumber}`
                            : 'Por preencher'}
                        </dd>
                      </div>
                    </div>
                  </dl>

                  {isFirebaseGoogle && (
                    <button
                      type="button"
                      onClick={() => {
                        setProfileMessage(null);
                        setIsEditingProfile(true);
                      }}
                      className="mt-5 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-[#0B1D3A] transition-colors hover:bg-slate-50"
                    >
                      <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Completar ou editar dados pessoais</span>
                    </button>
                  )}
                </>
              )}

              <div className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500">
                Conta criada em {formattedDate} · Dados visíveis apenas para si.
              </div>
            </div>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
