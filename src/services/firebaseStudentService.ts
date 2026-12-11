import { signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  doc,
  getDoc,
  runTransaction,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  createEmptyAcademyProgress,
  LearningHistoryEntry,
  PillarId,
  QuizAttemptRecord,
  StudentAcademyProgress,
} from '../data/academy/types';
import { findCountryByIso } from '../data/countries';
import {
  auth,
  db,
  firebaseInitError,
  googleProvider,
  handleFirestoreError,
  isFirebaseReady,
  OperationType,
} from '../firebase';
import {
  AuthSession,
  ServiceOperationResult,
  StudentProfile,
} from '../types/app';

const VALID_PILLARS: ReadonlySet<string> = new Set<string>([
  'pilar-1',
  'pilar-2',
  'pilar-3',
  'pilar-4',
]);

interface FirestoreStudentPrivateDoc {
  uid: string;
  fullName: string;
  email: string;
  countryIso: string;
  countryName: string;
  dialCode: string;
  phoneNumber: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

interface FirestoreAcademyProgressDoc {
  uid: string;
  completedLessonIds: string[];
  exerciseResponses: Record<string, string>;
  quizAttempts: Record<string, QuizAttemptRecord>;
  totalScore: number;
  lastOpenedPillarId: string;
  lastOpenedLessonId: string;
  history: LearningHistoryEntry[];
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

function timestampToIso(value: unknown): string {
  if (value && typeof value === 'object' && 'toDate' in value) {
    const candidate = value as { toDate?: () => Date };
    if (typeof candidate.toDate === 'function') {
      return candidate.toDate().toISOString();
    }
  }
  return new Date().toISOString();
}

function buildSafeFullName(user: User): string {
  const display = (user.displayName ?? '').trim();
  if (display.length >= 2) {
    return display.slice(0, 120);
  }
  const emailLocal = (user.email ?? '').split('@')[0]?.trim() ?? '';
  if (emailLocal.length >= 2) {
    return emailLocal.slice(0, 120);
  }
  return 'Aluno PRO';
}

function mapDocToStudentProfile(data: FirestoreStudentPrivateDoc): StudentProfile {
  const createdIso = timestampToIso(data.createdAt);
  return {
    id: data.uid,
    fullName: data.fullName,
    countryIso: data.countryIso,
    countryName: data.countryName,
    dialCode: data.dialCode,
    phoneNumber: data.phoneNumber,
    email: data.email,
    acceptedTermsAt: createdIso,
    createdAt: createdIso,
  };
}

function requireFirestore() {
  if (!db) {
    throw new Error(
      firebaseInitError ||
        'Serviço Cloud Firestore indisponível neste navegador.'
    );
  }
  return db;
}

export async function ensureFirebaseStudentProfile(
  user: User
): Promise<StudentProfile> {
  const firestore = requireFirestore();
  const path = `users/${user.uid}/private/info`;
  const profileRef = doc(firestore, 'users', user.uid, 'private', 'info');

  let snapshot;
  try {
    snapshot = await getDoc(profileRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  if (snapshot.exists()) {
    return mapDocToStudentProfile(snapshot.data() as FirestoreStudentPrivateDoc);
  }

  const email = (user.email ?? '').trim().slice(0, 160);
  const fullName = buildSafeFullName(user);
  const defaultCountry = findCountryByIso('PT');

  const createPayload = {
    uid: user.uid,
    fullName,
    email,
    countryIso: defaultCountry.iso,
    countryName: defaultCountry.name,
    dialCode: defaultCountry.dialCode,
    phoneNumber: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(profileRef, createPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  const nowIso = new Date().toISOString();
  return {
    id: user.uid,
    fullName,
    countryIso: defaultCountry.iso,
    countryName: defaultCountry.name,
    dialCode: defaultCountry.dialCode,
    phoneNumber: '',
    email,
    acceptedTermsAt: nowIso,
    createdAt: nowIso,
  };
}

export async function updateFirebaseStudentProfile(
  uid: string,
  updates: {
    fullName: string;
    countryIso: string;
    dialCode: string;
    phoneNumber: string;
  }
): Promise<StudentProfile> {
  const firestore = requireFirestore();
  const path = `users/${uid}/private/info`;
  const profileRef = doc(firestore, 'users', uid, 'private', 'info');
  const country = findCountryByIso(updates.countryIso);

  const safeFullName = updates.fullName.trim().slice(0, 120);
  const safeDialCode = (updates.dialCode.trim() || country.dialCode).slice(0, 8);
  const safePhone = updates.phoneNumber.trim().slice(0, 32);

  try {
    await updateDoc(profileRef, {
      fullName: safeFullName,
      countryIso: country.iso,
      countryName: country.name,
      dialCode: safeDialCode,
      phoneNumber: safePhone,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }

  try {
    const refreshed = await getDoc(profileRef);
    if (refreshed.exists()) {
      return mapDocToStudentProfile(
        refreshed.data() as FirestoreStudentPrivateDoc
      );
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  throw new Error('Não foi possível recarregar o perfil atualizado.');
}

function serializeAcademyProgressPayload(progress: StudentAcademyProgress) {
  const completedLessonIds = Array.from(
    new Set(
      (progress.completedLessonIds ?? [])
        .filter((id): id is string => typeof id === 'string' && id.trim().length > 0)
        .map((id) => id.trim().slice(0, 40))
    )
  ).slice(0, 40);

  const exerciseResponses: Record<string, string> = {};
  for (const [lessonId, text] of Object.entries(
    progress.exerciseResponses ?? {}
  ).slice(0, 40)) {
    if (typeof lessonId === 'string' && typeof text === 'string') {
      exerciseResponses[lessonId.slice(0, 40)] = text.slice(0, 4000);
    }
  }

  const quizAttempts: Record<string, QuizAttemptRecord> = {};
  for (const [lessonId, attempt] of Object.entries(
    progress.quizAttempts ?? {}
  ).slice(0, 40)) {
    if (lessonId && attempt && typeof attempt === 'object') {
      quizAttempts[lessonId.slice(0, 40)] = {
        selectedAnswers: Array.isArray(attempt.selectedAnswers)
          ? attempt.selectedAnswers.slice(0, 10).map((n) => Math.trunc(Number(n) || 0))
          : [],
        correctCount: Math.max(0, Math.trunc(Number(attempt.correctCount) || 0)),
        totalQuestions: Math.max(0, Math.trunc(Number(attempt.totalQuestions) || 0)),
        pointsEarned: Math.max(0, Math.trunc(Number(attempt.pointsEarned) || 0)),
        submittedAt:
          typeof attempt.submittedAt === 'string'
            ? attempt.submittedAt
            : new Date().toISOString(),
      };
    }
  }

  const totalScore = Math.max(
    0,
    Math.min(2000, Math.trunc(Number(progress.totalScore) || 0))
  );

  const rawPillar = progress.lastOpenedRef?.pillarId ?? '';
  const lastOpenedPillarId = VALID_PILLARS.has(rawPillar) ? rawPillar : '';
  const lastOpenedLessonId = lastOpenedPillarId
    ? (progress.lastOpenedRef?.lessonId ?? '').slice(0, 40)
    : '';

  const history = (Array.isArray(progress.history) ? progress.history : [])
    .filter((entry) => entry && typeof entry === 'object')
    .slice(0, 50)
    .map((entry) => ({
      id: String(entry.id ?? '').slice(0, 80),
      pillarId: (VALID_PILLARS.has(entry.pillarId)
        ? entry.pillarId
        : 'pilar-1') as PillarId,
      lessonId: String(entry.lessonId ?? '').slice(0, 40),
      lessonTitle: String(entry.lessonTitle ?? '').slice(0, 140),
      action: entry.action,
      detail: String(entry.detail ?? '').slice(0, 200),
      timestamp:
        typeof entry.timestamp === 'string'
          ? entry.timestamp
          : new Date().toISOString(),
    }));

  return {
    completedLessonIds,
    exerciseResponses,
    quizAttempts,
    totalScore,
    lastOpenedPillarId,
    lastOpenedLessonId,
    history,
  };
}

export async function fetchFirebaseAcademyProgress(
  uid: string
): Promise<StudentAcademyProgress> {
  const firestore = requireFirestore();
  const path = `academyProgress/${uid}`;
  const progressRef = doc(firestore, 'academyProgress', uid);

  let snapshot;
  try {
    snapshot = await getDoc(progressRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  if (!snapshot.exists()) {
    return createEmptyAcademyProgress();
  }

  const data = snapshot.data() as Partial<FirestoreAcademyProgressDoc>;
  const hasLastRef =
    typeof data.lastOpenedPillarId === 'string' &&
    VALID_PILLARS.has(data.lastOpenedPillarId) &&
    typeof data.lastOpenedLessonId === 'string' &&
    data.lastOpenedLessonId.length > 0;

  return {
    completedLessonIds: Array.isArray(data.completedLessonIds)
      ? data.completedLessonIds
      : [],
    exerciseResponses:
      data.exerciseResponses && typeof data.exerciseResponses === 'object'
        ? data.exerciseResponses
        : {},
    quizAttempts:
      data.quizAttempts && typeof data.quizAttempts === 'object'
        ? data.quizAttempts
        : {},
    totalScore: typeof data.totalScore === 'number' ? data.totalScore : 0,
    lastOpenedRef: hasLastRef
      ? {
          pillarId: data.lastOpenedPillarId as PillarId,
          lessonId: data.lastOpenedLessonId as string,
        }
      : null,
    history: Array.isArray(data.history) ? data.history : [],
    updatedAt: data.updatedAt ? timestampToIso(data.updatedAt) : null,
  };
}

export async function saveFirebaseAcademyProgress(
  uid: string,
  progress: StudentAcademyProgress
): Promise<StudentAcademyProgress> {
  const firestore = requireFirestore();
  const path = `academyProgress/${uid}`;
  const progressRef = doc(firestore, 'academyProgress', uid);
  const payload = serializeAcademyProgressPayload(progress);

  try {
    await runTransaction(firestore, async (tx) => {
      const existing = await tx.get(progressRef);
      if (!existing.exists()) {
        tx.set(progressRef, {
          uid,
          ...payload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.update(progressRef, {
          ...payload,
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }

  return {
    ...progress,
    ...payload,
    lastOpenedRef:
      payload.lastOpenedPillarId && payload.lastOpenedLessonId
        ? {
            pillarId: payload.lastOpenedPillarId as PillarId,
            lessonId: payload.lastOpenedLessonId,
          }
        : null,
    updatedAt: new Date().toISOString(),
  };
}

function mapFirebaseAuthError(error: unknown): {
  title: string;
  message: string;
} {
  const code =
    error && typeof error === 'object' && 'code' in error
      ? String((error as { code?: string }).code ?? '')
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return {
        title: 'Início de sessão cancelado',
        message:
          'A janela de autenticação Google foi fechada antes de concluir o acesso.',
      };
    case 'auth/popup-blocked':
      return {
        title: 'Janela bloqueada pelo navegador',
        message:
          'Permita janelas pop-up para este site nas definições do navegador e tente novamente.',
      };
    case 'auth/unauthorized-domain':
      return {
        title: 'Domínio ainda não autorizado no Firebase',
        message:
          'Adicione este domínio em Firebase Console > Authentication > Settings > Authorized domains.',
      };
    case 'auth/operation-not-allowed':
      return {
        title: 'Fornecedor Google desativado',
        message:
          'Ative o fornecedor Google em Firebase Console > Authentication > Sign-in method.',
      };
    case 'auth/network-request-failed':
      return {
        title: 'Falha de ligação',
        message:
          'Não foi possível contactar os serviços de autenticação Google. Verifique a sua ligação à internet.',
      };
    default:
      return {
        title: 'Não foi possível entrar com Google',
        message:
          error instanceof Error
            ? error.message
            : 'Tente novamente dentro de instantes.',
      };
  }
}

export async function signInWithGoogleAccount(): Promise<ServiceOperationResult> {
  if (!isFirebaseReady || !auth || !googleProvider) {
    return {
      status: 'service_not_configured',
      title: 'Autenticação Google indisponível',
      message:
        firebaseInitError ||
        'O serviço de autenticação Google não pôde ser iniciado neste navegador.',
    };
  }

  try {
    const credential = await signInWithPopup(auth, googleProvider);
    const user = credential.user;

    if (!user.emailVerified || !user.email) {
      await signOut(auth);
      return {
        status: 'error',
        title: 'E-mail Google não verificado',
        message:
          'Por motivos de segurança, apenas contas Google com endereço de e-mail verificado podem aceder ao PRO NA VENDA.',
      };
    }

    const student = await ensureFirebaseStudentProfile(user);
    const session: AuthSession = {
      token: 'firebase',
      provider: 'firebase_google',
      student,
    };

    return {
      status: 'success',
      title: 'Sessão iniciada com Google',
      message: `Bem-vindo(a), ${student.fullName}.`,
      session,
    };
  } catch (error) {
    // Re-throw structured FirestoreErrorInfo errors so ErrorBoundary/callers see exact security diagnostics
    if (error instanceof Error && error.message.startsWith('{"error":')) {
      throw error;
    }
    const friendly = mapFirebaseAuthError(error);
    return {
      status: 'error',
      title: friendly.title,
      message: friendly.message,
    };
  }
}

export async function signOutFirebaseAccount(): Promise<void> {
  if (!auth) return;
  await signOut(auth);
}
