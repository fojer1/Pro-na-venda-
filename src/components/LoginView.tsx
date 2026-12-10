import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import {
  getAuthIntegrationStatus,
  submitLoginRequest,
  validateLoginForm,
} from '../services/authService';
import {
  AppScreen,
  AuthSession,
  FormFieldErrors,
  LoginFormValues,
  ServiceOperationResult,
} from '../types/app';
import { GoogleSignInButton } from './GoogleSignInButton';

interface LoginViewProps {
  onNavigate: (screen: AppScreen) => void;
  onAuthSuccess: (session: AuthSession) => void;
}

export function LoginView({ onNavigate, onAuthSuccess }: LoginViewProps) {
  const [values, setValues] = useState<LoginFormValues>({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<FormFieldErrors<LoginFormValues>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] =
    useState<ServiceOperationResult | null>(null);

  const integrationStatus = getAuthIntegrationStatus();

  const handleFieldChange = (field: keyof LoginFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitResult) {
      setSubmitResult(null);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validateLoginForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitResult({
        status: 'validation_error',
        title: 'Verifique os campos assinalados',
        message: 'Corrija os dados de acesso antes de avançar.',
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const response = await submitLoginRequest(values);
      if (response.status === 'success' && response.session) {
        onAuthSuccess(response.session);
        return;
      }
      setSubmitResult(response);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] bg-[#071327] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-lg">
        <button
          type="button"
          onClick={() => onNavigate('auth-choice')}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-[#F3D56B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar às opções de acesso</span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl shadow-black/30 sm:p-8"
        >
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#8A680C]">
              PRO NA VENDA · Acesso de Aluno
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#071327] sm:text-3xl">
              Entrar na minha conta
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Introduza o seu e-mail e palavra-passe para aceder ao seu painel
              principal no PRO NA VENDA.
            </p>
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1D3A]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#071327]">
                {integrationStatus.label}
              </p>
              <p className="mt-0.5 text-slate-600">
                Acesso individual protegido por verificação criptográfica de
                credenciais.
              </p>
            </div>
          </div>

          {submitResult && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
            >
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">{submitResult.title}</p>
                <p className="mt-1 text-xs leading-relaxed opacity-90">
                  {submitResult.message}
                </p>
              </div>
            </div>
          )}

          <div className="mt-6">
            <GoogleSignInButton
              label="Entrar com Google"
              disabled={isSubmitting}
              onSuccess={(session) => {
                setSubmitResult(null);
                onAuthSuccess(session);
              }}
              onError={(err) => setSubmitResult(err)}
            />
          </div>

          <div className="relative my-5 flex items-center">
            <div className="grow border-t border-slate-200" />
            <span className="mx-3 shrink-0 text-xs font-medium text-slate-500">
              ou entrar com e-mail
            </span>
            <div className="grow border-t border-slate-200" />
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-semibold text-[#071327]"
              >
                E-mail
              </label>
              <div className="relative mt-1.5">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'login-email-error' : undefined
                  }
                  placeholder="exemplo@empresa.pt"
                  className={`min-h-[46px] w-full rounded-xl border bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none ${
                    errors.email
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-slate-300 focus:border-[#0B1D3A]'
                  }`}
                />
              </div>
              {errors.email && (
                <p
                  id="login-email-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="login-password"
                  className="block text-sm font-semibold text-[#071327]"
                >
                  Palavra-passe
                </label>
                <button
                  type="button"
                  onClick={() => onNavigate('forgot-password')}
                  className="text-xs font-semibold text-[#0B1D3A] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#8A680C]"
                >
                  ESQUECI A MINHA PALAVRA-PASSE
                </button>
              </div>
              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={values.password}
                  onChange={(e) =>
                    handleFieldChange('password', e.target.value)
                  }
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? 'login-password-error' : undefined
                  }
                  placeholder="Mínimo de 8 caracteres"
                  className={`min-h-[46px] w-full rounded-xl border bg-white pl-10 pr-12 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none ${
                    errors.password
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-slate-300 focus:border-[#0B1D3A]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword
                      ? 'Ocultar palavra-passe'
                      : 'Mostrar palavra-passe'
                  }
                  className="absolute right-1 top-1/2 flex min-h-[40px] min-w-[40px] -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition-colors hover:text-[#071327]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p
                  id="login-password-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.password}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#0B1D3A] px-6 py-3 text-sm font-bold tracking-wide text-white transition-colors hover:bg-[#122B52] disabled:opacity-60"
            >
              {isSubmitting ? 'A entrar...' : 'ENTRAR'}
            </button>
          </form>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-600 sm:flex-row">
            <span>Ainda não tem conta?</span>
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-[#0B1D3A] px-4 py-2 text-xs font-bold tracking-wide text-[#0B1D3A] transition-colors hover:bg-[#0B1D3A] hover:text-white"
            >
              CRIAR NOVA CONTA
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
