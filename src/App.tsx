/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { onAuthStateChanged } from 'firebase/auth';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AuthChoiceView } from './components/AuthChoiceView';
import { ForgotPasswordView } from './components/ForgotPasswordView';
import { LoginView } from './components/LoginView';
import { RegisterView } from './components/RegisterView';
import { TopNav } from './components/TopNav';
import { WelcomeView } from './components/WelcomeView';

const AcademyView = lazy(() =>
  import('./components/AcademyView').then((mod) => ({
    default: mod.AcademyView,
  }))
);
const ArchitectureView = lazy(() =>
  import('./components/ArchitectureView').then((mod) => ({
    default: mod.ArchitectureView,
  }))
);
const ProAiView = lazy(() =>
  import('./components/ProAiView').then((mod) => ({
    default: mod.ProAiView,
  }))
);
const StudentDashboardView = lazy(() =>
  import('./components/StudentDashboardView').then((mod) => ({
    default: mod.StudentDashboardView,
  }))
);
import {
  createEmptyAcademyProgress,
  StudentAcademyProgress,
} from './data/academy/types';
import { auth } from './firebase';
import {
  fetchStudentAcademyProgress,
  saveStudentAcademyProgress,
} from './services/academyService';
import {
  ensureFirebaseStudentProfile,
  fetchFirebaseAcademyProgress,
  saveFirebaseAcademyProgress,
  signOutFirebaseAccount,
} from './services/firebaseStudentService';
import { AppScreen, AuthSession } from './types/app';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('welcome');
  const [authSession, setAuthSession] = useState<AuthSession | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [academyProgress, setAcademyProgress] =
    useState<StudentAcademyProgress>(() => createEmptyAcademyProgress());
  const [isLoadingAcademy, setIsLoadingAcademy] = useState(false);
  const [academySaveError, setAcademySaveError] = useState<string | null>(null);

  const progressRef = useRef<StudentAcademyProgress>(academyProgress);
  progressRef.current = academyProgress;

  const authSessionRef = useRef<AuthSession | null>(authSession);
  authSessionRef.current = authSession;

  const currentScreenRef = useRef<AppScreen>(currentScreen);
  currentScreenRef.current = currentScreen;

  useEffect(() => {
    if (!auth) {
      setAuthReady(true);
      return;
    }

    let active = true;
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!active) return;

      if (firebaseUser && firebaseUser.emailVerified && firebaseUser.email) {
        const existing = authSessionRef.current;
        if (
          existing?.provider === 'firebase_google' &&
          existing.student.id === firebaseUser.uid
        ) {
          setAuthReady(true);
          return;
        }

        try {
          const student = await ensureFirebaseStudentProfile(firebaseUser);
          if (!active) return;

          setAuthSession({
            token: 'firebase',
            provider: 'firebase_google',
            student,
          });

          const screen = currentScreenRef.current;
          if (
            screen === 'auth-choice' ||
            screen === 'login' ||
            screen === 'register' ||
            screen === 'forgot-password'
          ) {
            setCurrentScreen('dashboard');
          }
        } catch (err) {
          console.error('Erro ao sincronizar sessão Firebase:', err);
        } finally {
          if (active) {
            setAuthReady(true);
          }
        }
        return;
      }

      if (authSessionRef.current?.provider === 'firebase_google') {
        setAuthSession(null);
      }
      setAuthReady(true);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    const provider = authSession?.provider;
    const token = authSession?.token;
    const studentId = authSession?.student.id;

    if (!token || !studentId) {
      setAcademyProgress(createEmptyAcademyProgress());
      setAcademySaveError(null);
      setIsLoadingAcademy(false);
      return;
    }

    if (provider === 'firebase_google' && !authReady) {
      return;
    }

    let cancelled = false;
    setIsLoadingAcademy(true);
    setAcademySaveError(null);

    const loader =
      provider === 'firebase_google'
        ? fetchFirebaseAcademyProgress(studentId)
        : fetchStudentAcademyProgress(token);

    loader
      .then((loaded) => {
        if (!cancelled) {
          setAcademyProgress(loaded);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setAcademySaveError(
            err instanceof Error
              ? err.message
              : 'Não foi possível carregar o progresso da academia.'
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoadingAcademy(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [authReady, authSession?.provider, authSession?.token, authSession?.student.id]);

  const handleUpdateAcademyProgress = useCallback(
    (updater: (prev: StudentAcademyProgress) => StudentAcademyProgress) => {
      const next = {
        ...updater(progressRef.current),
        updatedAt: new Date().toISOString(),
      };
      progressRef.current = next;
      setAcademyProgress(next);

      const session = authSessionRef.current;
      if (!session?.token || !session.student.id) {
        return;
      }

      setAcademySaveError(null);
      const saver =
        session.provider === 'firebase_google'
          ? saveFirebaseAcademyProgress(session.student.id, next)
          : saveStudentAcademyProgress(session.token, next);

      saver
        .then((persisted) => {
          setAcademyProgress((current) =>
            current.updatedAt === next.updatedAt ? persisted : current
          );
        })
        .catch((err) => {
          setAcademySaveError(
            err instanceof Error
              ? err.message
              : 'Não foi possível sincronizar o progresso com a sua conta.'
          );
        });
    },
    []
  );

  const navigateTo = (screen: AppScreen) => {
    if (screen === 'dashboard' && !authSession) {
      setCurrentScreen('login');
      return;
    }
    setCurrentScreen(screen);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAuthSuccess = (session: AuthSession) => {
    setAuthSession(session);
    setCurrentScreen('dashboard');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSignOut = () => {
    const wasFirebase = authSession?.provider === 'firebase_google';
    setAuthSession(null);
    setAcademyProgress(createEmptyAcademyProgress());
    setAcademySaveError(null);
    setCurrentScreen('login');
    if (wasFirebase) {
      void signOutFirebaseAccount().catch((err) => {
        console.error('Erro ao terminar sessão Firebase:', err);
      });
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#071327] text-slate-900">
      <TopNav
        currentScreen={currentScreen}
        student={authSession?.student ?? null}
        onNavigate={navigateTo}
        onSignOut={handleSignOut}
      />

      <main className="flex-1">
        {currentScreen === 'welcome' && (
          <WelcomeView
            onStartNow={() =>
              navigateTo(authSession ? 'dashboard' : 'auth-choice')
            }
            onNavigate={navigateTo}
          />
        )}

        {currentScreen === 'auth-choice' && (
          <AuthChoiceView
            onNavigate={navigateTo}
            onAuthSuccess={handleAuthSuccess}
          />
        )}

        {currentScreen === 'login' && (
          <LoginView
            onNavigate={navigateTo}
            onAuthSuccess={handleAuthSuccess}
          />
        )}

        {currentScreen === 'register' && (
          <RegisterView
            onNavigate={navigateTo}
            onAuthSuccess={handleAuthSuccess}
          />
        )}

        {currentScreen === 'forgot-password' && (
          <ForgotPasswordView onNavigate={navigateTo} />
        )}

        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center bg-[#071327] text-sm font-medium text-slate-300">
              A carregar secção...
            </div>
          }
        >
          {currentScreen === 'dashboard' && authSession && (
            <StudentDashboardView
              student={authSession.student}
              isFirebaseGoogle={authSession.provider === 'firebase_google'}
              academyProgress={academyProgress}
              onNavigate={navigateTo}
              onProfileUpdated={(updatedStudent) =>
                setAuthSession((prev) =>
                  prev ? { ...prev, student: updatedStudent } : prev
                )
              }
              onSignOut={handleSignOut}
            />
          )}

          {currentScreen === 'academy' && (
            <AcademyView
              progress={academyProgress}
              isAuthenticated={Boolean(authSession)}
              isLoadingProgress={isLoadingAcademy}
              saveError={academySaveError}
              onUpdateProgress={handleUpdateAcademyProgress}
              onNavigate={navigateTo}
            />
          )}

          {currentScreen === 'pro-ai' && <ProAiView />}

          {currentScreen === 'architecture' && (
            <ArchitectureView onNavigate={navigateTo} />
          )}
        </Suspense>
      </main>

      {currentScreen !== 'pro-ai' && (
        <footer className="border-t border-white/10 bg-[#050D1D] text-slate-300">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <p className="font-medium text-slate-300">
              PRO NA VENDA · Formação Profissional em Vendas
            </p>
            <nav aria-label="Ligações de rodapé" className="flex flex-wrap gap-5">
              <button
                type="button"
                onClick={() => navigateTo('welcome')}
                className="transition-colors hover:text-[#F3D56B]"
              >
                Boas-vindas
              </button>
              <button
                type="button"
                onClick={() => navigateTo('academy')}
                className="transition-colors hover:text-[#F3D56B]"
              >
                Academia PRO NA VENDA
              </button>
              <button
                type="button"
                onClick={() =>
                  navigateTo(authSession ? 'dashboard' : 'auth-choice')
                }
                className="transition-colors hover:text-[#F3D56B]"
              >
                {authSession ? 'Painel do Aluno' : 'Entrar ou Criar Conta'}
              </button>
              <button
                type="button"
                onClick={() => navigateTo('pro-ai')}
                className="transition-colors hover:text-[#F3D56B]"
              >
                PRO AI
              </button>
              <button
                type="button"
                onClick={() => navigateTo('architecture')}
                className="transition-colors hover:text-[#F3D56B]"
              >
                Estrutura da Plataforma
              </button>
            </nav>
          </div>
        </footer>
      )}
    </div>
  );
}
