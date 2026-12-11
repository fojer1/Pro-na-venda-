import { ArrowRight, BookOpen, MessageSquare, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import heroProNaVendaImg from '../assets/images/hero_pro_na_venda_1796675020070.jpg';
import pillarsSalesMasteryImg from '../assets/images/pillars_sales_mastery_1796675020738.jpg';
import { AppScreen } from '../types/app';

interface WelcomeViewProps {
  onStartNow: () => void;
  onNavigate: (screen: AppScreen) => void;
}

const SALES_PILLARS_PREVIEW = [
  {
    number: '01',
    title: 'Prospeção Estratégica',
    description:
      'Identifique clientes com perfil real de compra e aborde o mercado com clareza desde o primeiro contacto.',
  },
  {
    number: '02',
    title: 'Diagnóstico Consultivo',
    description:
      'Faça as perguntas certas para descobrir necessidades concretas antes de apresentar qualquer solução.',
  },
  {
    number: '03',
    title: 'Apresentação de Valor',
    description:
      'Comunique benefícios mensuráveis em vez de listas de características técnicas genéricas.',
  },
  {
    number: '04',
    title: 'Negociação e Fecho',
    description:
      'Lide com objeções de preço ou prazo com segurança e conduza decisões comerciais sustentáveis.',
  },
];

export function WelcomeView({ onStartNow, onNavigate }: WelcomeViewProps) {
  const [heroImageError, setHeroImageError] = useState(false);
  const [pillarsImageError, setPillarsImageError] = useState(false);

  return (
    <div className="w-full">
      {/* Hero Section: Deep Midnight Navy + Sovereign Gold */}
      <section className="relative overflow-hidden bg-[#071327] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.12),transparent_55%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Core Welcome Message */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <p className="text-xs font-medium tracking-wide text-[#F3D56B]">
                Formação Profissional em Vendas · Língua Portuguesa
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                BEM-VINDO AO PRO NA VENDA!
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Aprenda a vender, desenvolva as suas competências e transforme o
                seu conhecimento em resultados.
              </p>

              {/* Featured Motto Quote */}
              <blockquote className="mt-7 rounded-xl border border-[#D4AF37]/30 bg-[#0B1D3A]/90 px-5 py-4">
                <p className="font-display text-lg font-medium tracking-tight text-[#F3D56B] sm:text-xl">
                  "Não basta divulgar. É preciso saber vender."
                </p>
              </blockquote>

              {/* Primary CTA + Secondary Navigation */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <button
                  type="button"
                  onClick={onStartNow}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#D4AF37] px-7 py-3.5 text-sm font-bold tracking-wide text-[#071327] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#E5C14D] active:scale-[0.99]"
                >
                  <span>COMEÇAR AGORA</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('pro-ai')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4AF37]/60 hover:bg-white/10"
                >
                  <MessageSquare
                    className="h-4 w-4 text-[#F3D56B] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Explorar área PRO AI</span>
                </button>
              </div>
            </motion.div>

            {/* Right Column: Editorial Visual Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-white/15 bg-[#0B1D3A] shadow-2xl shadow-black/40 sm:min-h-[380px]">
                {!heroImageError ? (
                  <img
                    src={heroProNaVendaImg}
                    alt="Sala executiva de formação comercial PRO NA VENDA em azul-escuro e dourado"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#0B1D3A] via-[#071327] to-[#122B52] p-8 text-center">
                    <BookOpen
                      className="h-10 w-10 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <p className="mt-4 font-display text-lg font-semibold text-white">
                      Academia Executiva PRO NA VENDA
                    </p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071327]/90 via-[#071327]/20 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-xs font-medium text-[#F3D56B]">
                    Método · Prática Diária · Assistência PRO AI
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Plataforma desenhada para transformar técnica comercial em
                    receita previsível.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Crisp White Editorial Section: Metodologia & Arquitetura Preparada */}
      <section className="bg-white text-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1D3A]">
                {!pillarsImageError ? (
                  <img
                    src={pillarsSalesMasteryImg}
                    alt="Compasso dourado e caderno executivo em azul-escuro simbolizando precisão em vendas"
                    referrerPolicy="no-referrer"
                    onError={() => setPillarsImageError(true)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1D3A] to-[#071327] p-8 text-center">
                    <ShieldCheck
                      className="h-10 w-10 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-display text-base font-semibold text-white">
                      Quatro Pilares de Vendas
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#8A680C]">
                Metodologia Estruturada
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#071327] sm:text-3xl [text-wrap:balance]">
                Formação comercial pensada para aplicação real no dia a dia
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                Cada etapa do PRO NA VENDA prepara o aluno para dominar o
                processo comercial completo, desde o contacto inicial até à
                consolidação de resultados.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-slate-200 pt-8 sm:grid-cols-2">
                {SALES_PILLARS_PREVIEW.map((pillar) => (
                  <div key={pillar.number} className="space-y-1.5">
                    <p className="font-mono text-xs font-semibold tabular-nums text-[#8A680C]">
                      {pillar.number}.
                    </p>
                    <h3 className="font-display text-base font-semibold text-[#071327]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Navy Closing Band */}
      <section className="border-t border-white/10 bg-[#0B1D3A] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance]">
              Pronto para dar o primeiro passo no PRO NA VENDA?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              Aceda à sua conta, prepare o seu registo ou conheça a interface
              conversacional da área PRO AI.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onStartNow}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#071327] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E5C14D]"
            >
              <span>COMEÇAR AGORA</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('architecture')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/20 px-5 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/10"
            >
              Ver estrutura da plataforma
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
