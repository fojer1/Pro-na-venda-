import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { COUNTRIES, findCountryByIso } from '../data/countries';
import {
  getAuthIntegrationStatus,
  submitRegisterRequest,
  validateRegisterForm,
} from '../services/authService';
import {
  AppScreen,
  AuthSession,
  FormFieldErrors,
  RegisterFormValues,
  ServiceOperationResult,
} from '../types/app';
import { GoogleSignInButton } from './GoogleSignInButton';

interface RegisterViewProps {
  onNavigate: (screen: AppScreen) => void;
  onAuthSuccess: (session: AuthSession) => void;
}

export function RegisterView({
  onNavigate,
  onAuthSuccess,
}: RegisterViewProps) {
  const defaultCountry = COUNTRIES[0];

  const [values, setValues] = useState<RegisterFormValues>({
    fullName: '',
    countryIso: defaultCountry.iso,
    dialCode: defaultCountry.dialCode,
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptedTerms: false,
  });
  const [errors, setErrors] = useState<FormFieldErrors<RegisterFormValues>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPolicyModal, setShowPolicyModal] = useState<
    'terms' | 'privacy' | null
  >(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] =
    useState<ServiceOperationResult | null>(null);

  const selectedCountry = findCountryByIso(values.countryIso);
  const integrationStatus = getAuthIntegrationStatus();

  const passwordsMatch =
    values.password.length > 0 &&
    values.confirmPassword.length > 0 &&
    values.password === values.confirmPassword;

  const handleFieldChange = (
    field: keyof RegisterFormValues,
    value: string | boolean
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitResult) {
      setSubmitResult(null);
    }
  };

  const handleCountryChange = (iso: string) => {
    const matched = findCountryByIso(iso);
    setValues((prev) => ({
      ...prev,
      countryIso: matched.iso,
      dialCode: matched.dialCode,
    }));
    setErrors((prev) => ({
      ...prev,
      countryIso: undefined,
      dialCode: undefined,
    }));
    if (submitResult) {
      setSubmitResult(null);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validateRegisterForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitResult({
        status: 'validation_error',
        title: 'Existem campos por corrigir',
        message:
          'Revise os campos assinalados abaixo para concluir a criação da conta.',
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const response = await submitRegisterRequest(values);
      if (response.status === 'success' && response.session) {
        onAuthSuccess(response.session);
        return;
      }

      if (response.fieldErrors) {
        setErrors((prev) => ({
          ...prev,
          ...(response.fieldErrors as FormFieldErrors<RegisterFormValues>),
        }));
      }
      setSubmitResult(response);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] bg-[#071327] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-2xl">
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
              PRO NA VENDA · Novo Aluno
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#071327] sm:text-3xl">
              Criar uma conta
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Crie a sua conta pessoal individual para aceder ao painel do aluno
              e às áreas do PRO NA VENDA.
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
                Os seus dados pessoais permanecem privados e as palavras-passe
                nunca são guardadas em texto simples.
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
              label="Registar e entrar com Google"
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
              ou preencher registo completo com e-mail
            </span>
            <div className="grow border-t border-slate-200" />
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Nome completo */}
            <div>
              <label
                htmlFor="reg-fullname"
                className="block text-sm font-semibold text-[#071327]"
              >
                Nome completo
              </label>
              <div className="relative mt-1.5">
                <User
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="reg-fullname"
                  type="text"
                  autoComplete="name"
                  value={values.fullName}
                  onChange={(e) =>
                    handleFieldChange('fullName', e.target.value)
                  }
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? 'reg-fullname-error' : undefined
                  }
                  placeholder="Ex.: Mariana Silva Almeida"
                  className={`min-h-[46px] w-full rounded-xl border bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none ${
                    errors.fullName
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-slate-300 focus:border-[#0B1D3A]'
                  }`}
                />
              </div>
              {errors.fullName && (
                <p
                  id="reg-fullname-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            {/* País de residência + Código telefónico + Número de telefone */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <label
                  htmlFor="reg-country"
                  className="block text-sm font-semibold text-[#071327]"
                >
                  País de residência
                </label>
                <div className="relative mt-1.5">
                  <Globe
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <select
                    id="reg-country"
                    value={values.countryIso}
                    onChange={(e) => handleCountryChange(e.target.value)}
                    aria-invalid={Boolean(errors.countryIso)}
                    className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-900 transition-colors focus:border-[#0B1D3A] focus:outline-none"
                  >
                    {COUNTRIES.map((country) => (
                      <option key={country.iso} value={country.iso}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.countryIso && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.countryIso}
                  </p>
                )}
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="reg-dialcode"
                  className="block text-sm font-semibold text-[#071327]"
                >
                  Código telefónico
                </label>
                <input
                  id="reg-dialcode"
                  type="text"
                  inputMode="tel"
                  value={values.dialCode}
                  onChange={(e) =>
                    handleFieldChange('dialCode', e.target.value)
                  }
                  aria-invalid={Boolean(errors.dialCode)}
                  aria-describedby={
                    errors.dialCode ? 'reg-dialcode-error' : undefined
                  }
                  className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-slate-50 px-3.5 font-mono text-sm tabular-nums text-slate-900 transition-colors focus:bg-white focus:outline-none ${
                    errors.dialCode
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-slate-300 focus:border-[#0B1D3A]'
                  }`}
                />
                {errors.dialCode && (
                  <p
                    id="reg-dialcode-error"
                    className="mt-1.5 text-xs font-medium text-red-700"
                  >
                    {errors.dialCode}
                  </p>
                )}
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="reg-phone"
                  className="block text-sm font-semibold text-[#071327]"
                >
                  Número de telefone
                </label>
                <div className="relative mt-1.5">
                  <Phone
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="reg-phone"
                    type="tel"
                    autoComplete="tel-national"
                    value={values.phoneNumber}
                    onChange={(e) =>
                      handleFieldChange('phoneNumber', e.target.value)
                    }
                    aria-invalid={Boolean(errors.phoneNumber)}
                    aria-describedby={
                      errors.phoneNumber ? 'reg-phone-error' : undefined
                    }
                    placeholder={selectedCountry.placeholder}
                    className={`min-h-[46px] w-full rounded-xl border bg-white pl-10 pr-3.5 font-mono text-sm tabular-nums text-slate-900 placeholder:font-sans placeholder:text-slate-400 transition-colors focus:outline-none ${
                      errors.phoneNumber
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-[#0B1D3A]'
                    }`}
                  />
                </div>
                {errors.phoneNumber && (
                  <p
                    id="reg-phone-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.phoneNumber}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Endereço de e-mail */}
            <div>
              <label
                htmlFor="reg-email"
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
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'reg-email-error' : undefined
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
                  id="reg-email-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            {/* Palavra-passe e Confirmar palavra-passe */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-sm font-semibold text-[#071327]"
                >
                  Palavra-passe
                </label>
                <div className="relative mt-1.5">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={values.password}
                    onChange={(e) =>
                      handleFieldChange('password', e.target.value)
                    }
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password
                        ? 'reg-password-error'
                        : 'reg-password-hint'
                    }
                    placeholder="Mín. 8 caracteres"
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
                {errors.password ? (
                  <p
                    id="reg-password-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.password}</span>
                  </p>
                ) : (
                  <p
                    id="reg-password-hint"
                    className="mt-1.5 text-xs text-slate-500"
                  >
                    Use pelo menos 8 caracteres com letras e números.
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-confirm-password"
                  className="block text-sm font-semibold text-[#071327]"
                >
                  Confirmar palavra-passe
                </label>
                <div className="relative mt-1.5">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="reg-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={values.confirmPassword}
                    onChange={(e) =>
                      handleFieldChange('confirmPassword', e.target.value)
                    }
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={
                      errors.confirmPassword
                        ? 'reg-confirm-password-error'
                        : undefined
                    }
                    placeholder="Repita a palavra-passe"
                    className={`min-h-[46px] w-full rounded-xl border bg-white pl-10 pr-12 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none ${
                      errors.confirmPassword
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-[#0B1D3A]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? 'Ocultar confirmação'
                        : 'Mostrar confirmação'
                    }
                    className="absolute right-1 top-1/2 flex min-h-[40px] min-w-[40px] -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition-colors hover:text-[#071327]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword ? (
                  <p
                    id="reg-confirm-password-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.confirmPassword}</span>
                  </p>
                ) : passwordsMatch ? (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>As palavras-passe coincidem.</span>
                  </p>
                ) : null}
              </div>
            </div>

            {/* Termos de utilização e Política de privacidade */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <label className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
                <input
                  id="reg-terms"
                  type="checkbox"
                  checked={values.acceptedTerms}
                  onChange={(e) =>
                    handleFieldChange('acceptedTerms', e.target.checked)
                  }
                  aria-invalid={Boolean(errors.acceptedTerms)}
                  aria-describedby={
                    errors.acceptedTerms ? 'reg-terms-error' : undefined
                  }
                  className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 accent-[#0B1D3A]"
                />
                <span className="leading-relaxed">
                  Li e aceito os{' '}
                  <button
                    type="button"
                    onClick={() => setShowPolicyModal('terms')}
                    className="font-semibold text-[#0B1D3A] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#8A680C]"
                  >
                    termos de utilização
                  </button>{' '}
                  e a{' '}
                  <button
                    type="button"
                    onClick={() => setShowPolicyModal('privacy')}
                    className="font-semibold text-[#0B1D3A] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#8A680C]"
                  >
                    política de privacidade
                  </button>{' '}
                  do PRO NA VENDA.
                </span>
              </label>

              {errors.acceptedTerms && (
                <p
                  id="reg-terms-error"
                  className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.acceptedTerms}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-bold tracking-wide text-[#071327] transition-colors hover:bg-[#E5C14D] disabled:opacity-60"
            >
              {isSubmitting ? 'A criar conta...' : 'CRIAR MINHA CONTA'}
            </button>
          </form>

          <div className="mt-6 border-t border-slate-200 pt-5 text-center text-sm text-slate-600">
            <span>Já tem conta no PRO NA VENDA? </span>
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

      {/* Modal de Termos de Utilização e Política de Privacidade */}
      {showPolicyModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-semibold text-[#8A680C]">
                  PRO NA VENDA
                </p>
                <h2
                  id="policy-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#071327]"
                >
                  {showPolicyModal === 'terms'
                    ? 'Termos de Utilização'
                    : 'Política de Privacidade'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowPolicyModal(null)}
                aria-label="Fechar"
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 max-h-72 space-y-3 overflow-y-auto text-sm leading-relaxed text-slate-600">
              {showPolicyModal === 'terms' ? (
                <>
                  <p>
                    1. A conta criada no PRO NA VENDA é pessoal e intransmissível,
                    destinando-se exclusivamente ao acesso do aluno titular à
                    formação em vendas e à área PRO AI.
                  </p>
                  <p>
                    2. O aluno compromete-se a fornecer dados verdadeiros no
                    momento do registo e a manter a confidencialidade da sua
                    palavra-passe.
                  </p>
                  <p>
                    3. Cada endereço de e-mail só pode estar associado a uma
                    única conta individual na plataforma.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    1. Os dados pessoais recolhidos (nome completo, país de
                    residência, telefone e endereço de e-mail) são mantidos
                    privados e utilizados apenas para identificação e acesso do
                    aluno à sua conta no PRO NA VENDA.
                  </p>
                  <p>
                    2. As palavras-passe são protegidas por encriptação
                    criptográfica no servidor e nunca são armazenadas ou
                    transmitidas em texto simples.
                  </p>
                  <p>
                    3. Os seus dados de contacto não são partilhados nem
                    expostos publicamente a outros utilizadores.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => {
                  handleFieldChange('acceptedTerms', true);
                  setShowPolicyModal(null);
                }}
                className="min-h-[44px] rounded-xl bg-[#0B1D3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#122B52]"
              >
                Aceitar e fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
