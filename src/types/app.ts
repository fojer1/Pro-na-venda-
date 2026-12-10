export type AppScreen =
  | 'welcome'
  | 'auth-choice'
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'dashboard'
  | 'academy'
  | 'pro-ai'
  | 'architecture';

export type CommunicationMode = 'text' | 'voice';

export interface CountryOption {
  iso: string;
  name: string;
  dialCode: string;
  placeholder: string;
}

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface RegisterFormValues {
  fullName: string;
  countryIso: string;
  dialCode: string;
  phoneNumber: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

export type FormFieldErrors<T> = Partial<Record<keyof T, string>>;

export interface StudentProfile {
  id: string;
  fullName: string;
  countryIso: string;
  countryName: string;
  dialCode: string;
  phoneNumber: string;
  email: string;
  acceptedTermsAt: string;
  createdAt: string;
}

export interface AuthSession {
  token: string;
  provider?: 'server_scrypt' | 'firebase_google';
  student: StudentProfile;
}

export interface ServiceStatusReport {
  configured: boolean;
  label: string;
  detail: string;
}

export interface ServiceOperationResult {
  status: 'validation_error' | 'service_not_configured' | 'error' | 'success';
  title: string;
  message: string;
  session?: AuthSession;
  fieldErrors?: Partial<Record<string, string>>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'notice';
  content: string;
  timestamp: string;
  mode: CommunicationMode;
  ttsAvailable: boolean;
}

export interface ConversationSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export type PlatformModuleId =
  | 'academia'
  | 'pilares'
  | 'treinamentos'
  | 'exercicios'
  | 'comunidade'
  | 'pro-ai'
  | 'certificados'
  | 'admin'
  | 'pagamentos';

export interface PlatformModuleSpec {
  id: PlatformModuleId;
  order: string;
  title: string;
  category: 'Formação' | 'Prática & IA' | 'Gestão & Ecossistema';
  description: string;
  stageStatus: 'Interface preparada' | 'Arquitetura prevista';
  targetScreen?: AppScreen;
  plannedCapabilities: string[];
}
