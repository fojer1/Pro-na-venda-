import { findCountryByIso } from '../data/countries';
import {
  AuthSession,
  FormFieldErrors,
  LoginFormValues,
  RegisterFormValues,
  ServiceOperationResult,
  ServiceStatusReport,
  StudentProfile,
} from '../types/app';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface AuthBackendStatus {
  provider: string;
  firebaseConfigured: boolean;
  passwordResetEmailConfigured: boolean;
}

export function getAuthIntegrationStatus(): ServiceStatusReport {
  return {
    configured: true,
    label: 'Registo e autenticação seguros ativos',
    detail:
      'As palavras-passe são protegidas por encriptação scrypt no servidor, sem armazenamento em texto simples. A recuperação automática por e-mail requer configuração adicional do Firebase Authentication ou serviço SMTP.',
  };
}

export async function fetchAuthBackendStatus(): Promise<AuthBackendStatus | null> {
  try {
    const response = await fetch('/api/auth/status');
    if (!response.ok) return null;
    return (await response.json()) as AuthBackendStatus;
  } catch {
    return null;
  }
}

export function validateLoginForm(
  values: LoginFormValues
): FormFieldErrors<LoginFormValues> {
  const errors: FormFieldErrors<LoginFormValues> = {};

  if (!values.email.trim()) {
    errors.email = 'Introduza o seu endereço de e-mail.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Introduza um e-mail válido (ex.: nome@empresa.pt).';
  }

  if (!values.password) {
    errors.password = 'Introduza a sua palavra-passe.';
  } else if (values.password.length < 8) {
    errors.password = 'A palavra-passe deve ter pelo menos 8 caracteres.';
  }

  return errors;
}

export function validateRegisterForm(
  values: RegisterFormValues
): FormFieldErrors<RegisterFormValues> {
  const errors: FormFieldErrors<RegisterFormValues> = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Introduza o seu nome completo.';
  } else if (trimmedName.split(/\s+/).length < 2) {
    errors.fullName = 'Indique nome e apelido completos.';
  }

  if (!values.countryIso) {
    errors.countryIso = 'Selecione o seu país de residência.';
  }

  if (!values.dialCode.trim()) {
    errors.dialCode = 'Indique o código telefónico do país.';
  }

  const digitsOnly = values.phoneNumber.replace(/\D/g, '');
  if (!digitsOnly) {
    errors.phoneNumber = 'Introduza o número de telefone.';
  } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phoneNumber = 'O número deve conter entre 7 e 15 dígitos.';
  }

  if (!values.email.trim()) {
    errors.email = 'Introduza o seu endereço de e-mail.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Introduza um e-mail válido (ex.: nome@empresa.pt).';
  }

  if (!values.password) {
    errors.password = 'Crie uma palavra-passe.';
  } else if (values.password.length < 8) {
    errors.password = 'A palavra-passe deve ter pelo menos 8 caracteres.';
  } else if (!/[A-Za-zÀ-ÿ]/.test(values.password) || !/\d/.test(values.password)) {
    errors.password = 'Inclua pelo menos uma letra e um número.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Confirme a sua palavra-passe.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'As palavras-passe não coincidem.';
  }

  if (!values.acceptedTerms) {
    errors.acceptedTerms =
      'Aceite os termos de utilização e a política de privacidade para criar a conta.';
  }

  return errors;
}

export function validateForgotPasswordEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Introduza o endereço de e-mail associado à sua conta.';
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return 'Introduza um endereço de e-mail válido (ex.: nome@empresa.pt).';
  }
  return null;
}

