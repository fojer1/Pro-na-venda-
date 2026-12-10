import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  LogIn,
  MessageSquare,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  AppScreen,
  AuthSession,
  ServiceOperationResult,
} from '../types/app';
import { GoogleSignInButton } from './GoogleSignInButton';

interface AuthChoiceViewProps {
  onNavigate: (screen: AppScreen) => void;
  onAuthSuccess: (session: AuthSession) => void;
}

export function AuthChoiceView({
  onNavigate,
  onAuthSuccess,
}: AuthChoiceViewProps) {
  const [googleError, setGoogleError] =
    useState<ServiceOperationResult | null>(null);

  return (
    <section className="min-h-[calc(100vh-4rem)] bg-[#071327] px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <button
          type="button"
          onClick={() => onNavigate('welcome')}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-[#F3D56B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar às boas-vindas</span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6"
        >
          <p className="text-xs font-medium tracking-wide text-[#F3D56B]">
            Acesso à Plataforma
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Como pretende continuar?
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            Entre rapidamente com a sua conta Google sincronizada na nuvem ou
            utilize o acesso por e-mail e palavra-passe do PRO NA VENDA.
          </p>

          {googleError && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-xl border border-red-400/40 bg-red-950/60 p-4 text-sm text-red-100"
            >
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-red-300"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">{googleError.title}</p>
                <p className="mt-1 text-xs leading-relaxed opacity-90">
                  {googleError.message}
                </p>
              </div>
            </div>
          )}

          {/* Fast Google Cloud Sign-In via Firebase */}
          <div className="mt-8 rounded-2xl border border-[#D4AF37]/40 bg-[#0B1D3A] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F3D56B]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Acesso rápido com Google
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  Guarda automaticamente o seu perfil privado e o progresso da
                  Academia no Cloud Firestore.
                </p>
              </div>
            </div>

            <div className="mt-4 sm:mt-0 sm:w-64 sm:shrink-0">
              <GoogleSignInButton
                variant="dark"
                onSuccess={(session) => {
                  setGoogleError(null);
                  onAuthSuccess(session);
                }}
                onError={(err) => setGoogleError(err)}
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Option 1: Login */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#0B1D3A] p-7 transition-colors hover:border-[#D4AF37]/50">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#F3D56B]">
                  <LogIn className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold text-white">
                  Entrar na minha conta
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Para alunos e profissionais com conta existente que pretendem
                  aceder com o seu e-mail e palavra-passe.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-transparent px-5 py-3 text-sm font-semibold text-[#F3D56B] transition-colors hover:bg-[#D4AF37] hover:text-[#071327]"
              >
                <span>Entrar na minha conta</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            {/* Option 2: Create Account */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/40 bg-white p-7 text-slate-900 shadow-xl shadow-black/20">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1D3A] text-[#F3D56B]">
                  <UserPlus className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold text-[#071327]">
                  Criar uma conta
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Registo completo preparado com nome completo, país, código
                  telefónico automático, telefone, e-mail e palavra-passe.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1D3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#122B52]"
              >
                <span>Criar uma conta</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Prepared PRO AI Entry Strip */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#0B1D3A]/60 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F3D56B]">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Conhecer a área PRO AI
                </h3>
                <p className="mt-0.5 text-sm text-slate-300">
                  Pode explorar desde já a interface conversacional preparada
                  para texto, voz e histórico de conversas.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('pro-ai')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#071327] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E5C14D]"
            >
              <span>Abrir PRO AI</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
