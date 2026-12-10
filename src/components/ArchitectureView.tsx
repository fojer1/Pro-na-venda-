import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { useState } from 'react';
import { PLATFORM_MODULES } from '../data/roadmapModules';
import { AppScreen, PlatformModuleSpec } from '../types/app';

interface ArchitectureViewProps {
  onNavigate: (screen: AppScreen) => void;
}

type CategoryFilter =
  | 'Todos'
  | PlatformModuleSpec['category'];

const FILTER_OPTIONS: CategoryFilter[] = [
  'Todos',
  'Formação',
  'Prática & IA',
  'Gestão & Ecossistema',
];

export function ArchitectureView({ onNavigate }: ArchitectureViewProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('Todos');

  const visibleModules =
    selectedCategory === 'Todos'
      ? PLATFORM_MODULES
      : PLATFORM_MODULES.filter((mod) => mod.category === selectedCategory);

  return (
    <section className="min-h-[calc(100vh-4rem)] bg-white text-slate-900">
      {/* Dark Navy Header Band */}
      <div className="border-b border-white/10 bg-[#071327] px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-medium tracking-wide text-[#F3D56B]">
            Arquitetura Modular · PRO NA VENDA
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Estrutura preparada para crescimento contínuo
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            A base do aplicativo foi organizada por módulos independentes para
            permitir a integração progressiva de toda a academia, comunidade,
            certificação, painel administrativo e pagamentos.
          </p>
        </div>
      </div>

      {/* Filter Bar & Modules Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div
            role="group"
            aria-label="Filtrar módulos por categoria"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#0B1D3A] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#071327]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-slate-500 font-mono tabular-nums">
            {visibleModules.length} de {PLATFORM_MODULES.length} módulos
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleModules.map((mod) => {
            const isPrepared = mod.stageStatus === 'Interface preparada';
            return (
              <article
                key={mod.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                  isPrepared
                    ? 'border-[#D4AF37] bg-[#071327] text-white'
                    : 'border-slate-200 bg-white text-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        isPrepared ? 'text-[#F3D56B]' : 'text-[#8A680C]'
                      }`}
                    >
                      {mod.order}. {mod.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        isPrepared ? 'text-[#F3D56B]' : 'text-slate-500'
                      }`}
                    >
                      {isPrepared ? (
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Layers
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{mod.stageStatus}</span>
                    </span>
                  </div>

                  <h2
                    className={`mt-3 font-display text-xl font-bold ${
                      isPrepared ? 'text-white' : 'text-[#071327]'
                    }`}
                  >
                    {mod.title}
                  </h2>

                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isPrepared ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {mod.description}
                  </p>

                  <ul
                    className={`mt-5 space-y-1.5 border-t pt-4 text-xs ${
                      isPrepared
                        ? 'border-white/10 text-slate-200'
                        : 'border-slate-100 text-slate-600'
                    }`}
                  >
                    {mod.plannedCapabilities.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>

                {mod.targetScreen && (
                  <button
                    type="button"
                    onClick={() => onNavigate(mod.targetScreen!)}
                    className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#071327] transition-colors hover:bg-[#E5C14D]"
                  >
                    <span>Abrir área {mod.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