export async function submitLoginRequest(
  values: LoginFormValues
): Promise<ServiceOperationResult> {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: values.email.trim(),
        password: values.password,
      }),
    });

    const contentType = response.headers.get('content-type') ?? '';
    if (!contentType.toLowerCase().includes('application/json')) {
      return {
        status: 'service_not_configured',
        title: 'Servidor de contas por e-mail indisponível aqui',
        message:
          'Este alojamento estático (ex.: GitHub Pages) não possui o servidor Node para contas por e-mail. Utilize o botão "Entrar com Google" acima ou publique no Cloud Run.',
      };
    }

    const data = (await response.json().catch(() => ({}))) as {
      token?: string;
      student?: StudentProfile;
      error?: string;
    };

    if (!response.ok || !data.token || !data.student) {
      return {
        status: 'error',
        title: 'Não foi possível iniciar sessão',
        message:
          data.error ||
          'Verifique o seu e-mail e palavra-passe e tente novamente.',
      };
    }

    const session: AuthSession = {
      token: data.token,
      provider: 'server_scrypt',
      student: data.student,
    };

    return {
      status: 'success',
      title: 'Sessão iniciada com sucesso',
      message: `Bem-vindo(a) de volta, ${data.student.fullName}.`,
      session,
    };
  } catch {
    return {
      status: 'error',
      title: 'Erro de ligação ao servidor',
      message:
        'Não foi possível contactar o servidor de autenticação. Pode entrar com a sua conta Google acima ou tentar novamente.',
    };
  }
}

export async function submitRegisterRequest(
  values: RegisterFormValues
): Promise<ServiceOperationResult> {
  const country = findCountryByIso(values.countryIso);

  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: values.fullName.trim(),
        countryIso: country.iso,
        countryName: country.name,
        dialCode: values.dialCode.trim(),
        phoneNumber: values.phoneNumber.trim(),
        email: values.email.trim(),
        password: values.password,
        confirmPassword: values.confirmPassword,
        acceptedTerms: values.acceptedTerms,
      }),
    });

    const contentType = response.headers.get('content-type') ?? '';
    if (!contentType.toLowerCase().includes('application/json')) {
      return {
        status: 'service_not_configured',
        title: 'Servidor de registo por e-mail indisponível aqui',
        message:
          'Este alojamento estático (ex.: GitHub Pages) não possui o servidor Node para registo por e-mail. Utilize o botão "Registar e entrar com Google" acima ou publique no Cloud Run.',
      };
    }

    const data = (await response.json().catch(() => ({}))) as {
      token?: string;
      student?: StudentProfile;
      error?: string;
      fieldErrors?: Record<string, string>;
    };

    if (!response.ok || !data.token || !data.student) {
      return {
        status: response.status === 400 ? 'validation_error' : 'error',
        title:
          response.status === 409
            ? 'E-mail já registado'
            : 'Não foi possível criar a conta',
        message:
          data.error || 'Reveja os dados introduzidos e tente novamente.',
        fieldErrors: data.fieldErrors,
      };
    }

    const session: AuthSession = {
      token: data.token,
      provider: 'server_scrypt',
      student: data.student,
    };

    return {
      status: 'success',
      title: 'Conta criada com sucesso',
      message: `Bem-vindo(a) ao PRO NA VENDA, ${data.student.fullName}.`,
      session,
    };
  } catch {
    return {
      status: 'error',
      title: 'Erro de ligação ao servidor',
      message:
        'Não foi possível contactar o servidor para concluir o registo. Pode utilizar a opção "Registar e entrar com Google" acima.',
    };
  }
}

export async function submitPasswordRecoveryRequest(
  email: string
): Promise<ServiceOperationResult> {
  try {
    const response = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim() }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      configured?: boolean;
      error?: string;
      message?: string;
    };

    if (response.status === 503 || data.configured === false) {
      return {
        status: 'service_not_configured',
        title: 'Serviço de envio de e-mail por configurar',
        message:
          data.error ||
          'A recuperação automática por e-mail requer a configuração do Firebase Authentication (E-mail/Palavra-passe) ou de um servidor SMTP.',
      };
    }

    if (!response.ok) {
      return {
        status: 'error',
        title: 'Não foi possível processar o pedido',
        message: data.error || 'Verifique o e-mail introduzido.',
      };
    }

    return {
      status: 'success',
      title: 'Instruções enviadas',
      message:
        data.message ||
        'Se existir uma conta associada a este e-mail, receberá as instruções de recuperação.',
    };
  } catch {
    return {
      status: 'error',
      title: 'Erro de ligação ao servidor',
      message: 'Não foi possível contactar o servidor neste momento.',
    };
  }
}
