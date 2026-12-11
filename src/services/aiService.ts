import { ChatMessage, ServiceStatusReport } from '../types/app';

export interface ProAiBackendStatus {
  configured: boolean;
  hasBackend: boolean;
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

const STATIC_GEMINI_PROMPT_SYSTEM = `És o PRO AI, o mentor especialista em vendas da academia profissional PRO NA VENDA.
Responde sempre em português claro, profissional, prático e motivador.
O teu lema central é: "Não basta divulgar. É preciso saber vender."
Ajuda o aluno com prospeção, diagnóstico consultivo, apresentação de valor, contorno de objeções e fecho de vendas, dando exemplos práticos imediatos.`;

function getStaticGeminiKey(): string {
  try {
    const raw = (import.meta.env?.VITE_GEMINI_API_KEY as string | undefined) ?? '';
    const trimmed = raw.trim();
    if (!trimmed || trimmed === 'MY_GEMINI_API_KEY') {
      return '';
    }
    return trimmed;
  } catch {
    return '';
  }
}

function isJsonResponse(response: Response): boolean {
  const ct = response.headers.get('content-type') ?? '';
  return ct.toLowerCase().includes('application/json');
}

export const API_KEY_MISSING_MESSAGE =
  'Chave da API não configurada. Configure a variável GEMINI_API_KEY no servidor (Cloud Run) ou VITE_GEMINI_API_KEY no build estático (GitHub Pages) para ativar a IA.';

export async function fetchProAiBackendStatus(): Promise<ProAiBackendStatus> {
  const staticKey = getStaticGeminiKey();

  try {
    const response = await fetch('/api/pro-ai/status');
    if (response.ok && isJsonResponse(response)) {
      const data = (await response.json()) as Partial<ProAiBackendStatus>;
      return {
        configured: Boolean(data.configured),
        hasBackend: true,
        services: {
          aiEngine: Boolean(data.services?.aiEngine),
          speechToText: Boolean(data.services?.speechToText),
          textToSpeech: Boolean(data.services?.textToSpeech),
          liveVoice: Boolean(data.services?.liveVoice),
        },
      };
    }
  } catch {
    // No backend available (e.g. GitHub Pages static hosting or offline)
  }

  return {
    configured: Boolean(staticKey),
    hasBackend: false,
    services: {
      aiEngine: Boolean(staticKey),
      speechToText: Boolean(staticKey),
      textToSpeech: false,
      liveVoice: false,
    },
  };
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
  const hasBackend = Boolean(backendStatus?.hasBackend);
  const checked = backendStatus !== null;

  return {
    aiEngine: {
      configured: Boolean(backendStatus?.services.aiEngine),
      label: configured
        ? 'Motor de IA ativo'
        : checked
          ? 'Chave da API não configurada'
          : 'A verificar ligação à IA...',
      detail: configured
        ? 'Conectado ao assistente especializado em vendas da academia PRO NA VENDA.'
        : checked
          ? API_KEY_MISSING_MESSAGE
          : 'A verificar a disponibilidade do servidor e da chave da API.',
    },
    speechToText: {
      configured: Boolean(backendStatus?.services.speechToText),
      label: configured
        ? 'Reconhecimento de voz ativo'
        : 'Chave da API não configurada',
      detail: browserMicrophoneSupported
        ? configured
          ? 'Microfone pronto para ditar perguntas em português.'
          : 'Microfone suportado; aguarda configuração da chave da API do Gemini.'
        : 'O navegador atual não disponibiliza captura de áudio pelo microfone. O modo texto continua ativo.',
    },
    textToSpeech: {
      configured: Boolean(backendStatus?.services.textToSpeech),
      label: backendStatus?.services.textToSpeech
        ? 'Voz neural ativa'
        : 'Voz local do navegador disponível',
      detail: backendStatus?.services.textToSpeech
        ? 'As respostas da IA podem ser ouvidas com voz neural em português.'
        : 'Sem voz neural na cloud; o aplicativo utiliza a voz do navegador quando disponível.',
    },
    liveVoice: {
      configured: Boolean(backendStatus?.services.liveVoice),
      label: backendStatus?.services.liveVoice
        ? 'Conversa por voz em tempo real ativa'
        : hasBackend
          ? 'Chave da API não configurada'
          : 'Modo texto ativo neste alojamento',
      detail: backendStatus?.services.liveVoice
        ? 'Canal de áudio bidirecional pronto para diálogo contínuo por voz.'
        : hasBackend
          ? 'A conversa em tempo real aguarda configuração da chave GEMINI_API_KEY no servidor.'
          : 'A conversa por voz em tempo real requer servidor WebSocket (Cloud Run). Neste alojamento estático o chat por texto funciona normalmente.',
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

async function callStaticGeminiGenerateContent(
  model: string,
  body: Record<string, unknown>
): Promise<string> {
  const key = getStaticGeminiKey();
  if (!key) {
    throw new ProAiApiError(
      API_KEY_MISSING_MESSAGE,
      503,
      'API_KEY_NOT_CONFIGURED'
    );
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': key,
      },
      body: JSON.stringify(body),
    }
  );

  const payload = (await response.json().catch(() => ({}))) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
    error?: { message?: string; status?: string };
  };

  if (!response.ok) {
    if (response.status === 429) {
      throw new ProAiApiError(
        'O limite temporário de pedidos gratuitos da API Gemini foi atingido.',
        429,
        'QUOTA_EXCEEDED'
      );
    }
    if (response.status === 400 || response.status === 403) {
      throw new ProAiApiError(
        'Chave da API inválida ou sem permissão para este modelo.',
        403,
        'API_KEY_INVALID'
      );
    }
    throw new ProAiApiError(
      payload.error?.message ||
        'Não foi possível obter resposta do serviço Gemini.',
      response.status
    );
  }

  const text = (
    payload.candidates?.[0]?.content?.parts
      ?.map((p) => p.text ?? '')
      .join('') ?? ''
  ).trim();

  if (!text) {
    throw new ProAiApiError(
      'O modelo não devolveu texto de resposta.',
      502
    );
  }

  return text;
}

export async function sendPromptToProAi(
  message: string,
  history: ProAiHistoryTurn[]
): Promise<string> {
  let backendReachable = false;

  try {
    const response = await fetch('/api/pro-ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history }),
    });

    if (isJsonResponse(response)) {
      backendReachable = true;
      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
        code?: string;
        retryAfterSeconds?: number;
      };

      if (!response.ok || !data.reply) {
        const msg =
          data.code === 'API_KEY_NOT_CONFIGURED' || response.status === 503
            ? data.error || API_KEY_MISSING_MESSAGE
            : data.error ||
              'Não foi possível obter resposta do assistente PRO AI.';
        throw new ProAiApiError(
          msg,
          response.status,
          data.code,
          data.retryAfterSeconds
        );
      }

      return data.reply;
    }
  } catch (err) {
    if (err instanceof ProAiApiError || backendReachable) {
      throw err;
    }
  }

  // Fallback for static hosting (GitHub Pages) where /api/* does not exist
  return callStaticGeminiGenerateContent('gemini-4-hydrogen', {
    systemInstruction: { parts: [{ text: STATIC_GEMINI_PROMPT_SYSTEM }] },
    contents: [
      ...history.slice(-20).map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }],
      })),
      { role: 'user', parts: [{ text: message.slice(0, 4000) }] },
    ],
  });
}

