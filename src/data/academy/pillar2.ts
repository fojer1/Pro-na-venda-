import { AcademyLesson } from './types';

export const PILLAR_2_MODULES: AcademyLesson[] = [
  {
    id: 'p2-m1',
    moduleNumber: 1,
    title: 'Diagnóstico dos erros que impedem vendas',
    estimatedMinutes: 9,
    introduction:
      'Quando alguém tenta vender todos os dias e não fecha negócios, o problema raramente é "falta de sorte". Na maioria das vezes existem pequenos gargalos repetidos que travam a decisão do cliente.',
    detailedExplanation: [
      'Para corrigir um resultado fraco, precisa primeiro de fazer um diagnóstico honesto de onde a venda está a parar: ninguém vê a sua oferta? As pessoas veem mas não clicam/perguntam? Perguntam mas desaparecem após ouvir o preço?',
      'Cada ponto de paragem aponta para uma solução diferente. Se ninguém pergunta, o problema está na atração ou clareza da mensagem inicial. Se perguntam e somem, a falha costuma estar na condução da conversa ou na falta de confiança.',
      'Medir cada etapa evita mudar tudo ao acaso e permite corrigir exatamente o que está a falhar.'
    ],
    practicalExamples: [
      {
        title: 'Exemplo de diagnóstico rápido',
        detail:
          '20 pessoas pediram informações esta semana, 15 receberam o preço e 0 compraram. O problema não é falta de interessados — é a forma como a conversa e a apresentação de valor estão a ser conduzidas antes e depois do preço.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Vendedor publica todos os dias sem gerar conversas',
        dialogueOrAction:
          'Analisar as últimas 5 publicações: falavam apenas do produto ou mostravam problemas reais do cliente e convidavam para diálogo?'
      }
    ],
    commonErrors: [
      'Mudar de produto antes de corrigir o processo de atendimento.',
      'Baixar o preço desesperadamente sem perceber que o cliente simplesmente não entendeu o valor.'
    ],
    howToFixErrors: [
      'Anote os últimos 10 atendimentos e marque em que momento exato o cliente parou de responder.',
      'Corrija primeiro a etapa com maior taxa de abandono.'
    ],
    practicalExercise: {
      prompt:
        'Identifique onde costuma travar mais vezes nas suas tentativas comerciais (atração, conversa inicial, preço ou fecho) e explique porquê.',
      guidance:
        'Seja específico com base na sua experiência recente ou num caso que já observou.'
    },
    dailyTask:
      'Reveja as últimas 5 conversas em que não houve venda e identifique o ponto exato onde o cliente esfriou.',
    quiz: [
      {
        id: 'p2-m1-q1',
        question: 'Se muitos clientes perguntam o preço e desaparecem logo a seguir, onde está provavelmente o problema?',
        options: [
          'Falta de sorte no dia da semana.',
          'Falta de construção de valor, diagnóstico ou condução antes de atirar o preço.',
          'O produto precisa de mudar de nome.'
        ],
        correctIndex: 1,
        explanation:
          'Preço sem perceção prévia de valor parece sempre caro, fazendo o cliente recuar.'
      }
    ]
  },
  {
    id: 'p2-m2',
    moduleNumber: 2,
    title: 'Por que as pessoas demonstram interesse e não compram?',
    estimatedMinutes: 9,
    introduction:
      'Receber "Adorei!", "Muito bom!" ou "Quero sim!" e depois ver o silêncio total é frustrante. Nesta aula vai entender os motivos psicológicos e práticos que separam o elogio da compra real.',
    detailedExplanation: [
      'Interesse não é compromisso. Muitas pessoas elogiam por educação ou entusiasmo passageiro, mas só compram quando sentem urgência real, clareza e segurança.',
      'As três razões mais comuns para quem mostra interesse não comprar são: 1) falta de prioridade ("gostei, mas não preciso agora"); 2) falta de orientação clara sobre o próximo passo; 3) medo não verbalizado de perder tempo ou dinheiro.',
      'Quando aprende a fazer perguntas gentis de alinhamento, descobre rapidamente quem é apenas curioso e quem precisa apenas de uma explicação adicional.'
    ],
    practicalExamples: [
      {
        title: 'Transformar interesse solto em decisão',
        detail:
          'Cliente diz: "Que trabalho fantástico!". Vendedor: "Obrigado! Tem procurado resolver isto para esta semana ou está apenas a pesquisar opções para o futuro?"'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente pediu detalhes, leu tudo e ficou em silêncio',
        dialogueOrAction:
          'Envie uma mensagem curta após 24h: "Olá, Pedro! Ficou alguma dúvida sobre o funcionamento ou prazos que eu possa esclarecer?"'
      }
    ],
    commonErrors: [
      'Ficar ofendido com o silêncio do cliente ou enviar mensagens cobrando resposta.',
      'Deixar a conversa terminar sem propor um próximo passo concreto.'
    ],
    howToFixErrors: [
      'Termine sempre cada explicação com uma pergunta simples de avanço.',
      'Faça acompanhamento educado uma ou duas vezes antes de encerrar o contacto com cordialidade.'
    ],
    practicalExercise: {
      prompt:
        'Escreva uma mensagem curta e educada para retomar conversa com um cliente que disse "vou ver" há dois dias.',
      guidance:
        'Mantenha tom leve, prestativo e sem pressão agressiva.'
    },
    dailyTask:
      'Envie 2 mensagens de acompanhamento educadas a contactos antigos que já demonstraram interesse.',
    quiz: [
      {
        id: 'p2-m2-q1',
        question: 'Qual é a melhor atitude quando um interessado lê a proposta e não responde?',
        options: [
          'Reclamar pela falta de resposta.',
          'Fazer um acompanhamento breve e educado perguntando se restou alguma dúvida.',
          'Enviar o preço mais baixo imediatamente sem perguntar nada.'
        ],
        correctIndex: 1,
        explanation:
          'Muitas vendas acontecem no acompanhamento sereno, porque as pessoas têm rotinas ocupadas.'
      }
    ]
  },
  {
    id: 'p2-m3',
    moduleNumber: 3,
    title: 'Como atrair o público certo',
    estimatedMinutes: 8,
    introduction:
      'Vender fica muito mais fácil quando fala com pessoas que já têm consciência de que precisam de ajuda. A atração certa funciona como um filtro natural.',
    detailedExplanation: [
      'Em vez de tentar convencer quem não procura solução, posicione a sua comunicação onde os problemas do seu público são discutidos.',
      'Use títulos, exemplos e histórias que chamem atenção exatamente pelo desafio vivido pelo cliente certo. Se quer atrair donos de restaurantes, fale de desperdício, reservas e atendimento — não de teorias abstratas.',
      'Atraia menos volume aleatório e mais pessoas qualificadas.'
    ],
    practicalExamples: [
      {
        title: 'Filtro de atração no texto inicial',
        detail:
          '"Se tem uma pequena loja e perde horas a responder às mesmas perguntas no WhatsApp..." — quem não tem loja passa à frente; quem tem sente que está a falar diretamente consigo.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Receber pedidos constantes de orçamento fora do perfil',
        dialogueOrAction:
          'Ajustar a descrição do serviço para indicar claramente para quem é e para quem não é.'
      }
    ],
    commonErrors: [
      'Usar chamadas apelativas com promessas exageradas que atraem apenas curiosos.',
      'Falar de forma demasiado genérica para tentar agradar a todos.'
    ],
    howToFixErrors: [
      'Mencione o perfil do cliente e o problema concreto logo nas primeiras duas linhas de qualquer apresentação.',
      'Mostre exemplos reais do seu público em ação.'
    ],
    practicalExercise: {
      prompt:
        'Escreva uma frase de abertura (gancho) que atraia apenas o seu público certo e afaste quem não tem perfil.',
      guidance:
        'Comece com a situação real vivida pelo cliente certo.'
    },
    dailyTask:
      'Atualize a sua biografia ou apresentação comercial para dizer claramente quem ajuda e qual o resultado prático.',
    quiz: [
      {
        id: 'p2-m3-q1',
        question: 'Porque é que uma mensagem direcionada a um público específico vende mais?',
        options: [
          'Porque cria identificação imediata em quem tem aquele problema real.',
          'Porque exclui clientes que pagam bem.',
          'Porque tem mais palavras difíceis.'
        ],
        correctIndex: 0,
        explanation:
          'Quando o cliente se reconhece na descrição do problema, confia muito mais na solução.'
      }
    ]
  },
  {
    id: 'p2-m4',
    moduleNumber: 4,
    title: 'Como criar conteúdos que despertam interesse',
    estimatedMinutes: 9,
    introduction:
      'Conteúdo comercial eficaz não é publicidade barulhenta. É conteúdo educativo e claro que faz o potencial cliente pensar: "Esta pessoa entende mesmo do meu problema."',
    detailedExplanation: [
      'Sempre que ensina algo útil, responde a uma dúvida frequente ou mostra os bastidores de um trabalho bem feito, constrói autoridade natural.',
      'Um bom conteúdo comercial segue três formatos simples: 1) Explicar um erro comum e como evitar; 2) Mostrar um antes e depois real de um processo; 3) Responder diretamente às perguntas dos clientes.',
      'No final de cada conteúdo, convide quem se identificou a mandar mensagem para conversar sobre o caso específico dele.'
    ],
    practicalExamples: [
      {
        title: 'Conteúdo educativo que gera pedidos de atendimento',
        detail:
          'Um contabilista faz um vídeo curto explicando os 3 erros mais comuns no fecho de faturas mensais e termina dizendo: "Se quiser rever a organização da sua empresa este mês, envie-me mensagem."'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Publicar apenas fotos com preços sem contexto',
        dialogueOrAction:
          'Alternar imagens de produtos com explicações curtas de como usar, para que ocasiões serve e dúvidas comuns.'
      }
    ],
    commonErrors: [
      'Postar apenas "Compre agora" todos os dias sem oferecer nenhum conteúdo útil.',
      'Criar conteúdos bonitos mas sem qualquer ligação com o que vende.'
    ],
    howToFixErrors: [
      'Anote todas as perguntas que os clientes fazem por mensagem — cada pergunta dá origem a um ótimo conteúdo.',
      'Feche os conteúdos com um convite claro e natural para conversa.'
    ],
    practicalExercise: {
      prompt:
        'Crie o esboço de 1 publicação ou mensagem educativa em 3 partes: Erro comum do cliente, Explicação simples e Convite para conversa.',
      guidance:
        'Use linguagem acessível, sem tom arrogante.'
    },
    dailyTask:
      'Liste 5 dúvidas reais que os seus clientes costumam ter para usar como temas de conversa e conteúdo.',
    quiz: [
      {
        id: 'p2-m4-q1',
        question: 'Qual é uma fonte inesgotável de ideias para conteúdos que geram vendas?',
        options: [
          'Copiar frases motivacionais sem relação com o negócio.',
          'Responder às dúvidas e objeções reais que os clientes colocam no dia a dia.',
          'Publicar apenas o logótipo da empresa.'
        ],
        correctIndex: 1,
        explanation:
          'Responder às dúvidas reais atrai exatamente quem está perto de tomar uma decisão.'
      }
    ]
  },
  {
    id: 'p2-m5',
    moduleNumber: 5,
    title: 'Como apresentar um produto',
    estimatedMinutes: 9,
    introduction:
      'Apresentar um produto de forma profissional significa ligá-lo diretamente àquilo que o cliente acabou de lhe dizer que precisa. Nunca apresente igual para duas pessoas diferentes.',
    detailedExplanation: [
      'Existe uma regra simples e poderosa: Característica -> Benefício -> Aplicação na vida do cliente.',
      'Característica é o facto técnico ("Tem bateria de 5000 mAh"). Benefício é o que isso faz ("Dura o dia inteiro fora de casa"). Aplicação personalizada é ligar ao que o cliente disse ("Como passa o dia em deslocações, não fica sem telefone a meio das visitas").',
      'Apresentações curtas, visuais e ligadas ao contexto do comprador convencem muito mais do que listas intermináveis.'
    ],
    practicalExamples: [
      {
        title: 'Apresentação adaptada',
        detail:
          'Num curso de Excel: para um estudante, destaca criação de gráficos académicos; para um gestor de loja, destaca controlo rápido de vendas e stock.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente pede: "Explica-me como funciona"',
        dialogueOrAction:
          'Explique em 3 passos simples: 1) Como começa; 2) O que recebe ou aprende durante o processo; 3) Que resultado prático alcança no final.'
      }
    ],
    commonErrors: [
      'Debitar todas as características técnicas de uma só vez sem relacionar com o cliente.',
      'Usar jargão técnico difícil para tentar parecer mais inteligente.'
    ],
    howToFixErrors: [
      'Destaque apenas os 3 pontos mais relevantes para o que aquele comprador específico precisa.',
      'Confirme após explicar: "Faz sentido para o que procura?"'
    ],
    practicalExercise: {
      prompt:
        'Escolha 2 características de um produto e traduza cada uma para Benefício + Aplicação prática para o cliente.',
      guidance:
        'Use a fórmula: "Isto tem [característica], o que significa que consegue [benefício] no seu dia a dia."'
    },
    dailyTask:
      'Treine apresentar a sua oferta em 60 segundos de forma simples e focada nos benefícios.',
    quiz: [
      {
        id: 'p2-m5-q1',
        question: 'Qual é a melhor forma de apresentar uma característica técnica de um produto?',
        options: [
          'Ler apenas a ficha técnica inteira.',
          'Traduzir a característica num benefício concreto ligado à necessidade do cliente.',
          'Inventar funções que o produto não tem.'
        ],
        correctIndex: 1,
        explanation:
          'Clientes compram o benefício que a característica traz para a sua rotina, não o dado técnico isolado.'
      }
    ]
  },
  {
    id: 'p2-m6',
    moduleNumber: 6,
    title: 'Como responder às dúvidas dos clientes',
    estimatedMinutes: 8,
    introduction:
      'Cada dúvida que um cliente faz é um ótimo sinal: significa que ele está a imaginar-se a comprar e quer ter certeza. Responder bem aproxima a venda.',
    detailedExplanation: [
      'Nunca reaja com impaciência mesmo a perguntas que já respondeu cem vezes. Para aquele cliente, é a primeira vez.',
      'Uma boa resposta tem três características: é direta (responde primeiro ao que foi perguntado), honesta (não esconde limitações) e construtiva (liga a resposta de volta ao próximo passo).',
      'Se não souber um detalhe técnico na hora, diga com tranquilidade: "Vou confirmar esse detalhe exato para não lhe dar informação incorreta e já lhe respondo."'
    ],
    practicalExamples: [
      {
        title: 'Dúvida sobre prazo ou entrega',
        detail:
          'Cliente: "Em quantos dias chega?" Resposta profissional: "O prazo confirmado para a sua cidade é de 2 a 3 dias úteis após confirmação, e enviamos o código de seguimento no próprio dia."'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente pergunta se o curso funciona pelo telemóvel',
        dialogueOrAction:
          '"Sim, todo o acesso funciona perfeitamente no telemóvel e no computador. Costuma estudar mais pelo telemóvel?"'
      }
    ],
    commonErrors: [
      'Dar respostas vagas como "depende" ou "depois vê".',
      'Responder apenas "sim" ou "não" secamente, cortando a conversa.'
    ],
    howToFixErrors: [
      'Responda com precisão e adicione 1 frase útil ou pergunta de continuidade.',
      'Crie um documento pessoal com as 10 perguntas mais frequentes e as melhores respostas claras.'
    ],
    practicalExercise: {
      prompt:
        'Escreva 3 perguntas frequentes que clientes fazem na sua área e redija respostas diretas, transparentes e acolhedoras.',
      guidance:
        'Garanta que cada resposta termina mantendo a conversa aberta.'
    },
    dailyTask:
      'Guarde as 5 perguntas mais comuns dos seus contactos para responder com clareza e rapidez sem improvisar mal.',
    quiz: [
      {
        id: 'p2-m6-q1',
        question: 'O que deve fazer se um cliente fizer uma pergunta técnica cuja resposta exata desconhece?',
        options: [
          'Inventar uma resposta para não parecer inseguro.',
          'Assumir com serenidade que vai confirmar o detalhe exato e retornar com a informação correta.',
          'Mudar de assunto rapidamente.'
        ],
        correctIndex: 1,
        explanation:
          'A transparência reforça a confiança; inventar informações destrói a credibilidade.'
      }
    ]
  },
  {
    id: 'p2-m7',
    moduleNumber: 7,
    title: 'Como lidar com objeções',
    estimatedMinutes: 10,
    introduction:
      'Objeções como "Está caro", "Não tenho tempo" ou "Preciso de falar com a minha esposa/sócio" fazem parte natural das vendas. Aprender a lidar com elas com calma transforma recusas apressadas em acordos conscientes.',
    detailedExplanation: [
      'Uma objeção raramente é um ataque pessoal. Na maioria das vezes é apenas um pedido de mais clareza ou segurança.',
      'Siga o método A.C.E. para objeções: 1) Acolher ("Compreendo perfeitamente a sua preocupação"); 2) Clarificar com pergunta ("Quando diz caro, está a comparar com alguma outra opção ou é pelo valor total neste momento?"); 3) Esclarecer valor ou alternativa.',
      'Nunca discuta nem tente "vencer" uma discussão contra o cliente. Se ganhar a discussão, perde a venda.'
    ],
    practicalExamples: [
      {
        title: 'Contornar "Está muito caro" com classe',
        detail:
          '"Compreendo totalmente a atenção ao orçamento. Este valor inclui X, Y e Z para que não tenha custos ocultos depois. Se dividirmos em 2 parcelas ou começarmos pelo pacote essencial, ficaria mais confortável para si?"'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente diz "Não tenho tempo agora"',
        dialogueOrAction:
          '"Percebo que a rotina esteja corrida. Quantos minutos por dia teria disponíveis? Este método foi organizado exatamente para blocos de 15 minutos."'
      }
    ],
    commonErrors: [
      'Ficar na defensiva ou responder de forma ríspida.',
      'Dar desconto imediato antes de entender o motivo real da objeção.'
    ],
    howToFixErrors: [
      'Respire fundo e valide a preocupação do cliente antes de responder.',
      'Faça uma pergunta de esclarecimento para descobrir a raiz da objeção.'
    ],
    practicalExercise: {
      prompt:
        'Aplique o método A.C.E. (Acolher, Clarificar, Esclarecer) por escrito à objeção: "Vou pensar e depois falo consigo."',
      guidance:
        'Evite pressão; mostre disponibilidade e procure perceber qual a dúvida real.'
    },
    dailyTask:
      'Treine duas respostas calmas no módulo PRO AI por voz simulando objeções de preço e tempo.',
    quiz: [
      {
        id: 'p2-m7-q1',
        question: 'Qual é o primeiro passo ao ouvir uma objeção como "está caro"?',
        options: [
          'Provar imediatamente que o cliente está errado.',
          'Acolher a preocupação com respeito e perguntar para entender o que pesa na decisão.',
          'Cortar o preço pela metade no mesmo segundo.'
        ],
        correctIndex: 1,
        explanation:
          'Acolher e perguntar reduz a tensão e revela se a questão é orçamento, comparação ou falta de clareza.'
      }
    ]
  },
  {
    id: 'p2-m8',
    moduleNumber: 8,
    title: 'Como transmitir confiança',
    estimatedMinutes: 8,
    introduction:
      'Sem confiança não existe venda honesta. Os clientes compram de quem transmite seriedade, consistência e respeito — tanto no atendimento presencial como no digital.',
    detailedExplanation: [
      'A confiança é construída por pequenos sinais: pontualidade nas respostas, escrita cuidada sem erros grosseiros, clareza nas condições de entrega e cumprimento rigoroso do que foi combinado.',
      'Não prometa prazos impossíveis só para fechar hoje. É muito melhor prometer entrega em 3 dias e entregar em 2 do que prometer para amanhã e atrasar.',
      'Mostrar casos reais verificáveis (sem inventar testemunhos falsos) e explicar claramente como funciona o suporte pós-venda também transmite segurança imediata.'
    ],
    practicalExamples: [
      {
        title: 'Sinais simples de profissionalismo',
        detail:
          'Confirmar por escrito o resumo do pedido, prazo exato e contacto direto de apoio antes de o cliente efetuar o pagamento.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente compra pela primeira vez online e tem receio',
        dialogueOrAction:
          'Envie identificação profissional clara, explique o processo passo a passo de confirmação (por exemplo, recibo imediato por e-mail numa plataforma segura) e mantenha-se disponível após o pagamento.'
      }
    ],
    commonErrors: [
      'Usar perfis incompletos, linguagem demasiado informal ou prometer coisas que não controla.',
      'Desaparecer logo após o cliente fazer o pagamento.'
    ],
    howToFixErrors: [
      'Cumpra cada pequeno compromisso (se disse que ligava às 15h, ligue às 15h).',
      'Envie sempre confirmação educada após o pagamento explicando os próximos passos.'
    ],
    practicalExercise: {
      prompt:
        'Liste 4 ações concretas que pode adotar hoje para que um cliente que nunca o viu sinta confiança ao falar consigo.',
      guidance:
        'Pense em postura, clareza de informações, cumprimento de horários e pós-venda.'
    },
    dailyTask:
      'Reveja a sua apresentação escrita (foto, nome completo, descrição e contacto) para garantir que transmite seriedade imediata.',
    quiz: [
      {
        id: 'p2-m8-q1',
        question: 'Qual atitude fortalece mais a confiança a longo prazo?',
        options: [
          'Prometer entrega no mesmo dia mesmo sabendo que vai demorar uma semana.',
          'Ser transparente com prazos reais, confirmar tudo por escrito e acompanhar após a compra.',
          'Criar depoimentos fictícios para impressionar.'
        ],
        correctIndex: 1,
        explanation:
          'Cumprir exatamente o que se promete é a base da reputação profissional.'
      }
    ]
  },
  {
    id: 'p2-m9',
    moduleNumber: 9,
    title: 'Como conduzir uma conversa até à compra',
    estimatedMinutes: 10,
    introduction:
      'Muitos vendedores fazem um ótimo atendimento, explicam tudo bem, mas têm receio de dar o passo final: convidar o cliente para fechar a compra. Conduzir é guiar com naturalidade.',
    detailedExplanation: [
      'Uma conversa comercial organizada tem quatro fases claras: 1) Acolhimento; 2) Diagnóstico; 3) Apresentação de valor; 4) Fecho natural.',
      'Se o cliente já tirou todas as dúvidas e confirmou que a solução resolve o problema dele, o vendedor deve tomar a iniciativa educada de propor o próximo passo.',
      'Em vez de "E então, vai querer?", use perguntas de condução prática: "Prefere iniciar ainda hoje ou amanhã de manhã?" ou "Envio-lhe os dados de pagamento por aqui para reservarmos a sua vaga?"'
    ],
    practicalExamples: [
      {
        title: 'Transição suave para o fecho',
        detail:
          '"Como confirmámos que precisa do projeto pronto até sexta-feira, o ideal é darmos início hoje. Posso enviar-lhe agora o resumo final e o link seguro para avançarmos?"'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Conversa está a andar às voltas sem decisão',
        dialogueOrAction:
          'Resuma os pontos acordados e faça um convite claro e direto à decisão, respeitando o direito do cliente de dizer sim ou não.'
      }
    ],
    commonErrors: [
      'Esperar passivamente que o cliente peça para pagar.',
      'Pressionar com agressividade quando o cliente ainda tem dúvidas por responder.'
    ],
    howToFixErrors: [
      'Confirme sempre antes do fecho: "Ficou alguma dúvida sobre o que está incluído?"',
      'Depois da confirmação, apresente o passo de pagamento de forma simples e direta.'
    ],
    practicalExercise: {
      prompt:
        'Escreva 2 frases diferentes de fecho natural e educado adaptadas ao seu negócio ou serviço.',
      guidance:
        'Devem soar profissionais, claras e sem pressão desagradável.'
    },
    dailyTask:
      'Numa conversa ou simulação de hoje, pratique fazer o convite claro para o passo seguinte em vez de terminar com "qualquer coisa diga".',
    quiz: [
      {
        id: 'p2-m9-q1',
        question: 'Quando é o momento certo para propor o fecho da venda?',
        options: [
          'Antes mesmo de saber o que o cliente precisa.',
          'Após o diagnóstico, apresentação de valor e esclarecimento das dúvidas principais.',
          'Apenas se o cliente implorar para pagar.'
        ],
        correctIndex: 1,
        explanation:
          'Quando o cliente compreendeu o valor e não tem dúvidas pendentes, o convite para fechar é natural e útil.'
      }
    ]
  },
  {
    id: 'p2-m10',
    moduleNumber: 10,
    title: 'Plano prático para conquistar a primeira venda',
    estimatedMinutes: 10,
    introduction:
      'Para encerrar o Pilar 2, vamos juntar tudo num plano diário de execução durante 7 dias. Conquistar a primeira venda depende de consistência estruturada, não de sorte.',
    detailedExplanation: [
      'Durante os próximos 7 dias, aplique este ciclo diário simples: 30 minutos para preparar/abordar 5 potenciais clientes com perfil certo; 30 minutos para responder dúvidas com diagnóstico e acompanhamento; 15 minutos para rever onde cada conversa parou.',
      'Ao registar cada contacto numa folha simples ou caderno, percebe rapidamente padrões: que frases geram mais respostas, quais as objeções repetidas e como melhorar a cada dia.',
      'Ao conquistar a primeira venda, cuide excelentemente da entrega e peça feedback verdadeiro ao cliente — esse primeiro cliente satisfeito abrirá caminho para muitos outros.'
    ],
    practicalExamples: [
      {
        title: 'Rotina de 7 dias para destravar resultados',
        detail:
          'Dia 1-2: Afinar oferta e lista de 20 contactos. Dia 3-5: Abordagens personalizadas e diagnóstico. Dia 6-7: Acompanhamento educado e fechos conscientes.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Primeira venda fechada com sucesso',
        dialogueOrAction:
          'Agradeça com profissionalismo, confirme os detalhes de entrega por escrito e acompanhe o cliente após receber o produto ou serviço.'
      }
    ],
    commonErrors: [
      'Fazer muito num único dia e parar nos cinco dias seguintes.',
      'Esquecer-se do cliente logo após a primeira compra.'
    ],
    howToFixErrors: [
      'Mantenha um ritmo diário sustentável (mesmo 45 minutos focados por dia).',
      'Registe todas as lições aprendidas para entrar no Pilar 3 preparado para escalar.'
    ],
    practicalExercise: {
      prompt:
        'Defina o seu plano pessoal de 7 dias: horário diário que vai reservar para vender, meta de abordagens diárias e oferta exata que vai apresentar.',
      guidance:
        'Escolha um horário realista que consiga cumprir sem falhar.'
    },
    dailyTask:
      'Execute hoje o Dia 1 do seu plano e registe os primeiros 5 contactos iniciados.',
    quiz: [
      {
        id: 'p2-m10-q1',
        question: 'Qual é o fator decisivo num plano de 7 dias para conquistar a primeira venda?',
        options: [
          'Fazer 100 mensagens iguais num minuto e desistir no dia seguinte.',
          'Execução diária consistente com abordagem personalizada, diagnóstico e acompanhamento.',
          'Esperar que os clientes apareçam sem nenhuma ação comercial.'
        ],
        correctIndex: 1,
        explanation:
          'Consistência diária com melhoria contínua gera previsibilidade e resultados reais.'
      }
    ]
  }
];
