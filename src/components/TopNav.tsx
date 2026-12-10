import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AppScreen, StudentProfile } from '../types/app';
import { BrandMark } from './BrandMark';

interface TopNavProps {
  currentScreen: AppScreen;
  student: StudentProfile | null;
  onNavigate: (screen: AppScreen) => void;
  onSignOut: () => void;
}

export function TopNav({
  currentScreen,
  student,
  onNavigate,
  onSignOut,
}: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; screen: AppScreen }[] = student
    ? [
        { label: 'Painel', screen: 'dashboard' },
        { label: 'Academia', screen: 'academy' },
        { label: 'PRO AI', screen: 'pro-ai' },
        { label: 'Estrutura', screen: 'architecture' },
        { label: 'Início', screen: 'welcome' },
      ]
    : [
        { label: 'Início', screen: 'welcome' },
        { label: 'Academia', screen: 'academy' },
        { label: 'Acesso', screen: 'auth-choice' },
        { label: 'PRO AI', screen: 'pro-ai' },
        { label: 'Estrutura', screen: 'architecture' },
      ];

  const handleSelect = (screen: AppScreen) => {
    setMobileMenuOpen(false);
    onNavigate(screen);
  };

  const handlePrimaryAction = () => {
    setMobileMenuOpen(false);
    if (student) {
      if (currentScreen === 'dashboard') {
        onSignOut();
      } else {
        onNavigate('dashboard');
      }
      return;
    }

    onNavigate(currentScreen === 'auth-choice' ? 'register' : 'auth-choice');
  };

  const primaryActionLabel = student
    ? currentScreen === 'dashboard'
      ? 'Terminar sessão'
      : 'Meu Painel'
    : currentScreen === 'auth-choice'
      ? 'Criar conta'
      : 'Começar agora';

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#071327]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect(student ? 'dashboard' : 'welcome')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <BrandMark className="h-7 w-7 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            PRO NA VENDA
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive =
              currentScreen === item.screen ||
              (item.screen === 'auth-choice' &&
                (currentScreen === 'login' ||
                  currentScreen === 'register' ||
                  currentScreen === 'forgot-password'));

            return (
              <button
                key={item.screen}
                type="button"
                onClick={() => handleSelect(item.screen)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#F3D56B]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#D4AF37]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#D4AF37] px-4 py-2 min-h-[40px] text-xs font-semibold tracking-wide text-[#071327] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5C14D] active:scale-[0.99]"
          >
            {primaryActionLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegação móvel"
          className="border-t border-white/10 bg-[#0B1D3A] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive =
                currentScreen === item.screen ||
                (item.screen === 'auth-choice' &&
                  (currentScreen === 'login' ||
                    currentScreen === 'register' ||
                    currentScreen === 'forgot-password'));

              return (
                <button
                  key={item.screen}
                  type="button"
                  onClick={() => handleSelect(item.screen)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/10 text-[#F3D56B]'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-semibold text-[#D4AF37]">
                      Atual
                    </span>
                  )}
                </button>
              );
            })}
            <div className="pt-3 mt-2 border-t border-white/10">
              <button
                type="button"
                onClick={handlePrimaryAction}
                className="flex w-full min-h-[44px] items-center justify-center rounded-lg bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#071327] transition-colors hover:bg-[#E5C14D]"
              >
                {primaryActionLabel}
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
