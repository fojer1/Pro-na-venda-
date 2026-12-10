import { AcademyLesson } from './types';

export const PILLAR_4_MODULES: AcademyLesson[] = [
  {
    id: 'p4-m1',
    moduleNumber: 1,
    title: 'Construção de ofertas convincentes',
    estimatedMinutes: 10,
    introduction:
      'No nível profissional, não depende apenas da sua presença constante em chamadas ou mensagens: a própria estrutura da sua oferta faz parte do trabalho de persuasão clara e honesta.',
    detailedExplanation: [
      'Uma oferta verdadeiramente convincente combina três pilares: clareza de transformação (o que muda na prática), redução de risco (garantias justas, suporte claro e regras transparentes) e adequação perfeita ao momento do comprador.',
      'Evite encher uma oferta de "bónus inúteis" apenas para inflacionar um preço fictício. Os compradores modernos reconhecem rapidamente esse artifício e perdem respeito.',
      'Prefira incluir recursos que removam obstáculos reais do cliente: um guião pronto, uma sessão inicial de orientação ou acompanhamento direto na primeira semana.'
    ],
    practicalExamples: [
      {
        title: 'Oferta com remoção real de atrito',
        detail:
          'Ao vender um curso prático, incluir uma lista de verificação em PDF e um canal claro de dúvidas ajuda o aluno a aplicar o conteúdo sem ficar bloqueado.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente compara o seu serviço com uma opção mais barata',
        dialogueOrAction:
          'Mostre claramente os entregáveis incluídos, o padrão de qualidade e o suporte garantido, explicando o custo de uma solução incompleta.'
      }
    ],
    commonErrors: [
      'Inflacionar valores falsos ("de 1.997€ por apenas 29€") que minam a credibilidade.',
      'Descrever o produto por dentro sem explicar o resultado prático para quem compra.'
    ],
    howToFixErrors: [
      'Construa cada parte da oferta respondendo: "Que obstáculo real do comprador isto resolve?"',
      'Comunique sempre condições verdadeiras e fáceis de verificar.'
    ],
    practicalExercise: {
      prompt:
        'Refine a sua oferta principal adicionando 1 recurso de suporte real e 1 garantia ou condição de transparência.',
      guidance:
        'Garanta que tudo o que promete consegue ser cumprido sem exceções.'
    },
    dailyTask:
      'Revise a apresentação da sua oferta para eliminar exageros ou promessas que não controla.',
    quiz: [
      {
        id: 'p4-m1-q1',
        question: 'O que torna uma oferta profissional mais forte sem recorrer a truques falsos?',
        options: [
          'Inventar preços riscados irreais para parecer desconto gigante.',
          'Clareza de entrega, recursos que removem obstáculos reais e garantias transparentes.',
          'Esconder informações até depois do pagamento.'
        ],
        correctIndex: 1,
        explanation:
          'Ofertas claras e úteis geram confiança sólida e menos arrependimento após a compra.'
      }
    ]
  },
  {
    id: 'p4-m2',
    moduleNumber: 2,
    title: 'Persuasão ética',
    estimatedMinutes: 9,
    introduction:
      'Persuadir não é manipular. Manipular é levar alguém a fazer algo contra o seu próprio interesse; persuasão ética é ajudar uma pessoa certa a vencer a hesitação para tomar uma decisão que realmente lhe faz bem.',
    detailedExplanation: [
      'A persuasão ética apoia-se em quatro princípios humanos reais: 1) Prova concreta (exemplos verdadeiros de utilização); 2) Autoridade demonstrada por conhecimento útil; 3) Coerência com os objetivos que o próprio cliente declarou; 4) Escassez real (apenas quando há de facto limite de agenda ou stock).',
      'Nunca invente "últimas 2 vagas" se tiver vagas ilimitadas. A mentira quebra a confiança de forma irreversível.',
      'Quando usa persuasão ética, dorme tranquilo sabendo que ajudou o cliente a decidir com lucidez.'
    ],
    practicalExamples: [
      {
        title: 'Uso honesto de limite de agenda',
        detail:
          '"Como acompanho cada aluno individualmente, só abro 8 vagas de mentoria por mês. Ainda tenho 2 horários disponíveis para este ciclo."'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Reconhecer manipulação disfarçada no mercado',
        dialogueOrAction:
          'Contadores falsos que reiniciam ao atualizar a página, testemunhos inventados e pressão emocional culpando o cliente são práticas antiéticas que deve rejeitar completamente.'
      }
    ],
    commonErrors: [
      'Confundir gatilhos mentais éticos com truques de urgência falsa.',
      'Usar medo ou culpa para forçar vendas rápidas.'
    ],
    howToFixErrors: [
      'Use apenas provas reais, argumentos lógicos e condições verdadeiras.',
      'Respeite sempre o tempo de decisão do cliente quando ele precisa de avaliar.'
    ],
    practicalExercise: {
      prompt:
        'Escreva 2 argumentos persuasivos éticos para o seu produto baseados em factos reais (ex.: prova de utilidade, clareza ou disponibilidade real).',
      guidance:
        'Verifique se cada afirmação é 100% verdadeira.'
    },
    dailyTask:
      'Audite uma página ou anúncio que viu hoje e identifique quais argumentos são éticos e quais parecem artificiais.',
    quiz: [
      {
        id: 'p4-m2-q1',
        question: 'Qual é a fronteira clara entre persuasão ética e manipulação?',
        options: [
          'Não existe diferença; ambas usam truques.',
          'A persuasão ética baseia-se na verdade e no interesse real do cliente; a manipulação usa mentiras, medo ou pressão falsa.',
          'Manipulação funciona melhor a longo prazo.'
        ],
        correctIndex: 1,
        explanation:
          'A ética sustenta carreiras e empresas duradouras, enquanto a manipulação destrói a reputação.'
      }
    ]
  },
  {
    id: 'p4-m3',
    moduleNumber: 3,
    title: 'Escrita de mensagens comerciais',
    estimatedMinutes: 10,
    introduction:
      'Saber escrever mensagens comerciais claras e envolventes (copywriting profissional) permite que o seu texto venda com clareza em mensagens, e-mails, apresentações e páginas.',
    detailedExplanation: [
      'A escrita comercial eficaz respeita o tempo de quem lê. Use frases diretas, voz ativa, palavras concretas e foco constante no leitor ("você / o seu resultado"), não em elogios vazios a si mesmo.',
      'Uma estrutura clássica e honesta é o modelo P.A.S. adaptado com respeito: 1) Problema real (mostrar que compreende a dor); 2) Aprofundamento prático (o impacto de deixar sem resolver); 3) Solução clara (como o seu produto ajuda e próximo passo).',
      'Evite blocos maciços de texto sem pausas: em telemóveis, parágrafos de 2 a 3 linhas são lidos até ao fim com muito mais facilidade.'
    ],
    practicalExamples: [
      {
        title: 'Transformar frase vaga em frase concreta',
        detail:
          'Vago: "Oferecemos a melhor solução do mercado." Concreto: "Organize as respostas aos seus clientes em menos de 15 minutos por dia, sem perder nenhum orçamento pendente."'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Escrever um e-mail ou mensagem de apresentação de produto',
        dialogueOrAction:
          'Comece com um título ou primeira linha que toque diretamente no objetivo do leitor e feche com apenas 1 ação clara.'
      }
    ],
    commonErrors: [
      'Escrever textos intermináveis cheios de adjetivos exagerados ("revolucionário, incrível, único").',
      'Colocar 4 pedidos diferentes no mesmo texto, confundindo o leitor.'
    ],
    howToFixErrors: [
      'Corte metade dos adjetivos e substitua por factos e exemplos práticos.',
      'Leia no ecrã de um telemóvel antes de publicar para verificar se está leve.'
    ],
    practicalExercise: {
      prompt:
        'Escreva uma mensagem comercial completa (máximo 120 palavras) seguindo: Problema -> Impacto prático -> Solução -> Chamada única para ação.',
      guidance:
        'Use parágrafos curtos e linguagem humana.'
    },
    dailyTask:
      'Reescreva uma apresentação comercial sua cortando palavras vazias e deixando apenas frases claras e diretas.',
    quiz: [
      {
        id: 'p4-m3-q1',
        question: 'Qual regra torna uma mensagem comercial mais lida no telemóvel?',
        options: [
          'Escrever um único parágrafo de 30 linhas seguidas.',
          'Usar parágrafos curtos, linguagem concreta focada no cliente e uma única ação final.',
          'Escrever tudo em letras maiúsculas.'
        ],
        correctIndex: 1,
        explanation:
          'Texto limpo e direto respeita o leitor no telemóvel e conduz melhor à ação.'
      }
    ]
  },
  {
    id: 'p4-m4',
    moduleNumber: 4,
    title: 'Criação de páginas de vendas',
    estimatedMinutes: 10,
    introduction:
      'Uma página de vendas bem construída funciona como um vendedor digital disponível 24 horas por dia: apresenta o problema, explica a solução, responde às dúvidas e conduz ao pagamento seguro.',
    detailedExplanation: [
      'Antes de desenhar qualquer página (seja num site próprio ou numa plataforma como a Tutora associada a checkout seguro como a EscalPay), pense na ordem lógica das perguntas que passam pela cabeça do visitante.',
      'Um visitante pergunta por esta ordem: 1) "Isto é para mim?" (Topo da página); 2) "Que problema resolve?" (Contexto); 3) "O que vou receber exatamente?" (Conteúdo e entregáveis); 4) "Posso confiar?" (Autor e provas reais); 5) "Quanto custa e como compro?" (Oferta e garantia).',
      'Quando a página responde a essas 5 perguntas na ordem certa, a leitura flui naturalmente até ao botão de compra.'
    ],
    practicalExamples: [
      {
        title: 'Fluxo de página para curso ou mentoria',
        detail:
          'Título claro -> Subtítulo com resultado realista -> Para quem é -> Módulos incluídos -> Sobre o formador -> Preço e garantia -> Perguntas frequentes -> Botão final.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Página com visual bonito mas zero vendas',
        dialogueOrAction:
          'Verificar se o topo da página explica imediatamente o que é o produto ou se o visitante precisa de fazer scroll durante 3 ecrãs para entender.'
      }
    ],
    commonErrors: [
      'Colocar um título poético e vago no topo em vez de dizer claramente o que o produto faz.',
      'Encher a página de animações lentas que travam em telemóveis.'
    ],
    howToFixErrors: [
      'Garanta que nos primeiros 5 segundos o visitante entende o que vende, para quem é e qual o próximo passo.',
      'Teste sempre a velocidade e leitura da página num telemóvel real.'
    ],
    practicalExercise: {
      prompt:
        'Estruture em tópicos as 5 secções principais de uma página de vendas para a sua oferta.',
      guidance:
        'Siga a ordem mental natural das dúvidas do comprador.'
    },
    dailyTask:
      'Analise uma página de vendas profissional de referência e identifique a ordem das secções que ela utiliza.',
    quiz: [
      {
        id: 'p4-m4-q1',
        question: 'O que o visitante precisa de compreender nos primeiros 5 segundos ao abrir uma página de vendas?',
        options: [
          'A história inteira de infância do fundador.',
          'O que é a oferta, para quem se destina e que problema prático ajuda a resolver.',
          'Apenas uma frase misteriosa sem explicação.'
        ],
        correctIndex: 1,
        explanation:
          'Clareza imediata no topo da página evita que o visitante feche o separador por confusão.'
      }
    ]
  },
  {
    id: 'p4-m5',
    moduleNumber: 5,
    title: 'Elementos de uma página que converte',
    estimatedMinutes: 9,
    introduction:
      'Para além da ordem lógica da página, certos elementos visuais e informativos aumentam significativamente a confiança de quem está prestes a introduzir os dados de pagamento.',
    detailedExplanation: [
      'Os elementos essenciais de alta conversão são: 1) Cabeçalho objetivo; 2) Lista clara do que está incluído; 3) Demonstração visual real do produto ou área de membros; 4) Provas autênticas (sem inventar resultados); 5) Caixa de oferta transparente com métodos de pagamento visíveis; 6) Secção de perguntas frequentes (FAQ) respondendo às maiores objeções.',
      'A secção de perguntas frequentes no fundo da página é muitas vezes o fator decisivo que desbloqueia a compra para leitores mais analíticos.',
      'Botões bem visíveis e contraste alto de leitura garantem acessibilidade para qualquer utilizador.'
    ],
    practicalExamples: [
      {
        title: 'FAQ estratégico numa página de formação',
        detail:
          'Responder com clareza: "Durante quanto tempo tenho acesso?", "Funciona no telemóvel?", "Como recebo os dados após o pagamento?", "Como funciona o suporte?"'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Utilizador chega ao bloco de preço e hesita',
        dialogueOrAction:
          'Ter logo abaixo do preço o resumo da garantia, meios de pagamento aceites e canal de contacto de apoio.'
      }
    ],
    commonErrors: [
      'Usar cores de botão com baixo contraste ou texto pequeno difícil de ler no telemóvel.',
      'Omitir informações de suporte, prazos de entrega ou política de reembolso.'
    ],
    howToFixErrors: [
      'Inclua sempre 4 a 6 perguntas frequentes honestas perto do botão de compra.',
      'Garanta botões grandes, fáceis de tocar no telemóvel e com rótulos claros.'
    ],
    practicalExercise: {
      prompt:
        'Escreva 4 perguntas frequentes (FAQ) e respetivas respostas que deveriam estar junto ao botão de compra da sua página.',
      guidance:
        'Cubra acesso/entrega, pagamento, suporte e garantia.'
    },
    dailyTask:
      'Verifique se os seus materiais de venda deixam visível como o cliente pede ajuda em caso de dúvida no pagamento.',
    quiz: [
      {
        id: 'p4-m5-q1',
        question: 'Qual o papel da secção de Perguntas Frequentes (FAQ) numa página de vendas?',
        options: [
          'Encher espaço sem necessidade.',
          'Responder às últimas dúvidas práticas do comprador antes de clicar em pagar.',
          'Substituir o título principal da página.'
        ],
        correctIndex: 1,
        explanation:
          'O FAQ elimina objeções finais de forma direta e transparente.'
      }
    ]
  },
  {
    id: 'p4-m6',
    moduleNumber: 6,
    title: 'Por que as pessoas clicam mas não compram?',
    estimatedMinutes: 9,
    introduction:
      'Ver dezenas de cliques no seu link e quase nenhuma venda concluída tem explicação técnica e humana. Nesta aula vai aprender a diagnosticar e resolver essa quebra entre o clique e o pagamento.',
    detailedExplanation: [
      'As cinco causas mais comuns de "muitos cliques, poucas compras" são: 1) Desalinhamento entre o anúncio e a página (o anúncio prometeu algo diferente do que a página mostra); 2) Página lenta ou mal formatada no telemóvel; 3) Preço inesperado sem contexto prévio; 4) Falta de confiança no checkout ou ausência do método de pagamento habitual do cliente; 5) Formulário de compra longo demais.',
      'Outro erro clássico é mandar tráfego frio direto para um botão de compra de valor elevado sem antes educar ou conversar com o interessado.',
      'Quando alinha a expectativa do clique com a clareza da página e a simplicidade do pagamento, as vendas sobem.'
    ],
    practicalExamples: [
      {
        title: 'Alinhamento anúncio -> página',
        detail:
          'Se a publicação falava de "como responder a objeções de preço", o título da página de destino deve continuar exatamente esse tema, e não abrir com algo genérico.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Visitantes abandonam na tela de pagamento',
        dialogueOrAction:
          'Verificar se os métodos de pagamento preferidos do país do cliente estão disponíveis e se não há taxas surpresa adicionadas no último passo.'
      }
    ],
    commonErrors: [
      'Aumentar o orçamento de divulgação quando a página ou checkout está com falhas.',
      'Adicionar taxas inesperadas apenas no ecrã final de pagamento.'
    ],
    howToFixErrors: [
      'Teste o fluxo completo de clique -> leitura -> checkout em ligação móvel 4G.',
      'Mostre o valor total com transparência desde a apresentação da oferta.'
    ],
    practicalExercise: {
      prompt:
        'Liste 3 possíveis razões pelas quais um visitante clicaria num link seu mas fecharia a página sem pagar, e indique como prevenir cada uma.',
      guidance:
        'Avalie alinhamento de mensagem, velocidade/leitura móvel e facilidade de pagamento.'
    },
    dailyTask:
      'Abra os seus links comerciais em modo anónimo no telemóvel para confirmar se carregam depressa e sem erros.',
    quiz: [
      {
        id: 'p4-m6-q1',
        question: 'O que provoca abandono imediato quando alguém clica num link de venda?',
        options: [
          'A página ser rápida e fácil de ler.',
          'Promessa do anúncio não bater com a página, demora a carregar ou surpresas no preço final.',
          'Ter perguntas frequentes claras.'
        ],
        correctIndex: 1,
        explanation:
          'Quebra de expectativa, lentidão ou custos ocultos destroem a confiança no momento crítico.'
      }
    ]
  },
  {
    id: 'p4-m7',
    moduleNumber: 7,
    title: 'Chamadas para ação',
    estimatedMinutes: 8,
    introduction:
      'Uma chamada para ação (CTA) clara diz exatamente ao cliente o que vai acontecer quando ele clicar ou responder. Botões vagos geram hesitação; botões claros dão segurança.',
    detailedExplanation: [
      'Evite botões genéricos como "Submeter" ou "Clique aqui". Prefira verbos de ação concretos que descrevem o benefício ou próximo passo: "Inscrever-me no curso", "Agendar conversa de 15 min", "Finalizar pedido com segurança".',
      'Cada página ou mensagem deve ter uma ação principal dominante, em vez de cinco botões diferentes a competir pela atenção do utilizador.',
      'Abaixo do botão principal, uma curta linha de apoio ("Acesso imediato após confirmação · Suporte incluído") aumenta bastante a tranquilidade ao clicar.'
    ],
    practicalExamples: [
      {
        title: 'Comparação de botões',
        detail:
          'Fraco: "Enviar". Claro: "Reservar a minha vaga na turma". Para atendimento: "Falar no WhatsApp sobre o meu caso".'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Utilizador termina de ler a mensagem e não sabe o que fazer',
        dialogueOrAction:
          'Concluir sempre com uma única instrução simples e visível.'
      }
    ],
    commonErrors: [
      'Colocar botões com textos enigmáticos ou demasiado longos.',
      'Pedir três ações diferentes ao mesmo tempo no final de uma mensagem.'
    ],
    howToFixErrors: [
      'Escolha uma única ação principal por ecrã ou mensagem.',
      'Use palavras simples que descrevem exatamente o passo seguinte.'
    ],
    practicalExercise: {
      prompt:
        'Crie 3 chamadas para ação (CTAs) claras para diferentes momentos: 1) início de conversa, 2) download/amostra, 3) finalização de compra.',
      guidance:
        'Cada CTA deve caber numa única linha de botão.'
    },
    dailyTask:
      'Substitua qualquer "Clique aqui" dos seus materiais por uma chamada de ação específica.',
    quiz: [
      {
        id: 'p4-m7-q1',
        question: 'Qual destes rótulos de botão é uma chamada para ação profissional?',
        options: [
          'Clique aqui agora mesmo!',
          'Inscrever-me na formação',
          'Botão 1'
        ],
        correctIndex: 1,
        explanation:
          'Indica claramente o que o utilizador está prestes a fazer com segurança.'
      }
    ]
  },
  {
    id: 'p4-m8',
    moduleNumber: 8,
    title: 'Experiência do comprador',
    estimatedMinutes: 9,
    introduction:
      'Da primeira impressão ao acesso ao produto recebido, cada detalhe da experiência do comprador influencia se ele recomenda o seu trabalho ou se sente arrependimento.',
    detailedExplanation: [
      'Uma ótima experiência de compra tem três momentos: 1) Antes da compra (clareza e respeito); 2) Durante o pagamento (rapidez, segurança e recibo imediato); 3) Logo após a compra (instruções fáceis de acesso ou rastreio).',
      'Se vende formações ou conteúdos digitais, receber imediatamente um e-mail claro com instruções de acesso — como acontece em plataformas estruturadas como Tutora ou pagamentos processados via EscalPay — evita ansiedade no comprador.',
      'Pequenos gestos de organização poupam trabalho ao suporte e multiplicam avaliações positivas.'
    ],
    practicalExamples: [
      {
        title: 'E-mail/mensagem imediata de boas-vindas',
        detail:
          '"Compra confirmada! Aqui está o passo 1 para começar hoje em menos de 2 minutos. Se precisar de ajuda, responda diretamente a este contacto."'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente comprou e ficou sem saber como aceder durante horas',
        dialogueOrAction:
          'Automatizar ou padronizar uma mensagem imediata de confirmação para eliminar qualquer ansiedade pós-pagamento.'
      }
    ],
    commonErrors: [
      'Cuidar apenas da aparência antes da compra e entregar um acesso confuso depois.',
      'Não testar os links enviados após a confirmação.'
    ],
    howToFixErrors: [
      'Desenhe um guia de 3 passos simples para o primeiro dia de todo o novo cliente.',
      'Peça feedback rápido sobre a facilidade do processo de compra.'
    ],
    practicalExercise: {
      prompt:
        'Escreva a mensagem ou guia de "Primeiros Passos" que o seu cliente deve receber imediatamente após comprar.',
      guidance:
        'Deve ser acolhedor, claro e conter canal de ajuda caso algo falhe.'
    },
    dailyTask:
      'Reveja todo o percurso do seu comprador do início ao fim e corrija qualquer ponto que gere dúvida após o pagamento.',
    quiz: [
      {
        id: 'p4-m8-q1',
        question: 'Porque é que os primeiros minutos após o pagamento são críticos na experiência do comprador?',
        options: [
          'Porque o cliente confirma se fez uma boa escolha; instruções claras eliminam ansiedade e arrependimento.',
          'Porque já não importa o que o cliente sente depois de pagar.',
          'Porque é o momento de desligar o contacto.'
        ],
        correctIndex: 0,
        explanation:
          'Uma entrega imediata e clara consolida confiança e fidelização.'
      }
    ]
  },
  {
    id: 'p4-m9',
    moduleNumber: 9,
    title: 'Acompanhamento de clientes',
    estimatedMinutes: 9,
    introduction:
      'No nível profissional, o acompanhamento de clientes divide-se entre quem está em negociação e quem já comprou — criando um ciclo contínuo de retenção, evolução e novas indicações.',
    detailedExplanation: [
      'Muitos profissionais crescem muito no primeiro ano e depois estagnam porque apenas "enchem um balde furado": trazem clientes novos enquanto os antigos vão embora sem acompanhamento.',
      'Crie um calendário simples de relacionamento: 1) Check-in na primeira semana para garantir uso/satisfação; 2) Check-in aos 30 dias para medir resultados ou recolher feedback honesto; 3) Apresentação natural de próximos níveis quando fizer sentido para a evolução do cliente.',
      'Este cuidado transforma compradores pontuais em clientes de longo prazo.'
    ],
    practicalExamples: [
      {
        title: 'Recolha de feedback real aos 30 dias',
        detail:
          '"Passado um mês, qual foi a parte mais útil para si e o que acha que podemos melhorar no acompanhamento?" — gera melhorias reais e depoimentos verdadeiros com autorização.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente teve dificuldade para aplicar o que comprou',
        dialogueOrAction:
          'O acompanhamento ativo deteta o bloqueio cedo e ajuda o cliente a ter sucesso em vez de desistir em silêncio.'
      }
    ],
    commonErrors: [
      'Só recolher feedback quando há uma reclamação grave.',
      'Publicar opiniões sem pedir autorização expressa ao cliente.'
    ],
    howToFixErrors: [
      'Agende lembretes de 7 e 30 dias para acompanhar clientes ativos.',
      'Peça sempre autorização antes de partilhar qualquer testemunho real.'
    ],
    practicalExercise: {
      prompt:
        'Defina 2 perguntas curtas para enviar aos seus clientes após 30 dias com o objetivo de medir satisfação e melhorar a sua entrega.',
      guidance:
        'Faça perguntas abertas que gerem respostas honestas.'
    },
    dailyTask:
      'Verifique um cliente que comprou consigo há cerca de 30 dias e pergunte como estão os resultados dele.',
    quiz: [
      {
        id: 'p4-m9-q1',
        question: 'Qual é o maior benefício de acompanhar clientes ativos aos 7 e 30 dias?',
        options: [
          'Garantir que estão a ter resultados reais, melhorar o serviço e gerar fidelização natural.',
          'Ocupar tempo livre sem impacto comercial.',
          'Substituir a necessidade de entregar qualidade.'
        ],
        correctIndex: 0,
        explanation:
          'Clientes que alcançam resultados verdadeiros tornam-se os melhores promotores do seu trabalho.'
      }
    ]
  },
  {
    id: 'p4-m10',
    moduleNumber: 10,
    title: 'Otimização das conversões',
    estimatedMinutes: 10,
    introduction:
      'Parabéns por chegar ao último módulo do Pilar 4! Otimizar conversões é um hábito contínuo de testar uma melhoria de cada vez, medir com honestidade e consolidar o que gera melhores resultados para o cliente e para o negócio.',
    detailedExplanation: [
      'Profissionais de vendas nunca param de afinar o processo, mas fazem-no com método: alteram apenas 1 elemento por ciclo (por exemplo, o título da página, a pergunta inicial de diagnóstico ou a clareza da oferta) e observam o impacto durante uma semana ou 30 contactos.',
      'Se mudar cinco coisas no mesmo dia, nunca saberá qual funcionou.',
      'Lembre-se sempre da filosofia central do PRO NA VENDA: técnica e otimização existem para servir pessoas reais com ética, respeito e excelência comercial.'
    ],
    practicalExamples: [
      {
        title: 'Ciclo mensal de melhoria contínua',
        detail:
          'Semana 1-2: Testar nova pergunta de diagnóstico no atendimento. Semana 3-4: Comparar taxa de propostas aceites antes e depois da mudança.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Conversão estabilizou num patamar bom mas quer evoluir mais',
        dialogueOrAction:
          'Escolher o ponto com maior margem de melhoria (ex.: velocidade de acompanhamento) e aplicar 1 ajuste focado durante 14 dias.'
      }
    ],
    commonErrors: [
      'Mudar toda a estratégia a cada dois dias por impaciência.',
      'Otimizar apenas cliques ignorando se o cliente fica realmente satisfeito após a compra.'
    ],
    howToFixErrors: [
      'Mude uma variável de cada vez e meça com calma.',
      'Equilibre sempre taxa de conversão com satisfação real pós-compra.'
    ],
    practicalExercise: {
      prompt:
        'Escolha 1 único elemento do seu processo de vendas ou página para testar e otimizar nos próximos 14 dias e defina como vai medir o resultado.',
      guidance:
        'Seja específico: o que muda, como estava antes e como vai medir.'
    },
    dailyTask:
      'Reveja o seu progresso nos quatro pilares e defina a sua próxima rotina semanal na Academia PRO NA VENDA.',
    quiz: [
      {
        id: 'p4-m10-q1',
        question: 'Qual é a regra de ouro para otimizar conversões com segurança e método?',
        options: [
          'Mudar todas as mensagens, preços e páginas ao mesmo tempo todos os dias.',
          'Testar uma melhoria de cada vez, medir resultados reais e manter o foco na satisfação do cliente.',
          'Copiar cegamente qualquer fórmula sem testar no seu público.'
        ],
        correctIndex: 1,
        explanation:
          'Testes disciplinados com uma variável por ciclo revelam o que realmente melhora as vendas.'
      }
    ]
  }
];
