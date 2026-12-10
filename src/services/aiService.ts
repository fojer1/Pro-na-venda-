import { ChatMessage, ServiceStatusReport } from '../types/app';

export interface ProAiBackendStatus {
  configured: boolean;
  services: {
    aiEngine: boolean;
    speechToText: boolean;
    textToSpeech: boolean;
    liveVoice: boolean;
  };
}

export interface ProAiServiceCapabilities {
  aiEngine: ServiceStatusReport;
  speechToText: ServiceStatusReport;
  textToSpeech: ServiceStatusReport;
  liveVoice: ServiceStatusReport;
  browserMicrophoneSupported: boolean;
  browserAudioSupported: boolean;
}

export interface ProAiHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

export async function fetchProAiBackendStatus(): Promise<ProAiBackendStatus> {
  const response = await fetch('/api/pro-ai/status');
  if (!response.ok) {
    throw new Error('Não foi possível verificar o estado do servidor PRO AI.');
  }
  return (await response.json()) as ProAiBackendStatus;
}

export function buildProAiCapabilities(
  backendStatus: ProAiBackendStatus | null
): ProAiServiceCapabilities {
  const hasWindow = typeof window !== 'undefined';
  const browserMicrophoneSupported =
    hasWindow &&
    Boolean(
      navigator.mediaDevices &&
        typeof navigator.mediaDevices.getUserMedia === 'function'
    );
  const browserAudioSupported =
    hasWindow &&
    ('AudioContext' in window || 'webkitAudioContext' in window);

  const configured = Boolean(backendStatus?.configured);

  return {
    aiEngine: {
      configured: Boolean(backendStatus?.services.aiEngine),
      label: configured
        ? 'Motor de IA ativo'
        : 'Motor de IA não configurado',
      detail: configured
        ? 'Conectado ao assistente especializado em vendas da academia PRO NA VENDA.'
        : 'Aguarda configuração da chave GEMINI_API_KEY no servidor.',
    },
    speechToText: {
      configured: Boolean(backendStatus?.services.speechToText),
      label: configured
        ? 'Reconhecimento de voz ativo'
        : 'Reconhecimento de voz não configurado',
      detail: browserMicrophoneSupported
        ? configured
          ? 'Microfone pronto para ditar perguntas ou conversar em português.'
          : 'Microfone suportado; aguarda ativação no servidor.'
        : 'O navegador atual não disponibiliza captura de áudio pelo microfone.',
    },
    textToSpeech: {
      configured: Boolean(backendStatus?.services.textToSpeech),
      label: configured
        ? 'Voz de resposta ativa'
        : 'Síntese de voz não configurada',
      detail: configured
        ? 'As respostas da IA podem ser ouvidas com voz natural em português.'
        : 'A conversão de texto em voz aguarda configuração no servidor.',
    },
    liveVoice: {
      configured: Boolean(backendStatus?.services.liveVoice),
      label: configured
        ? 'Conversa por voz em tempo real ativa'
        : 'Conversa em tempo real não configurada',
      detail: configured
        ? 'Canal de áudio bidirecional pronto para diálogo contínuo por voz.'
        : 'A ligação em tempo real aguarda configuração no servidor.',
    },
    browserMicrophoneSupported,
    browserAudioSupported,
  };
}

export function messagesToHistoryTurns(
  messages: ChatMessage[]
): ProAiHistoryTurn[] {
  return messages
    .filter((msg) => msg.role === 'user' || msg.role === 'assistant')
    .slice(-20)
    .map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      text: msg.content,
    }));
}

export class ProAiApiError extends Error {
  status: number;
  code?: string;
  retryAfterSeconds?: number;

  constructor(
    message: string,
    status: number,
    code?: string,
    retryAfterSeconds?: number
  ) {
    super(message);
    this.name = 'ProAiApiError';
    this.status = status;
    this.code = code;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

export async function sendPromptToProAi(
  message: string,
  history: ProAiHistoryTurn[]
): Promise<string> {
  const response = await fetch('/api/pro-ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    reply?: string;
    error?: string;
    code?: string;
    retryAfterSeconds?: number;
  };

  if (!response.ok || !data.reply) {
    throw new ProAiApiError(
      data.error || 'Não foi possível obter resposta do assistente PRO AI.',
      response.status,
      data.code,
      data.retryAfterSeconds
    );
  }

  return data.reply;
}

export async function synthesizeProAiSpeech(
  text: string,
  forceRetry = false
): Promise<{ audioBase64: string; mimeType: string }> {
  const response = await fetch('/api/pro-ai/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, forceRetry }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    audioBase64?: string;
    mimeType?: string;
    error?: string;
    code?: string;
    retryAfterSeconds?: number;
  };

  if (!response.ok || !data.audioBase64) {
    throw new ProAiApiError(
      data.error || 'Não foi possível sintetizar a resposta em voz.',
      response.status,
      data.code,
      data.retryAfterSeconds
    );
  }

  return {
    audioBase64: data.audioBase64,
    mimeType: data.mimeType || 'audio/wav',
  };
}

export async function transcribeProAiAudio(
  audioBase64: string,
  mimeType: string
): Promise<string> {
  const response = await fetch('/api/pro-ai/transcribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ audioBase64, mimeType }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    transcript?: string;
    error?: string;
    code?: string;
    retryAfterSeconds?: number;
  };

  if (!response.ok) {
    throw new ProAiApiError(
      data.error || 'Não foi possível transcrever o áudio gravado.',
      response.status,
      data.code,
      data.retryAfterSeconds
    );
  }

  return (data.transcript ?? '').trim();
}
