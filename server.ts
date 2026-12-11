import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import crypto from 'node:crypto';
import { existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  GoogleGenAI,
  type LiveServerMessage,
  Modality,
  ThinkingLevel,
} from '@google/genai';
import { WebSocket, WebSocketServer } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const rawGeminiKey = (
  process.env.GEMINI_API_KEY ||
  process.env.GOOGLE_API_KEY ||
  process.env.API_KEY ||
  ''
).trim();
const GEMINI_API_KEY =
  rawGeminiKey && rawGeminiKey !== 'MY_GEMINI_API_KEY' ? rawGeminiKey : '';
const hasGeminiKey = GEMINI_API_KEY.length > 0;

const ai = hasGeminiKey
  ? new GoogleGenAI({
      apiKey: GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

const ttsAi = hasGeminiKey
  ? new GoogleGenAI({
      apiKey: GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

const liveAi = hasGeminiKey
  ? new GoogleGenAI({
      apiKey: GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

const PRO_AI_TEXT_SYSTEM_INSTRUCTION = `És o PRO AI, o mentor especialista em vendas da academia profissional PRO NA VENDA.
Responde sempre em português claro, profissional, prático e motivador (adequado a profissionais de língua portuguesa).
O teu lema central é: "Não basta divulgar. É preciso saber vender."
Ajuda o aluno com técnicas reais de prospeção estratégica, diagnóstico consultivo, apresentação de valor, contorno de objeções (como preço, prazo, confiança ou concorrência), negociação e fecho de vendas.
Sê objetivo, estruturado e aplicável ao dia a dia comercial. Evita jargão técnico desnecessário e dá exemplos concretos de frases ou perguntas que o aluno pode usar imediatamente com clientes.`;

const PRO_AI_VOICE_SYSTEM_INSTRUCTION = `És o PRO AI, o mentor de vendas por voz da academia PRO NA VENDA.
Conversa em português de forma natural, calorosa, confiante e objetiva, como um treinador executivo de vendas em diálogo direto com o aluno.
Mantém as respostas faladas claras e relativamente concisas (idealmente entre 2 e 5 frases por turno, salvo se o aluno pedir uma explicação mais longa ou uma simulação detalhada de atendimento), incentivando o diálogo ativo, fazendo perguntas práticas e ajudando o aluno a treinar abordagens, objeções e fecho de vendas.`;

interface HistoryTurn {
  role: 'user' | 'model';
  text: string;
}

function sanitizeHistory(raw: unknown): HistoryTurn[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is HistoryTurn =>
        Boolean(item) &&
        typeof item === 'object' &&
        (item.role === 'user' || item.role === 'model') &&
        typeof item.text === 'string' &&
        item.text.trim().length > 0
    )
    .slice(-20)
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, 4000),
    }));
}

function extractBaseAudioMimeType(rawMime: string): string {
  const base = rawMime.split(';')[0].trim().toLowerCase();
  const allowed = new Set([
    'audio/webm',
    'audio/mp4',
    'audio/mpeg',
    'audio/mp3',
    'audio/wav',
    'audio/ogg',
  ]);
  return allowed.has(base) ? base : 'audio/webm';
}

interface ClassifiedGeminiError {
  httpStatus: number;
  code: string;
  message: string;
  retryAfterSeconds?: number;
  isQuotaError: boolean;
}

function parseRetryAfterSeconds(rawMessage: string): number | undefined {
  const secMatch = rawMessage.match(/"retryDelay"\s*:\s*"(\d+)s"/i);
  if (secMatch) {
    return Number(secMatch[1]);
  }
  const textMatch = rawMessage.match(/Please retry in\s+([0-9hms.]+)/i);
  if (textMatch) {
    const val = textMatch[1];
    const hours = Number(val.match(/(\d+)h/)?.[1] ?? 0);
    const mins = Number(val.match(/(\d+)m/)?.[1] ?? 0);
    const secs = Number(val.match(/(\d+(?:\.\d+)?)s/)?.[1] ?? 0);
    const total = Math.ceil(hours * 3600 + mins * 60 + secs);
    return total > 0 ? total : undefined;
  }
  return undefined;
}

function classifyGeminiError(
  error: unknown,
  context: 'chat' | 'tts' | 'transcribe' | 'live'
): ClassifiedGeminiError {
  const raw =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : 'Erro desconhecido';

  const statusProp =
    error &&
    typeof error === 'object' &&
    'status' in error &&
    typeof (error as { status?: unknown }).status === 'number'
      ? (error as { status: number }).status
      : undefined;

  const isQuota =
    statusProp === 429 ||
    raw.includes('RESOURCE_EXHAUSTED') ||
    raw.includes('"code":429');

  if (isQuota) {
    const retryAfterSeconds = parseRetryAfterSeconds(raw);
    const contextLabel =
      context === 'tts'
        ? 'O limite diário de geração de voz neural Gemini TTS do plano gratuito foi atingido (10 pedidos/dia).'
        : 'O limite temporário de pedidos gratuitos da API Gemini foi atingido.';
    return {
      httpStatus: 429,
      code: 'QUOTA_EXCEEDED',
      retryAfterSeconds,
      isQuotaError: true,
      message: `${contextLabel} Pode selecionar uma chave de API com faturação ativa em Settings > Secrets para aumentar a quota.`,
    };
  }

  if (
    statusProp === 403 ||
    raw.includes('PERMISSION_DENIED') ||
    raw.includes('API_KEY_INVALID')
  ) {
    return {
      httpStatus: 403,
      code: 'API_KEY_INVALID',
      isQuotaError: false,
      message:
        'A chave da API Gemini configurada foi recusada ou não tem permissão para este modelo. Verifique a chave em Settings > Secrets.',
    };
  }

  if (statusProp === 404 || raw.includes('NOT_FOUND')) {
    return {
      httpStatus: 404,
      code: 'MODEL_NOT_FOUND',
      isQuotaError: false,
      message: 'O modelo de IA solicitado não está disponível neste momento.',
    };
  }

  return {
    httpStatus: 502,
    code: 'UPSTREAM_ERROR',
    isQuotaError: false,
    message:
      'Ocorreu uma falha temporária ao comunicar com o serviço de IA. Tente novamente dentro de instantes.',
  };
}

const TTS_CACHE_DIR = path.resolve(__dirname, '.data', 'tts-cache');
const ttsMemoryCache = new Map<string, string>();
const ttsInFlight = new Map<string, Promise<string>>();
let ttsQuotaCooldownUntil = 0;

function getTtsCacheKey(voiceName: string, text: string): string {
  return crypto
    .createHash('sha256')
    .update(`gemini-3.8-flash-lite-tts|${voiceName}|${text}`)
    .digest('hex');
}

async function readCachedTts(cacheKey: string): Promise<string | null> {
  const memHit = ttsMemoryCache.get(cacheKey);
  if (memHit) return memHit;

  const filePath = path.resolve(TTS_CACHE_DIR, `${cacheKey}.b64`);
  if (!filePath.startsWith(TTS_CACHE_DIR + path.sep)) {
    return null;
  }

  try {
    const data = (await fs.readFile(filePath, 'utf8')).trim();
    if (data) {
      ttsMemoryCache.set(cacheKey, data);
      if (ttsMemoryCache.size > 40) {
        const oldestKey = ttsMemoryCache.keys().next().value;
        if (oldestKey) ttsMemoryCache.delete(oldestKey);
      }
      return data;
    }
    return null;
  } catch {
    return null;
  }
}

async function writeCachedTts(cacheKey: string, audioBase64: string): Promise<void> {
  ttsMemoryCache.set(cacheKey, audioBase64);
  if (ttsMemoryCache.size > 40) {
    const oldestKey = ttsMemoryCache.keys().next().value;
    if (oldestKey) ttsMemoryCache.delete(oldestKey);
  }
  const filePath = path.resolve(TTS_CACHE_DIR, `${cacheKey}.b64`);
  if (!filePath.startsWith(TTS_CACHE_DIR + path.sep)) {
    return;
  }
  try {
    await fs.mkdir(TTS_CACHE_DIR, { recursive: true });
    await fs.writeFile(filePath, audioBase64, { encoding: 'utf8', mode: 0o600 });
  } catch {
    // Cache persistence failure should not fail playback
  }
}

// --- Secure Student Account Store & Session Helpers ---

const AUTH_DATA_DIR = path.resolve(__dirname, '.data');
const STUDENTS_STORE_PATH = path.resolve(AUTH_DATA_DIR, 'students.json');
const ACADEMY_PROGRESS_STORE_PATH = path.resolve(
  AUTH_DATA_DIR,
  'academy-progress.json'
);
if (
  !STUDENTS_STORE_PATH.startsWith(AUTH_DATA_DIR + path.sep) ||
  !ACADEMY_PROGRESS_STORE_PATH.startsWith(AUTH_DATA_DIR + path.sep)
) {
  throw new Error('Invalid auth data path configuration.');
}

const AUTH_SESSION_SECRET =
  process.env.AUTH_SESSION_SECRET?.trim() ||
  crypto.randomBytes(32).toString('hex');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface StoredStudentRecord {
  id: string;
  fullName: string;
  countryIso: string;
  countryName: string;
  dialCode: string;
  phoneNumber: string;
  email: string;
  passwordSalt: string;
  passwordHash: string;
  acceptedTermsAt: string;
  createdAt: string;
}

interface PublicStudentProfile {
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

let authWriteQueue: Promise<void> = Promise.resolve();

function withAuthLock<T>(task: () => Promise<T>): Promise<T> {
  const run = authWriteQueue.then(task, task);
  authWriteQueue = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

async function readStudentRecords(): Promise<StoredStudentRecord[]> {
  try {
    const raw = await fs.readFile(STUDENTS_STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredStudentRecord[]) : [];
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

interface StoredAcademyProgress {
  completedLessonIds: string[];
  exerciseResponses: Record<string, string>;
  quizAttempts: Record<
    string,
    {
      selectedAnswers: number[];
      correctCount: number;
      totalQuestions: number;
      pointsEarned: number;
      submittedAt: string;
    }
  >;
  totalScore: number;
  lastOpenedRef: { pillarId: string; lessonId: string } | null;
  history: {
    id: string;
    pillarId: string;
    lessonId: string;
    lessonTitle: string;
    action: string;
    detail: string;
    timestamp: string;
  }[];
  updatedAt: string | null;
}

function defaultAcademyProgress(): StoredAcademyProgress {
  return {
    completedLessonIds: [],
    exerciseResponses: {},
    quizAttempts: {},
    totalScore: 0,
    lastOpenedRef: null,
    history: [],
    updatedAt: null,
  };
}

let academyWriteQueue: Promise<void> = Promise.resolve();

function withAcademyLock<T>(task: () => Promise<T>): Promise<T> {
  const run = academyWriteQueue.then(task, task);
  academyWriteQueue = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

async function readAllAcademyProgress(): Promise<
  Record<string, StoredAcademyProgress>
> {
  try {
    const raw = await fs.readFile(ACADEMY_PROGRESS_STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, StoredAcademyProgress>)
      : {};
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === 'ENOENT') {
      return {};
    }
    throw err;
  }
}

async function writeAllAcademyProgress(
  data: Record<string, StoredAcademyProgress>
): Promise<void> {
  await fs.mkdir(AUTH_DATA_DIR, { recursive: true });
  await fs.writeFile(
    ACADEMY_PROGRESS_STORE_PATH,
    JSON.stringify(data, null, 2),
    { encoding: 'utf8', mode: 0o600 }
  );
}

function sanitizeAcademyProgressPayload(raw: unknown): StoredAcademyProgress {
  const base = defaultAcademyProgress();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;

  if (Array.isArray(obj.completedLessonIds)) {
    base.completedLessonIds = Array.from(
      new Set(
        obj.completedLessonIds
          .filter((id): id is string => typeof id === 'string')
          .map((id) => id.trim().slice(0, 40))
          .filter(Boolean)
      )
    ).slice(0, 200);
  }

  if (obj.exerciseResponses && typeof obj.exerciseResponses === 'object') {
    const entries = Object.entries(
      obj.exerciseResponses as Record<string, unknown>
    ).slice(0, 200);
    for (const [k, v] of entries) {
      if (typeof k === 'string' && typeof v === 'string') {
        base.exerciseResponses[k.slice(0, 40)] = v.slice(0, 4000);
      }
    }
  }

  if (obj.quizAttempts && typeof obj.quizAttempts === 'object') {
    const entries = Object.entries(
      obj.quizAttempts as Record<string, unknown>
    ).slice(0, 200);
    for (const [k, v] of entries) {
      if (typeof k === 'string' && v && typeof v === 'object') {
        const rec = v as Record<string, unknown>;
        base.quizAttempts[k.slice(0, 40)] = {
          selectedAnswers: Array.isArray(rec.selectedAnswers)
            ? rec.selectedAnswers
                .filter((n): n is number => typeof n === 'number')
                .slice(0, 20)
            : [],
          correctCount:
            typeof rec.correctCount === 'number' ? Math.max(0, rec.correctCount) : 0,
          totalQuestions:
            typeof rec.totalQuestions === 'number'
              ? Math.max(0, rec.totalQuestions)
              : 0,
          pointsEarned:
            typeof rec.pointsEarned === 'number' ? Math.max(0, rec.pointsEarned) : 0,
          submittedAt:
            typeof rec.submittedAt === 'string'
              ? rec.submittedAt.slice(0, 64)
              : new Date().toISOString(),
        };
      }
    }
  }

  base.totalScore = Object.values(base.quizAttempts).reduce(
    (sum, item) => sum + item.pointsEarned,
    0
  );

  if (obj.lastOpenedRef && typeof obj.lastOpenedRef === 'object') {
    const ref = obj.lastOpenedRef as Record<string, unknown>;
    if (typeof ref.pillarId === 'string' && typeof ref.lessonId === 'string') {
      base.lastOpenedRef = {
        pillarId: ref.pillarId.slice(0, 24),
        lessonId: ref.lessonId.slice(0, 40),
      };
    }
  }

  if (Array.isArray(obj.history)) {
    base.history = obj.history
      .filter((item): item is Record<string, unknown> =>
        Boolean(item && typeof item === 'object')
      )
      .slice(0, 100)
      .map((item) => ({
        id:
          typeof item.id === 'string'
            ? item.id.slice(0, 64)
            : crypto.randomUUID(),
        pillarId:
          typeof item.pillarId === 'string'
            ? item.pillarId.slice(0, 24)
            : 'pilar-1',
        lessonId:
          typeof item.lessonId === 'string'
            ? item.lessonId.slice(0, 40)
            : 'p1-m1',
        lessonTitle:
          typeof item.lessonTitle === 'string'
            ? item.lessonTitle.slice(0, 140)
            : '',
        action:
          typeof item.action === 'string'
            ? item.action.slice(0, 40)
            : 'lesson_opened',
        detail:
          typeof item.detail === 'string' ? item.detail.slice(0, 200) : '',
        timestamp:
          typeof item.timestamp === 'string'
            ? item.timestamp.slice(0, 64)
            : new Date().toISOString(),
      }));
  }

  base.updatedAt = new Date().toISOString();
  return base;
}

async function writeStudentRecords(
  records: StoredStudentRecord[]
): Promise<void> {
  await fs.mkdir(AUTH_DATA_DIR, { recursive: true });
  await fs.writeFile(
    STUDENTS_STORE_PATH,
    JSON.stringify(records, null, 2),
    { encoding: 'utf8', mode: 0o600 }
  );
}

function toPublicProfile(record: StoredStudentRecord): PublicStudentProfile {
  return {
    id: record.id,
    fullName: record.fullName,
    countryIso: record.countryIso,
    countryName: record.countryName,
    dialCode: record.dialCode,
    phoneNumber: record.phoneNumber,
    email: record.email,
    acceptedTermsAt: record.acceptedTermsAt,
    createdAt: record.createdAt,
  };
}

function scryptAsync(password: string, salt: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) reject(err);
      else resolve(derivedKey);
    });
  });
}

