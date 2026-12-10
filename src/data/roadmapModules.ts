import { PlatformModuleSpec } from '../types/app';

export const PLATFORM_MODULES: PlatformModuleSpec[] = [
  {
    id: 'academia',
    order: '01',
    title: 'Academia de formação',
    category: 'Formação',
    description:
      'Estrutura modular com 40 aulas completas em texto e áudio, exercícios práticos, tarefas diárias e testes com registo de progresso.',
    stageStatus: 'Interface preparada',
    targetScreen: 'academy',
    plannedCapabilities: [
      'Trilhas do iniciante ao nível profissional',
      '40 módulos distribuídos por 4 pilares',
      'Registo de progresso e histórico por aluno',
    ],
  },
  {
    id: 'pilares',
    order: '02',
    title: 'Quatro pilares de vendas',
    category: 'Formação',
    description:
      'Metodologia central do PRO NA VENDA: Começar a Vender, Conquistar a Primeira Venda, Multiplicar as Vendas e Conversão Profissional.',
    stageStatus: 'Interface preparada',
    targetScreen: 'academy',
    plannedCapabilities: [
      '10 aulas pedagógicas por pilar',
      'Exemplos reais e correção de erros comuns',
      'Indicadores de domínio por módulo e pilar',
    ],
  },
  {
    id: 'treinamentos',
    order: '03',
    title: 'Treinamentos diários',
    category: 'Prática & IA',
    description:
      'Micro-sessões diárias de 10 minutos focadas em consistência comercial, argumentação e ritmo de execução.',
    stageStatus: 'Arquitetura prevista',
    plannedCapabilities: [
      'Desafios curtos diários',
      'Sequência de consistência semanal',
      'Revisão de objeções frequentes',
    ],
  },
  {
    id: 'exercicios',
    order: '04',
    title: 'Exercícios práticos',
    category: 'Prática & IA',
    description:
      'Cenários reais de atendimento, simulação de objeções e aplicação imediata dos conceitos aprendidos.',
    stageStatus: 'Arquitetura prevista',
    plannedCapabilities: [
      'Cenários por setor de atuação',
      'Respostas comentadas e critérios claros',
      'Histórico de simulações realizadas',
    ],
  },
  {
    id: 'pro-ai',
    order: '05',
    title: 'PRO AI',
    category: 'Prática & IA',
    description:
      'Área conversacional especializada em vendas com suporte preparado para texto, microfone e reprodução por voz.',
    stageStatus: 'Interface preparada',
    targetScreen: 'pro-ai',
    plannedCapabilities: [
      'Conversação escrita e por voz',
      'Histórico organizado de sessões',
      'Integração preparada para IA, STT e TTS',
    ],
  },
  {
    id: 'comunidade',
    order: '06',
    title: 'Comunidade',
    category: 'Gestão & Ecossistema',
    description:
      'Espaço de troca entre profissionais de vendas para partilha de casos reais, perguntas e boas práticas comerciais.',
    stageStatus: 'Arquitetura prevista',
    plannedCapabilities: [
      'Debates por área comercial',
      'Partilha de estratégias validadas',
      'Moderação e diretrizes de qualidade',
    ],
  },
  {
    id: 'certificados',
    order: '07',
    title: 'Certificados',
    category: 'Gestão & Ecossistema',
    description:
      'Emissão e verificação de certificados oficiais após a conclusão dos módulos e avaliações práticas.',
    stageStatus: 'Arquitetura prevista',
    plannedCapabilities: [
      'Validação por código único',
      'Descarga em formato PDF',
      'Histórico de conquistas concluídas',
    ],
  },
  {
    id: 'admin',
    order: '08',
    title: 'Painel administrativo',
    category: 'Gestão & Ecossistema',
    description:
      'Gestão centralizada de conteúdos formativos, alunos, turmas, permissões e acompanhamento operacional.',
    stageStatus: 'Arquitetura prevista',
    plannedCapabilities: [
      'Gestão de cursos e módulos',
      'Administração de utilizadores',
      'Relatórios de conclusão e atividade',
    ],
  },
  {
    id: 'pagamentos',
    order: '09',
    title: 'Sistema de pagamentos',
    category: 'Gestão & Ecossistema',
    description:
      'Subscrições, planos individuais ou empresariais e gestão transparente de faturação.',
    stageStatus: 'Arquitetura prevista',
    plannedCapabilities: [
      'Planos mensais e anuais',
      'Controlo de estado de subscrição',
      'Histórico de recibos e faturas',
    ],
  },
];
