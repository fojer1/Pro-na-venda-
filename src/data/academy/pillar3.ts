import { AcademyLesson } from './types';

export const PILLAR_3_MODULES: AcademyLesson[] = [
  {
    id: 'p3-m1',
    moduleNumber: 1,
    title: 'Análise dos resultados comerciais',
    estimatedMinutes: 9,
    introduction:
      'Quem já realiza vendas mas quer crescer de forma consistente precisa de deixar o "achismo" de lado. Analisar os seus números mostra exatamente onde está a ganhar dinheiro e onde está a perder oportunidades.',
    detailedExplanation: [
      'Não precisa de ferramentas complexas para analisar resultados comerciais. Basta acompanhar quatro indicadores semanais: quantos novos contactos entraram, quantos avançaram para conversa real, quantas propostas foram apresentadas e quantas vendas foram concluídas.',
      'Ao calcular a proporção entre estas etapas, descobre a sua taxa real de conversão. Por exemplo, se de cada 10 conversas fecha 2 vendas, tem uma taxa de conversão de 20%.',
      'Com base em números reais, o crescimento deixa de ser mistério e passa a ser engenharia comercial.'
    ],
    practicalExamples: [
      {
        title: 'Tabela simples de acompanhamento semanal',
        detail:
          'Semana 1: 30 contactos -> 18 diagnósticos -> 10 ofertas apresentadas -> 3 vendas fechadas (30% sobre ofertas).'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Mês com faturação abaixo da média',
        dialogueOrAction:
          'Verificar nos registos: diminuiu o número de abordagens na primeira quinzena ou caiu a taxa de resposta após o preço?'
      }
    ],
    commonErrors: [
      'Olhar apenas para o total faturado no final do mês sem medir as etapas anteriores.',
      'Tomar decisões emocionais sem ter um único registo da semana.'
    ],
    howToFixErrors: [
      'Reserve 15 minutos todas as sextas-feiras para registar os seus 4 números da semana.',
      'Compare semanas seguidas para avaliar o efeito real de cada melhoria.'
    ],
    practicalExercise: {
      prompt:
        'Monte uma pequena folha de registo com os 4 indicadores que vai passar a medir todas as semanas.',
      guidance:
        'Inclua contactos iniciados, conversas qualificadas, propostas enviadas e vendas concluídas.'
    },
    dailyTask:
      'Anote num caderno ou folha de cálculo todos os atendimentos realizados hoje e em que fase terminou cada um.',
    quiz: [
      {
        id: 'p3-m1-q1',
        question: 'Porque é essencial medir cada etapa do processo em vez de olhar só para o saldo final?',
        options: [
          'Para preencher papéis sem utilidade.',
          'Para identificar exatamente em que fase os clientes estão a desistir e corrigir o ponto certo.',
          'Para trabalhar mais horas sem descansar.'
        ],
        correctIndex: 1,
        explanation:
          'Sem medir etapas, nunca sabe se precisa de mais clientes novos ou de melhorar a sua abordagem de fecho.'
      }
    ]
  },
  {
    id: 'p3-m2',
    moduleNumber: 2,
    title: 'Identificação de oportunidades',
    estimatedMinutes: 8,
    introduction:
      'Muitos profissionais procuram obsessivamente clientes novos e esquecem oportunidades imediatas que já estão mesmo à sua frente: clientes antigos, orçamentos antigos e parceiros complementares.',
    detailedExplanation: [
      'É muito mais simples e económico vender novamente a quem já confiou em si do que conquistar um desconhecido do zero.',
      'Rever clientes satisfeitos dos últimos meses permite identificar novas necessidades naturais, renovações de serviço ou pedidos de recomendação.',
      'Outra fonte forte de oportunidades são parcerias honestas com profissionais que atendem o mesmo público mas vendem algo complementar — nunca concorrente.'
    ],
    practicalExamples: [
      {
        title: 'Parceria complementar saudável',
        detail:
          'Um fotógrafo de eventos faz parceria com um organizador de casamentos ou uma loja de aluguer de trajes, recomendando clientes reais mutuamente.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente que comprou há 3 meses e ficou satisfeito',
        dialogueOrAction:
          '"Olá, Carla! Tudo bem consigo? Passaram três meses desde o nosso projeto e queria saber como têm corrido os resultados por aí."'
      }
    ],
    commonErrors: [
      'Abandonar clientes antigos depois de entregar o primeiro pedido.',
      'Ignorar pedidos de orçamento de meses anteriores que apenas adiaram a compra.'
    ],
    howToFixErrors: [
      'Crie o hábito mensal de contactar 5 clientes antigos apenas para saber como estão e manter a relação viva.',
      'Identifique 2 negócios complementares na sua região ou setor para troca ética de recomendações.'
    ],
    practicalExercise: {
      prompt:
        'Liste 3 oportunidades escondidas no seu histórico atual (clientes antigos, orçamentos parados ou parceiros complementares).',
      guidance:
        'Escreva ao lado qual será a primeira mensagem cordial para reabrir contacto.'
    },
    dailyTask:
      'Contacte hoje 2 clientes satisfeitos ou antigos interessados com uma mensagem genuína de acompanhamento.',
    quiz: [
      {
        id: 'p3-m2-q1',
        question: 'Qual costuma ser a fonte mais rápida de novas vendas para quem já vende?',
        options: [
          'Reativar clientes satisfeitos, orçamentos antigos e parcerias complementares.',
          'Ignorar quem já comprou e começar sempre do zero.',
          'Fazer sorteios aleatórios para pessoas fora do público.'
        ],
        correctIndex: 0,
        explanation:
          'Quem já confia no seu trabalho decide muito mais depressa do que um contacto frio.'
      }
    ]
  },
  {
    id: 'p3-m3',
    moduleNumber: 3,
    title: 'Como atrair mais potenciais clientes',
    estimatedMinutes: 9,
    introduction:
      'Para multiplicar vendas com estabilidade, precisa de um fluxo previsível de novos interessados qualificados a entrar todas as semanas, sem depender apenas de picos esporádicos.',
    detailedExplanation: [
      'Combinar três canais de atração traz segurança: 1) Recomendações ativas de clientes felizes; 2) Conteúdo útil e regular onde o seu público pesquisa; 3) Prospeção ativa direta e personalizada.',
      'Nunca dependa de um único canal ou rede social. Se uma rede muda o alcance num mês, os outros dois canais mantêm o seu negócio em movimento.',
      'Ao atrair mais pessoas, mantenha o filtro claro para não encher a agenda com curiosos sem intenção real.'
    ],
    practicalExamples: [
      {
        title: 'Pedido elegante de recomendação',
        detail:
          'Após concluir um serviço elogiado: "Fico mesmo contente que tenha gostado do resultado! Se conhecer mais 1 ou 2 colegas com o mesmo desafio este mês, terei todo o gosto em ajudar com o mesmo cuidado."'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Semana com poucos contactos novos',
        dialogueOrAction:
          'Ativar prospeção direta personalizada (10 contactos selecionados) e publicar um estudo de caso prático resolvendo uma dúvida comum.'
      }
    ],
    commonErrors: [
      'Esperar passivamente que as redes sociais tragam clientes todos os dias.',
      'Ter vergonha de pedir recomendações a clientes genuinamente satisfeitos.'
    ],
    howToFixErrors: [
      'Defina uma meta semanal fixa de novos contactos qualificados por canal.',
      'Peça recomendações sempre no momento de maior satisfação do cliente após a entrega.'
    ],
    practicalExercise: {
      prompt:
        'Escolha 2 canais de atração que vai trabalhar em paralelo este mês e defina uma ação semanal para cada um.',
      guidance:
        'Combine por exemplo recomendações + conteúdo educativo ou prospeção direta.'
    },
    dailyTask:
      'Peça 1 recomendação educada a um cliente que elogiou recentemente o seu trabalho.',
    quiz: [
      {
        id: 'p3-m3-q1',
        question: 'Qual é o risco de depender de apenas um canal para atrair clientes?',
        options: [
          'Nenhum, é sempre melhor ter só um canal.',
          'Qualquer mudança nesse canal paralisa imediatamente a entrada de novas vendas.',
          'Torna os clientes mais fiéis.'
        ],
        correctIndex: 1,
        explanation:
          'Diversificar entre indicações, conteúdo e prospeção protege a previsibilidade comercial.'
      }
    ]
  },
  {
    id: 'p3-m4',
    moduleNumber: 4,
    title: 'Como melhorar a conversão',
    estimatedMinutes: 9,
    introduction:
      'Dobrar as vendas nem sempre exige dobrar o número de visitantes. Muitas vezes basta melhorar a sua taxa de conversão com os mesmos contactos que já chegam hoje.',
    detailedExplanation: [
      'Se atende 40 pessoas por mês e vende para 4 (10%), melhorar a sua clareza, rapidez de resposta e acompanhamento para fechar 8 (20%) já duplica os resultados sem gastar um cêntimo a mais em divulgação.',
      'Três alavancas imediatas de conversão: 1) Tempo de resposta (responder enquanto o cliente ainda está focado no problema); 2) Qualidade do diagnóstico; 3) Remoção de atritos na hora do pagamento.',
      'Analise onde os clientes perdem o ritmo e simplifique cada passo.'
    ],
    practicalExamples: [
      {
        title: 'Redução de atrito no pagamento',
        detail:
          'Em vez de obrigar o cliente a preencher 12 campos confusos ou esperar horas por um IBAN errado, disponibilizar uma ligação de checkout limpa (como EscalPay ou terminal direto) com resumo claro do pedido.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Demora de 6 horas para responder a uma mensagem quente',
        dialogueOrAction:
          'Criar horários fixos de atendimento rápido (manhã, almoço e final da tarde) para que nenhum interessado fique sem resposta no mesmo período.'
      }
    ],
    commonErrors: [
      'Deixar mensagens importantes por responder até ao dia seguinte.',
      'Complicar o processo de compra com demasiados passos manuais.'
    ],
    howToFixErrors: [
      'Reduza o tempo médio de resposta inicial para menos de 1 hora em horário comercial.',
      'Teste o seu próprio processo de compra como se fosse um cliente apressado no telemóvel.'
    ],
    practicalExercise: {
      prompt:
        'Analise o seu processo atual desde o "olá" até ao pagamento e elimine pelo menos 1 passo lento ou confuso.',
      guidance:
        'Pense em demoras, mensagens confusas ou passos de pagamento difíceis.'
    },
    dailyTask:
      'Simule comprar o seu próprio produto ou contratar o seu serviço pelo telemóvel para detetar falhas de experiência.',
    quiz: [
      {
        id: 'p3-m4-q1',
        question: 'Como pode aumentar o volume de vendas sem precisar de mais anúncios?',
        options: [
          'Melhorando o tempo de resposta, o diagnóstico e a facilidade de conclusão da compra.',
          'Aumentando a duração das mensagens para 50 linhas.',
          'Ignorando as dúvidas dos clientes.'
        ],
        correctIndex: 0,
        explanation:
          'Elevar a taxa de conversão aproveita melhor cada pessoa que já demonstrou interesse.'
      }
    ]
  },
  {
    id: 'p3-m5',
    moduleNumber: 5,
    title: 'Comunicação profissional',
    estimatedMinutes: 8,
    introduction:
      'À medida que cresce, a sua comunicação precisa de refletir maturidade, clareza e respeito. Comunicação profissional transmite valor antes mesmo de mencionar qualquer preço.',
    detailedExplanation: [
      'Comunicar profissionalmente não é usar palavras difíceis; é ser claro, bem-educado, organizado e objetivo.',
      'Em mensagens escritas, use parágrafos curtos, boa ortografia e evite abreviações excessivas de conversa informal ("vc", "pq", "blz"). Em chamadas ou áudios, fale com ritmo calmo, dicção clara e sorria ao falar — o tom de voz transmite energia e segurança.',
      'Adapte a formalidade ao perfil do cliente sem perder a naturalidade humana.'
    ],
    practicalExamples: [
      {
        title: 'Antes e depois numa mensagem de proposta',
        detail:
          'Informal descuidado: "oi ta ai o valor 150€ manda comprovativo". Profissional: "Olá, Ricardo! Segue o resumo do plano combinado, no valor de 150€. Assim que confirmar o pagamento por esta ligação, iniciamos ainda hoje."'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente envia mensagem irritado com uma dúvida',
        dialogueOrAction:
          'Mantenha tom calmo, não leve para o lado pessoal e foque imediatamente na solução objetiva.'
      }
    ],
    commonErrors: [
      'Responder com pressa usando apenas áudios longos em ambientes barulhentos.',
      'Misturar assuntos pessoais no mesmo canal profissional sem organização.'
    ],
    howToFixErrors: [
      'Antes de enviar uma proposta importante, releia em 10 segundos para verificar clareza e correção.',
      'Peça autorização antes de enviar áudios longos ou ligar.'
    ],
    practicalExercise: {
      prompt:
        'Reescreva uma resposta comercial curta que costuma usar no dia a dia elevando o nível de clareza e cordialidade profissional.',
      guidance:
        'Mantenha leveza e simpatia, sem frieza robótica.'
    },
    dailyTask:
      'Revise as mensagens enviadas hoje nos seus canais comerciais e melhore a apresentação das suas saudações e despedidas.',
    quiz: [
      {
        id: 'p3-m5-q1',
        question: 'O que caracteriza a comunicação comercial verdadeiramente profissional?',
        options: [
          'Usar palavras complicadas para impressionar.',
          'Clareza, objetividade, cordialidade, boa escrita e escuta ativa.',
          'Enviar dezenas de emojis e mensagens seguidas sem parar.'
        ],
        correctIndex: 1,
        explanation:
          'Profissionalismo facilita a compreensão e eleva imediatamente a perceção de valor.'
      }
    ]
  },
  {
    id: 'p3-m6',
    moduleNumber: 6,
    title: 'Relacionamento com clientes',
    estimatedMinutes: 9,
    introduction:
      'A venda não termina quando o pagamento entra; na verdade, é aí que começa o relacionamento mais lucrativo e respeitoso de uma carreira comercial sólida.',
    detailedExplanation: [
      'Quando acompanha o cliente após a compra para garantir que tudo correu bem, diferencia-se de 90% do mercado que desaparece assim que recebe o dinheiro.',
      'Um bom pós-venda reduz pedidos de reembolso, aumenta a satisfação real e cria embaixadores espontâneos que recomendam o seu trabalho a amigos e empresas.',
      'Mantenha notas simples sobre cada cliente: o que comprou, qual era o objetivo principal e quando faz sentido voltar a contactar com algo útil.'
    ],
    practicalExamples: [
      {
        title: 'Mensagem de pós-venda aos 7 dias',
        detail:
          '"Olá, Beatriz! Faz uma semana que começou a usar o material. Já conseguiu aplicar o primeiro passo ou há alguma parte em que eu possa ajudar?"'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Ocorreu um atraso imprevisto na entrega',
        dialogueOrAction:
          'Antecipe-se e avise o cliente antes que ele tenha de cobrar, apresentando a nova previsão real e soluções.'
      }
    ],
    commonErrors: [
      'Tratar o cliente como um número descartável após o pagamento.',
      'Só mandar mensagem quando quer vender outra coisa.'
    ],
    howToFixErrors: [
      'Envie sempre uma mensagem genuína de acompanhamento 3 a 7 dias após a entrega.',
      'Partilhe dicas úteis gratuitas de vez em quando com quem já é cliente.'
    ],
    practicalExercise: {
      prompt:
        'Escreva uma mensagem padrão de boas-vindas pós-compra e outra de acompanhamento após 7 dias para os seus clientes.',
      guidance:
        'Mostre cuidado verdadeiro pelo resultado do comprador.'
    },
    dailyTask:
      'Verifique quem comprou consigo recentemente e envie uma mensagem perguntando como está a experiência.',
    quiz: [
      {
        id: 'p3-m6-q1',
        question: 'Porque é que o acompanhamento pós-venda multiplica vendas futuras?',
        options: [
          'Porque garante satisfação, reduz desistências e gera recompra e indicações.',
          'Porque obriga o cliente a comprar todas as semanas.',
          'Não tem impacto nenhum nas vendas futuras.'
        ],
        correctIndex: 0,
        explanation:
          'Clientes bem acompanhados voltam a comprar e trazem novos clientes consigo.'
      }
    ]
  },
  {
    id: 'p3-m7',
    moduleNumber: 7,
    title: 'Como aumentar o valor de cada venda',
    estimatedMinutes: 9,
    introduction:
      'Multiplicar resultados também significa aumentar o valor médio de cada pedido de forma honesta — oferecendo complementos que realmente ajudam o cliente a ter um resultado melhor.',
    detailedExplanation: [
      'Existem duas técnicas éticas clássicas: 1) Complemento útil (oferecer algo que completa o que o cliente acabou de escolher); 2) Versão mais completa (apresentar um pacote superior quando resolve mais rápido ou com mais suporte).',
      'A regra de ouro é simples: o complemento só deve ser oferecido se beneficiar genuinamente o comprador. Nunca empurre extras inúteis.',
      'Quando bem apresentado ("Para aproveitar melhor este curso, muitos alunos incluem a revisão prática individual por mais X€"), muitos clientes agradecem pela sugestão.'
    ],
    practicalExamples: [
      {
        title: 'Complemento natural num serviço',
        detail:
          'Cliente contrata criação de logótipo. O profissional oferece de forma opcional um kit de cartões e assinaturas de e-mail por um valor adicional justo, poupando tempo ao cliente.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente escolheu o pacote básico e precisa de suporte contínuo',
        dialogueOrAction:
          'Apresentar lado a lado o plano básico e o plano completo, deixando clara a diferença de suporte sem pressionar.'
      }
    ],
    commonErrors: [
      'Forçar pacotes caros a quem claramente só precisa do básico.',
      'Nunca mostrar opções complementares úteis por medo de incomodar.'
    ],
    howToFixErrors: [
      'Crie uma opção complementar lógica para a sua oferta principal.',
      'Apresente-a sempre como uma escolha transparente após confirmar o item principal.'
    ],
    practicalExercise: {
      prompt:
        'Crie 1 oferta complementar honesta para o seu produto ou serviço principal que aumente o benefício do comprador.',
      guidance:
        'Explique porque é útil para o cliente e em que momento da conversa a apresentaria.'
    },
    dailyTask:
      'Desenhe duas versões da sua oferta (Essencial e Completa) com diferenças claras e justas.',
    quiz: [
      {
        id: 'p3-m7-q1',
        question: 'Qual é o princípio ético ao sugerir um complemento ou pacote superior?',
        options: [
          'Esconder o preço extra até depois do pagamento.',
          'Sugerir apenas aquilo que acrescenta valor real e ajuda o cliente a alcançar melhor resultado.',
          'Obrigar a levar o complemento para poder comprar o básico.'
        ],
        correctIndex: 1,
        explanation:
          'Aumentar o valor da venda de forma ética acontece quando o cliente percebe benefício legítimo na opção adicional.'
      }
    ]
  },
  {
    id: 'p3-m8',
    moduleNumber: 8,
    title: 'Acompanhamento de potenciais compradores',
    estimatedMinutes: 9,
    introduction:
      'A maioria dos compradores não decide no primeiro contacto — não porque não queira, mas porque a vida é ocupada. Um acompanhamento organizado recupera vendas que seriam perdidas pelo esquecimento.',
    detailedExplanation: [
      'Estudos comerciais mostram que grande parte das vendas fecha entre o segundo e o quinto contacto de acompanhamento, mas a maioria dos vendedores desiste após a primeira tentativa.',
      'Fazer acompanhamento (follow-up) não é mandar "E então, já decidiu?" todos os dias. É voltar com educação, acrescentando algo útil: responder a uma dúvida pendente, partilhar um exemplo prático ou confirmar se o prazo ainda faz sentido.',
      'Saiba também parar com elegância: se após 3 contactos respeitosos não houver retorno, encerre deixando a porta aberta.'
    ],
    practicalExamples: [
      {
        title: 'Sequência de acompanhamento de 3 toques',
        detail:
          'Dia 2: "Olá! Ficou alguma dúvida sobre a proposta?" · Dia 5: Partilhar um caso prático curto relacionado · Dia 10: "Vou encerrar este orçamento por agora para não incomodar, mas se retomar este projeto conte comigo."'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente disse "Fale comigo na próxima segunda-feira"',
        dialogueOrAction:
          'Anote na agenda e retome exatamente na segunda-feira de manhã com cordialidade.'
      }
    ],
    commonErrors: [
      'Confiar apenas na memória e esquecer metade dos orçamentos enviados.',
      'Mandar mensagens secas de cobrança que afastam o comprador.'
    ],
    howToFixErrors: [
      'Use um registo simples (caderno, folha ou lista diária) com a data exata do próximo contacto.',
      'Adicione sempre gentileza e utilidade em cada acompanhamento.'
    ],
    practicalExercise: {
      prompt:
        'Escreva 3 mensagens curtas e diferentes para uma sequência de acompanhamento ao longo de 10 dias.',
      guidance:
        'Cada mensagem deve ter um propósito diferente e tom respeitoso.'
    },
    dailyTask:
      'Anote a data de próximo contacto para todos os clientes com quem falar hoje.',
    quiz: [
      {
        id: 'p3-m8-q1',
        question: 'Como deve ser feito o acompanhamento de um potencial comprador?',
        options: [
          'Com mensagens educadas, espaçadas e úteis até obter resposta ou encerrar com elegância.',
          'Enviando 5 mensagens seguidas na mesma hora.',
          'Nunca voltar a falar com quem não comprou no primeiro dia.'
        ],
        correctIndex: 0,
        explanation:
          'Acompanhamento educado e organizado recupera muitas vendas sem desgastar a relação.'
      }
    ]
  },
  {
    id: 'p3-m9',
    moduleNumber: 9,
    title: 'Organização do processo comercial',
    estimatedMinutes: 8,
    introduction:
      'Improvisar funciona para 2 vendas por mês; para multiplicar resultados, precisa de um processo simples e repetível que funcione mesmo nos dias em que está sem inspiração.',
    detailedExplanation: [
      'Organizar o processo comercial significa dividir o trabalho em etapas claras: 1) Novos contactos; 2) Diagnóstico em curso; 3) Proposta apresentada; 4) Acompanhamento; 5) Cliente ativo.',
      'Quando sabe exatamente em que coluna está cada pessoa, nunca perde um prazo, nunca repete a mesma pergunta duas vezes e mantém a mente tranquila.',
      'Também vale preparar modelos base de respostas frequentes (sempre personalizados com o nome e contexto do cliente antes de enviar).'
    ],
    practicalExamples: [
      {
        title: 'Quadro simples de 5 colunas',
        detail:
          'Use uma folha ou quadro com as 5 fases e mova o nome de cada cliente à medida que a conversa avança.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Vendedor atendendo 15 pessoas simultaneamente pelo telemóvel',
        dialogueOrAction:
          'Separar 2 blocos horários fixos para organizar a lista de contactos e atualizar notas curtas após cada conversa.'
      }
    ],
    commonErrors: [
      'Misturar conversas pessoais e comerciais sem anotações.',
      'Depender da memória para lembrar o que cada cliente pediu há 4 dias.'
    ],
    howToFixErrors: [
      'Registe sempre 1 linha de resumo após cada conversa importante.',
      'Tenha um bloco fixo diário de 20 minutos dedicado apenas a organizar a sua lista.'
    ],
    practicalExercise: {
      prompt:
        'Desenhe as 5 etapas do seu processo comercial e descreva o que precisa acontecer para o cliente passar de uma etapa à seguinte.',
      guidance:
        'Mantenha simples para que consiga usar todos os dias.'
    },
    dailyTask:
      'Organize todos os seus contactos comerciais da última semana nas 5 etapas do processo.',
    quiz: [
      {
        id: 'p3-m9-q1',
        question: 'Qual é a principal vantagem de ter um processo comercial organizado em etapas?',
        options: [
          'Evita esquecimentos, organiza prioridades e torna as vendas repetíveis.',
          'Substitui a necessidade de conversar com clientes.',
          'Garante vendas sem qualquer esforço.'
        ],
        correctIndex: 0,
        explanation:
          'Um processo organizado dá controlo sobre o funil e evita perda de oportunidades quentes.'
      }
    ]
  },
  {
    id: 'p3-m10',
    moduleNumber: 10,
    title: 'Plano de crescimento das vendas',
    estimatedMinutes: 10,
    introduction:
      'Para encerrar o Pilar 3, vai unir análise de métricas, melhoria de conversão, valor médio e organização num plano realista de 30 dias para multiplicar as suas vendas de forma sustentável.',
    detailedExplanation: [
      'Crescimento sustentável não acontece por saltos caóticos; acontece ajustando 10% a 20% cada peça do sistema: um pouco mais de contactos certos, um atendimento mais rápido, um acompanhamento mais disciplinado e um pós-venda memorável.',
      'Defina uma meta mensal realista em número de vendas (não apenas em dinheiro vago) e divida essa meta por semana.',
      'Ao final de cada semana, faça uma breve revisão: o que funcionou melhor? O que precisa de ajustar na semana seguinte?'
    ],
    practicalExamples: [
      {
        title: 'Meta desdobrada em ações semanais',
        detail:
          'Objetivo: 12 vendas no mês = 3 vendas por semana. Com taxa de 20%, precisa de 15 propostas por semana (cerca de 3 diagnósticos completos por dia útil).'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Meta mensal parece grande e assustadora',
        dialogueOrAction:
          'Divida o objetivo mensal pelo número de dias úteis: focar no que precisa fazer apenas hoje remove a ansiedade e gera consistência.'
      }
    ],
    commonErrors: [
      'Definir metas irreais sem calcular quantas conversas são necessárias para as atingir.',
      'Não rever resultados no fim da semana.'
    ],
    howToFixErrors: [
      'Calcule sempre a sua meta de trás para a frente: Vendas desejadas -> Propostas necessárias -> Contactos diários.',
      'Celebre os avanços semanais consistentes.'
    ],
    practicalExercise: {
      prompt:
        'Calcule e escreva a sua meta realista para os próximos 30 dias dividida por semana e por ações diárias.',
      guidance:
        'Use números reais da sua rotina para garantir execução.'
    },
    dailyTask:
      'Coloque o seu plano semanal visível na sua mesa ou caderno e execute a meta de contactos de hoje.',
    quiz: [
      {
        id: 'p3-m10-q1',
        question: 'Qual a forma mais inteligente de transformar uma meta mensal numa rotina prática?',
        options: [
          'Esperar pela última semana do mês para tentar vender tudo.',
          'Dividir a meta mensal em objetivos semanais e ações diárias de contacto e acompanhamento.',
          'Apenas desejar faturar mais sem medir atividades.'
        ],
        correctIndex: 1,
        explanation:
          'Desdobrar metas em ações diárias cria ritmo constante e previsível.'
      }
    ]
  }
];
