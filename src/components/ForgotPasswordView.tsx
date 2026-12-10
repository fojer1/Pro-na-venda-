import { AlertCircle, ArrowLeft, Info, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import {
  submitPasswordRecoveryRequest,
  validateForgotPasswordEmail,
} from '../services/authService';
import { AppScreen, ServiceOperationResult } from '../types/app';

interface ForgotPasswordViewProps {
  onNavigate: (screen: AppScreen) => void;
}

export function ForgotPasswordView({ onNavigate }: ForgotPasswordViewProps) {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<ServiceOperationResult | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationError = validateForgotPasswordEmail(email);
    if (validationError) {
      setEmailError(validationError);
      setResult(null);
      return;
    }

    setEmailError(null);
    setIsSubmitting(true);
    try {
      const response = await submitPasswordRecoveryRequest(email);
      setResult(response);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] bg-[#071327] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-lg">
        <button
          type="button"
          onClick={() => onNavigate('login')}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-[#F3D56B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar ao início de sessão</span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl shadow-black/30 sm:p-8"
        >
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#8A680C]">
              PRO NA VENDA · Recuperação de Conta
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#071327] sm:text-3xl">
              Recuperar palavra-passe
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Introduza o endereço de e-mail associado à sua conta para
              solicitar a reposição da palavra-passe.
            </p>
          </div>

          {result && (
            <div
              role={result.status === 'error' ? 'alert' : 'status'}
              className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                result.status === 'error'
                  ? 'border-red-200 bg-red-50 text-red-900'
                  : result.status === 'service_not_configured'
                    ? 'border-amber-200 bg-amber-50 text-amber-950'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-950'
              }`}
            >
              {result.status === 'error' ? (
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
                  aria-hidden="true"
                />
              ) : (
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-800"
                  aria-hidden="true"
                />
              )}
              <div>
                <p className="font-semibold">{result.title}</p>
                <p className="mt-1 text-xs leading-relaxed opacity-95">
                  {result.message}
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="recovery-email"
                className="block text-sm font-semibold text-[#071327]"
              >
                Endereço de e-mail
              </label>
              <div className="relative mt-1.5">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="recovery-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                    if (result) setResult(null);
                  }}
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={
                    emailError ? 'recovery-email-error' : undefined
                  }
                  placeholder="exemplo@empresa.pt"
                  className={`min-h-[46px] w-full rounded-xl border bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none ${
                    emailError
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-slate-300 focus:border-[#0B1D3A]'
                  }`}
                />
              </div>
              {emailError && (
                <p
                  id="recovery-email-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{emailError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#0B1D3A] px-6 py-3 text-sm font-bold tracking-wide text-white transition-colors hover:bg-[#122B52] disabled:opacity-60"
            >
              {isSubmitting
                ? 'A verificar pedido...'
                : 'SOLICITAR RECUPERAÇÃO'}
            </button>
          </form>

          <div className="mt-6 border-t border-slate-200 pt-5 text-center text-sm text-slate-600">
            <span>Lembrou-se da palavra-passe? </span>
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="font-semibold text-[#0B1D3A] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#8A680C]"
            >
              Entrar na minha conta
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