export async function synthesizeProAiSpeech(
  text: string,
  forceRetry = false
): Promise<{ audioBase64: string; mimeType: string }> {
  try {
    const response = await fetch('/api/pro-ai/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, forceRetry }),
    });

    if (isJsonResponse(response)) {
      const data = (await response.json().catch(() => ({}))) as {
        audioBase64?: string;
        mimeType?: string;
        error?: string;
        code?: string;
        retryAfterSeconds?: number;
      };

      if (!response.ok || !data.audioBase64) {
        throw new ProAiApiError(
          data.code === 'API_KEY_NOT_CONFIGURED' || response.status === 503
            ? data.error || API_KEY_MISSING_MESSAGE
            : data.error || 'Não foi possível sintetizar a resposta em voz.',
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
  } catch (err) {
    if (err instanceof ProAiApiError) {
      throw err;
    }
  }

  throw new ProAiApiError(
    'Síntese neural na cloud indisponível neste alojamento.',
    503,
    'TTS_UNAVAILABLE'
  );
}

export async function transcribeProAiAudio(
  audioBase64: string,
  mimeType: string
): Promise<string> {
  let backendReachable = false;

  try {
    const response = await fetch('/api/pro-ai/transcribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ audioBase64, mimeType }),
    });

    if (isJsonResponse(response)) {
      backendReachable = true;
      const data = (await response.json().catch(() => ({}))) as {
        transcript?: string;
        error?: string;
        code?: string;
        retryAfterSeconds?: number;
      };

      if (!response.ok) {
        throw new ProAiApiError(
          data.code === 'API_KEY_NOT_CONFIGURED' || response.status === 503
            ? data.error || API_KEY_MISSING_MESSAGE
            : data.error || 'Não foi possível transcrever o áudio gravado.',
          response.status,
          data.code,
          data.retryAfterSeconds
        );
      }

      return (data.transcript ?? '').trim();
    }
  } catch (err) {
    if (err instanceof ProAiApiError || backendReachable) {
      throw err;
    }
  }

  return callStaticGeminiGenerateContent('gemini-3.5-transcribe', {
    contents: [
      {
        parts: [
          {
            inlineData: {
              mimeType: mimeType.split(';')[0].trim() || 'audio/webm',
              data: audioBase64,
            },
          },
          {
            text: 'Transcreva fielmente este áudio em português. Devolva apenas a transcrição exata, sem comentários adicionais.',
          },
        ],
      },
    ],
  });
}