async function hashPassword(
  password: string
): Promise<{ salt: string; hash: string }> {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = await scryptAsync(password, salt);
  return { salt, hash: derived.toString('hex') };
}

async function verifyPassword(
  password: string,
  salt: string,
  expectedHashHex: string
): Promise<boolean> {
  const derived = await scryptAsync(password, salt);
  const expected = Buffer.from(expectedHashHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function signSessionToken(student: PublicStudentProfile): string {
  const payload = {
    sub: student.id,
    email: student.email,
    exp: Date.now() + 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url'
  );
  const signature = crypto
    .createHmac('sha256', AUTH_SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${signature}`;
}

function verifySessionToken(
  token: string
): { sub: string; email: string } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, signature] = parts;
  const expectedSig = crypto
    .createHmac('sha256', AUTH_SESSION_SECRET)
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(signature, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as { sub?: string; email?: string; exp?: number };
    if (
      !parsed.sub ||
      !parsed.email ||
      typeof parsed.exp !== 'number' ||
      parsed.exp < Date.now()
    ) {
      return null;
    }
    return { sub: parsed.sub, email: parsed.email };
  } catch {
    return null;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Auth status endpoint
  app.get('/api/auth/status', (_req: Request, res: Response) => {
    res.json({
      provider: 'server_scrypt',
      firebaseConfigured: false,
      passwordResetEmailConfigured: false,
    });
  });

  // Student Registration endpoint
  app.post('/api/auth/register', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const fullName =
      typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const countryIso =
      typeof body.countryIso === 'string'
        ? body.countryIso.trim().toUpperCase()
        : '';
    const countryName =
      typeof body.countryName === 'string' ? body.countryName.trim() : '';
    const dialCode =
      typeof body.dialCode === 'string' ? body.dialCode.trim() : '';
    const phoneNumber =
      typeof body.phoneNumber === 'string' ? body.phoneNumber.trim() : '';
    const email =
      typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const confirmPassword =
      typeof body.confirmPassword === 'string' ? body.confirmPassword : '';
    const acceptedTerms = body.acceptedTerms === true;

    const fieldErrors: Record<string, string> = {};

    if (!fullName || fullName.split(/\s+/).length < 2) {
      fieldErrors.fullName = 'Indique o seu nome completo (nome e apelido).';
    }
    if (!countryIso || !countryName) {
      fieldErrors.countryIso = 'Selecione o seu país de residência.';
    }
    if (!dialCode || !/^\+?\d{1,5}$/.test(dialCode.replace(/\s+/g, ''))) {
      fieldErrors.dialCode = 'Indique um código telefónico válido.';
    }
    const phoneDigits = phoneNumber.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      fieldErrors.phoneNumber = 'O número de telefone deve ter entre 7 e 15 dígitos.';
    }
    if (!email || !EMAIL_PATTERN.test(email)) {
      fieldErrors.email = 'Introduza um endereço de e-mail válido.';
    }
    if (
      password.length < 8 ||
      !/[A-Za-zÀ-ÿ]/.test(password) ||
      !/\d/.test(password)
    ) {
      fieldErrors.password =
        'A palavra-passe deve ter pelo menos 8 caracteres com letras e números.';
    }
    if (confirmPassword !== password) {
      fieldErrors.confirmPassword = 'As palavras-passe não coincidem.';
    }
    if (!acceptedTerms) {
      fieldErrors.acceptedTerms =
        'É necessário aceitar os termos de utilização e a política de privacidade.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Existem campos inválidos no formulário de registo.',
        fieldErrors,
      });
      return;
    }

    try {
      const created = await withAuthLock(async () => {
        const records = await readStudentRecords();
        const duplicate = records.some((item) => item.email === email);
        if (duplicate) {
          return { duplicate: true as const };
        }

        const { salt, hash } = await hashPassword(password);
        const nowIso = new Date().toISOString();
        const newRecord: StoredStudentRecord = {
          id: crypto.randomUUID(),
          fullName: fullName.slice(0, 120),
          countryIso: countryIso.slice(0, 4),
          countryName: countryName.slice(0, 80),
          dialCode: dialCode.slice(0, 8),
          phoneNumber: phoneNumber.slice(0, 32),
          email: email.slice(0, 160),
          passwordSalt: salt,
          passwordHash: hash,
          acceptedTermsAt: nowIso,
          createdAt: nowIso,
        };

        records.push(newRecord);
        await writeStudentRecords(records);
        return { duplicate: false as const, student: toPublicProfile(newRecord) };
      });

      if (created.duplicate) {
        res.status(409).json({
          error: 'Já existe uma conta registada com este endereço de e-mail.',
          fieldErrors: {
            email: 'Este endereço de e-mail já está registado.',
          },
        });
        return;
      }

      const token = signSessionToken(created.student);
      res.status(201).json({ token, student: created.student });
    } catch (err) {
      console.error('Erro em /api/auth/register:', err);
      res.status(500).json({
        error: 'Não foi possível concluir o registo neste momento.',
      });
    }
  });

  // Student Login endpoint
  app.post('/api/auth/login', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const email =
      typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!email || !EMAIL_PATTERN.test(email) || !password) {
      res.status(400).json({
        error: 'Introduza um endereço de e-mail válido e a palavra-passe.',
      });
      return;
    }

    try {
      const records = await readStudentRecords();
      const matched = records.find((item) => item.email === email);
      if (!matched) {
        res.status(401).json({
          error: 'E-mail ou palavra-passe incorretos.',
        });
        return;
      }

      const valid = await verifyPassword(
        password,
        matched.passwordSalt,
        matched.passwordHash
      );
      if (!valid) {
        res.status(401).json({
          error: 'E-mail ou palavra-passe incorretos.',
        });
        return;
      }

      const student = toPublicProfile(matched);
      const token = signSessionToken(student);
      res.json({ token, student });
    } catch (err) {
      console.error('Erro em /api/auth/login:', err);
      res.status(500).json({
        error: 'Não foi possível verificar as credenciais neste momento.',
      });
    }
  });

  // Protected Student Session endpoint
  app.get('/api/auth/me', async (req: Request, res: Response) => {
    const authHeader = req.headers.authorization ?? '';
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : '';
    if (!token) {
      res.status(401).json({ error: 'Sessão não autenticada.' });
      return;
    }

    const verified = verifySessionToken(token);
    if (!verified) {
      res.status(401).json({ error: 'Sessão inválida ou expirada.' });
      return;
    }

    try {
      const records = await readStudentRecords();
      const matched = records.find((item) => item.id === verified.sub);
      if (!matched) {
        res.status(401).json({ error: 'Conta não encontrada.' });
        return;
      }
      res.json({ student: toPublicProfile(matched) });
    } catch (err) {
      console.error('Erro em /api/auth/me:', err);
      res.status(500).json({ error: 'Erro ao carregar o perfil do aluno.' });
    }
  });

  // Password Recovery endpoint (honest status when email/Firebase Auth is unconfigured)
  app.post('/api/auth/forgot-password', (req: Request, res: Response) => {
    const email =
      typeof req.body?.email === 'string'
        ? req.body.email.trim().toLowerCase()
        : '';

    if (!email || !EMAIL_PATTERN.test(email)) {
      res.status(400).json({
        error: 'Introduza um endereço de e-mail válido.',
      });
      return;
    }

    res.status(503).json({
      configured: false,
      error:
        'O envio automático de e-mails de recuperação ainda não está configurado. Para ativar a recuperação de palavra-passe por e-mail, é necessário configurar o Firebase Authentication (com o provedor E-mail/Palavra-passe ativo) ou ligar um servidor de envio de e-mails (SMTP). Nenhum e-mail simulado foi enviado.',
    });
  });

  // Protected Student Academy Progress endpoints
  app.get('/api/academy/progress', async (req: Request, res: Response) => {
    const authHeader = req.headers.authorization ?? '';
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : '';
    const verified = token ? verifySessionToken(token) : null;
    if (!verified) {
      res.status(401).json({ error: 'Sessão não autenticada.' });
      return;
    }

    try {
      const allProgress = await readAllAcademyProgress();
      const progress = allProgress[verified.sub] ?? defaultAcademyProgress();
      res.json({ progress });
    } catch (err) {
      console.error('Erro em GET /api/academy/progress:', err);
      res
        .status(500)
        .json({ error: 'Não foi possível carregar o progresso da academia.' });
    }
  });

  app.put('/api/academy/progress', async (req: Request, res: Response) => {
    const authHeader = req.headers.authorization ?? '';
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : '';
    const verified = token ? verifySessionToken(token) : null;
    if (!verified) {
      res.status(401).json({ error: 'Sessão não autenticada.' });
      return;
    }

    try {
      const sanitized = sanitizeAcademyProgressPayload(req.body?.progress);
      const saved = await withAcademyLock(async () => {
        const allProgress = await readAllAcademyProgress();
        allProgress[verified.sub] = sanitized;
        await writeAllAcademyProgress(allProgress);
        return sanitized;
      });
      res.json({ progress: saved });
    } catch (err) {
      console.error('Erro em PUT /api/academy/progress:', err);
      res
        .status(500)
        .json({ error: 'Não foi possível guardar o progresso da academia.' });
    }
  });

  // Status endpoint for PRO AI capabilities
  app.get('/api/pro-ai/status', (_req: Request, res: Response) => {
    res.json({
      configured: hasGeminiKey,
      services: {
        aiEngine: hasGeminiKey,
        speechToText: hasGeminiKey,
        textToSpeech: hasGeminiKey,
        liveVoice: hasGeminiKey,
      },
    });
  });

  // Text Chat endpoint using gemini-4-hydrogen
  app.post('/api/pro-ai/chat', async (req: Request, res: Response) => {
    if (!ai) {
      res.status(503).json({
        code: 'API_KEY_NOT_CONFIGURED',
        error:
          'Chave da API não configurada. Defina GEMINI_API_KEY nas variáveis de ambiente do servidor.',
      });
      return;
    }

    const message =
      typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!message) {
      res.status(400).json({ error: 'A mensagem não pode estar vazia.' });
      return;
    }

    const history = sanitizeHistory(req.body?.history);
    const contents = [
      ...history.map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }],
      })),
      {
        role: 'user' as const,
        parts: [{ text: message.slice(0, 4000) }],
      },
    ];

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: PRO_AI_TEXT_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const reply = (response.text ?? '').trim();
      if (!reply) {
        res.status(502).json({
          error: 'O modelo não devolveu texto de resposta.',
        });
        return;
      }

      res.json({ reply });
    } catch (error) {
      const classified = classifyGeminiError(error, 'chat');
      if (classified.isQuotaError) {
        console.warn('[PRO AI chat] Quota atingida (429 RESOURCE_EXHAUSTED).');
      } else {
        console.error('Erro em /api/pro-ai/chat:', error);
      }
      res.status(classified.httpStatus).json({
        code: classified.code,
        retryAfterSeconds: classified.retryAfterSeconds,
        error: classified.message,
      });
    }
  });

  // Text-to-Speech endpoint using gemini-3.8-flash-lite-tts (returns WAV audio)
  app.post('/api/pro-ai/tts', async (req: Request, res: Response) => {
    if (!ttsAi) {
      res.status(503).json({
        code: 'API_KEY_NOT_CONFIGURED',
        error:
          'Chave da API não configurada. Defina GEMINI_API_KEY nas variáveis de ambiente do servidor.',
      });
      return;
    }

    const rawText =
      typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ error: 'Indique o texto para converter em voz.' });
      return;
    }

    const text = rawText.slice(0, 3000);
    const voiceName = 'Kore';
    const cacheKey = getTtsCacheKey(voiceName, text);
    const forceRetry = req.body?.forceRetry === true;

    try {
      const cachedAudio = await readCachedTts(cacheKey);
      if (cachedAudio) {
        res.json({
          audioBase64: cachedAudio,
          mimeType: 'audio/wav',
          cached: true,
        });
        return;
      }

      if (!forceRetry && Date.now() < ttsQuotaCooldownUntil) {
        const remainingSeconds = Math.ceil(
          (ttsQuotaCooldownUntil - Date.now()) / 1000
        );
        res.status(429).json({
          code: 'QUOTA_EXCEEDED',
          retryAfterSeconds: remainingSeconds,
          error:
            'O limite diário de geração de voz neural Gemini TTS do plano gratuito foi atingido (10 pedidos/dia). Pode selecionar uma chave de API com faturação ativa em Settings > Secrets para aumentar a quota.',
        });
        return;
      }

      let pending = ttsInFlight.get(cacheKey);
      if (!pending) {
        pending = (async () => {
          const response = await ttsAi.models.generateContent({
            model: 'gemini-3.8-flash-lite-tts',
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text,
                    speechMetadata: {
                      style:
                        'Clear, warm, confident Portuguese executive sales mentor speaking naturally',
                    },
                  },
                ],
              },
            ],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName,
                  },
                },
              },
            },
          });

          const generated =
            response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
          if (!generated) {
            throw new Error('EMPTY_TTS_AUDIO');
          }
          await writeCachedTts(cacheKey, generated);
          ttsQuotaCooldownUntil = 0;
          return generated;
        })();

        ttsInFlight.set(cacheKey, pending);
      }

      let audioBase64: string;
      try {
        audioBase64 = await pending;
      } finally {
        ttsInFlight.delete(cacheKey);
      }

      res.json({
        audioBase64,
        mimeType: 'audio/wav',
      });
    } catch (error) {
      if (error instanceof Error && error.message === 'EMPTY_TTS_AUDIO') {
        res.status(502).json({
          code: 'EMPTY_TTS_AUDIO',
          error: 'Não foi possível gerar o áudio da resposta.',
        });
        return;
      }

      const classified = classifyGeminiError(error, 'tts');
      if (classified.isQuotaError) {
        const cooldownSeconds = Math.min(
          classified.retryAfterSeconds ?? 900,
          3600
        );
        ttsQuotaCooldownUntil = Date.now() + cooldownSeconds * 1000;
        console.warn(
          '[PRO AI TTS] Quota diária atingida (429 RESOURCE_EXHAUSTED).'
        );
      } else {
        console.error('Erro em /api/pro-ai/tts:', error);
      }

      res.status(classified.httpStatus).json({
        code: classified.code,
        retryAfterSeconds: classified.retryAfterSeconds,
        error: classified.message,
      });
    }
  });

  // Audio Transcription endpoint using gemini-3.5-transcribe
  app.post('/api/pro-ai/transcribe', async (req: Request, res: Response) => {
    if (!ai) {
      res.status(503).json({
        code: 'API_KEY_NOT_CONFIGURED',
        error:
          'Chave da API não configurada. Defina GEMINI_API_KEY nas variáveis de ambiente do servidor.',
      });
      return;
    }

    const audioBase64 =
      typeof req.body?.audioBase64 === 'string'
        ? req.body.audioBase64.trim()
        : '';
    const mimeType =
      typeof req.body?.mimeType === 'string'
        ? extractBaseAudioMimeType(req.body.mimeType)
        : 'audio/webm';

    if (!audioBase64) {
      res.status(400).json({ error: 'Áudio em falta para transcrição.' });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-transcribe',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: audioBase64,
              },
            },
            {
              text: 'Transcreva fielmente este áudio em português. Devolva apenas a transcrição exata, sem comentários adicionais.',
            },
          ],
        },
      });

      const transcript = (response.text ?? '').trim();
      res.json({ transcript });
    } catch (error) {
      const classified = classifyGeminiError(error, 'transcribe');
      if (classified.isQuotaError) {
        console.warn('[PRO AI transcribe] Quota atingida (429 RESOURCE_EXHAUSTED).');
      } else {
        console.error('Erro em /api/pro-ai/transcribe:', error);
      }
      res.status(classified.httpStatus).json({
        code: classified.code,
        retryAfterSeconds: classified.retryAfterSeconds,
        error: classified.message,
      });
    }
  });

  const server = http.createServer(app);

  // WebSocket bridge for Real-Time Voice Conversation (gemini-4-live)
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (request, socket, head) => {
    const requestUrl = request.url ?? '';
    if (requestUrl.startsWith('/api/pro-ai/live')) {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    }
  });

  wss.on('connection', async (clientWs: WebSocket) => {
    if (!liveAi) {
      clientWs.send(
        JSON.stringify({
          type: 'error',
          message:
            'Chave da API não configurada. Defina GEMINI_API_KEY no servidor para ativar a conversa por voz.',
        })
      );
      clientWs.close();
      return;
    }

    let liveSession: Awaited<ReturnType<typeof liveAi.live.connect>> | null =
      null;
    let isClosing = false;

    const safeSend = (payload: Record<string, unknown>) => {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    try {
      liveSession = await liveAi.live.connect({
        model: 'gemini-4-live',
        config: {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: 'Kore',
              },
            },
          },
          systemInstruction: PRO_AI_VOICE_SYSTEM_INSTRUCTION,
        },
        callbacks: {
          onopen: () => {
            safeSend({ type: 'ready' });
          },
          onmessage: (message: LiveServerMessage) => {
            const content = message.serverContent;
            if (!content) return;

            if (content.inputTranscription?.text) {
              safeSend({
                type: 'input_transcript',
                text: content.inputTranscription.text,
              });
            }

            if (content.outputTranscription?.text) {
              safeSend({
                type: 'output_transcript',
                text: content.outputTranscription.text,
              });
            }

            for (const part of content.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                safeSend({
                  type: 'audio',
                  data: part.inlineData.data,
                });
              }
            }

            if (content.interrupted) {
              safeSend({ type: 'interrupted' });
            }

            if (content.turnComplete) {
              safeSend({ type: 'turn_complete' });
            }
          },
          onerror: (err) => {
            console.error('Erro na sessão Gemini Live:', err);
            safeSend({
              type: 'error',
              message:
                'Ocorreu um erro na ligação de voz em tempo real com a IA.',
            });
          },
          onclose: () => {
            if (!isClosing) {
              safeSend({ type: 'closed' });
              if (clientWs.readyState === WebSocket.OPEN) {
                clientWs.close();
              }
            }
          },
        },
      });
    } catch (error) {
      const classified = classifyGeminiError(error, 'live');
      if (classified.isQuotaError) {
        console.warn('[PRO AI live] Quota atingida (429 RESOURCE_EXHAUSTED).');
      } else {
        console.error('Falha ao iniciar Gemini Live:', error);
      }
      safeSend({
        type: 'error',
        message: classified.message,
      });
      clientWs.close();
      return;
    }

    clientWs.on('message', (rawData) => {
      if (!liveSession) return;
      try {
        const parsed = JSON.parse(rawData.toString()) as {
          type?: string;
          data?: string;
          text?: string;
        };

        if (parsed.type === 'audio' && typeof parsed.data === 'string') {
          liveSession.sendRealtimeInput({
            audio: {
              data: parsed.data,
              mimeType: 'audio/pcm;rate=16000',
            },
          });
        } else if (parsed.type === 'text' && typeof parsed.text === 'string') {
          const trimmed = parsed.text.trim();
          if (trimmed) {
            liveSession.sendRealtimeInput({ text: trimmed });
          }
        }
      } catch (err) {
        console.error('Mensagem WebSocket inválida:', err);
      }
    });

    clientWs.on('close', () => {
      isClosing = true;
      try {
        liveSession?.close();
      } catch {
        // Ignore close errors
      }
      liveSession = null;
    });
  });

  const distDir = path.resolve(__dirname, 'dist');
  const distIndexPath = path.join(distDir, 'index.html');
  let hasDistBuild = existsSync(distIndexPath);
  const isDevMode =
    process.env.NODE_ENV === 'development' &&
    process.env.npm_lifecycle_event !== 'start' &&
    !(process.env.K_SERVICE ?? '').startsWith('ais-pre-');

  let autoBuildErrorMessage: string | null = null;

  if (isDevMode) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    if (!hasDistBuild) {
      try {
        console.log('dist/index.html ausente. A gerar build de produção automaticamente...');
        const { build } = await import('vite');
        await build();
        hasDistBuild = existsSync(distIndexPath);
      } catch (err) {
        autoBuildErrorMessage =
          err instanceof Error ? err.message : 'Erro desconhecido ao compilar o frontend.';
        console.error('Falha no build automático de produção:', err);
      }
    }

    if (hasDistBuild) {
      app.use(express.static(distDir));
    }

    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'Rota de API não encontrada.' });
        return;
      }
      if (!hasDistBuild) {
        res.status(503).type('html').send(`<!doctype html>
<html lang="pt">
  <head><meta charset="utf-8"><title>PRO NA VENDA — Erro de preparação</title></head>
  <body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#071327;color:#fff;font-family:system-ui,sans-serif;padding:24px;">
    <div style="max-width:520px;width:100%;background:#0B1D3A;border:1px solid rgba(212,175,55,0.45);border-radius:16px;padding:28px;">
      <p style="margin:0 0 8px;font-size:12px;font-weight:700;color:#F3D56B;">PRO NA VENDA</p>
      <h1 style="margin:0 0 12px;font-size:20px;">Não foi possível carregar a aplicação publicada</h1>
      <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#cbd5e1;">O pacote de produção (pasta dist) não foi encontrado e não pôde ser gerado automaticamente.</p>
      ${autoBuildErrorMessage ? `<p style="margin:0;font-size:12px;color:#fca5a5;">Detalhe: ${autoBuildErrorMessage}</p>` : ''}
    </div>
  </body>
</html>`);
        return;
      }
      res.sendFile(distIndexPath);
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`PRO NA VENDA server listening on http://0.0.0.0:${PORT}`);
  });

  const shutdown = (signal: string) => {
    console.log(`Recebido ${signal}; a encerrar servidor PRO NA VENDA...`);
    wss.close();
    server.close(() => {
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 5000).unref();
  };

  process.once('SIGTERM', () => shutdown('SIGTERM'));
  process.once('SIGINT', () => shutdown('SIGINT'));
}

startServer().catch((err) => {
  console.error('Erro fatal ao iniciar o servidor:', err);
  process.exit(1);
});
