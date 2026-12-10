import { AcademyLesson } from './types';

export const PILLAR_1_MODULES: AcademyLesson[] = [
  {
    id: 'p1-m1',
    moduleNumber: 1,
    title: 'Introdução ao mundo das vendas',
    estimatedMinutes: 8,
    introduction:
      'Bem-vindo à sua primeira aula na Academia PRO NA VENDA. Antes de aprender técnicas avançadas, precisa de compreender o papel real das vendas na economia e na vida profissional: vender não é empurrar nada a ninguém, é ajudar pessoas certas a resolver problemas reais.',
    detailedExplanation: [
      'Muitas pessoas entram no mundo comercial com receio de parecerem insistentes ou inconvenientes. Esse medo nasce de uma visão distorcida do que é vender, criada por abordagens agressivas e promessas exageradas.',
      'Na prática profissional, vender é um processo organizado de comunicação, escuta e solução de problemas. Sempre que um cliente precisa de algo — seja um curso de formação, um serviço de design, um produto físico ou uma consultoria — alguém precisa de lhe mostrar o caminho seguro até essa solução.',
      'Também é fundamental saber distinguir negócios legítimos de esquemas enganosos. Vendas verdadeiras baseiam-se em valor real, entrega clara e transparência. Desconfie sempre de propostas que prometem ganhos imediatos sem trabalho, sem produto real ou sem clientes reais.'
    ],
    practicalExamples: [
      {
        title: 'Venda consultiva num serviço local',
        detail:
          'Um técnico de informática não vende apenas "formatação". Ele escuta o cliente que precisa de trabalhar sem perder documentos, explica o plano de cópia de segurança e garante tranquilidade.'
      },
      {
        title: 'Venda de produto educativo digital',
        detail:
          'Um criador que aloja um curso prático numa plataforma como a Tutora ou recebe pagamentos pela EscalPay explica exatamente o que o aluno vai aprender, quem beneficia do conteúdo e qual é o suporte incluído, sem promessas irreais.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Primeiro contacto com um conhecido que precisa do seu serviço',
        dialogueOrAction:
          'Em vez de enviar logo o preço: "Vi que estás a abrir o teu espaço esta semana. Como estás a organizar a captação de clientes locais?"'
      },
      {
        scenario: 'Identificar uma proposta enganosa no mercado',
        dialogueOrAction:
          'Se alguém lhe prometer "ganhar dinheiro automático hoje sem vender nada nem prestar serviço", reconheça o sinal de alerta e afaste-se: toda a venda honesta gera valor real para quem compra.'
      }
    ],
    commonErrors: [
      'Acreditar que saber vender é um "dom natural" reservado a pessoas extrovertidas.',
      'Tentar convencer toda a gente a comprar, mesmo quem não precisa do produto.',
      'Cair em discursos de dinheiro fácil em vez de aprender fundamentos comerciais sólidos.'
    ],
    howToFixErrors: [
      'Trate vendas como uma competência treinável, com método e prática diária.',
      'Comece cada conversa com o objetivo de perceber se realmente pode ajudar aquela pessoa.',
      'Baseie a sua reputação em clareza, entrega verdadeira e respeito pelo dinheiro do cliente.'
    ],
    practicalExercise: {
      prompt:
        'Escreva em 3 a 4 linhas qual o problema real que o seu produto, serviço ou futura oferta resolve na vida do cliente.',
      guidance:
        'Evite descrever apenas características técnicas; concentre-se na transformação prática ou alívio que o comprador ganha.'
    },
    dailyTask:
      'Observe 3 anúncios ou conversas comerciais hoje e anote qual deles realmente explica um problema do cliente em vez de apenas pedir dinheiro.',
    quiz: [
      {
        id: 'p1-m1-q1',
        question: 'Qual é a base de uma venda profissional e honesta?',
        options: [
          'Insistir até o cliente ceder para fechar rápido.',
          'Ajudar o cliente certo a resolver uma necessidade real com transparência.',
          'Fazer promessas de retorno financeiro garantido para chamar atenção.'
        ],
        correctIndex: 1,
        explanation:
          'Vender profissionalmente é resolver problemas reais com clareza e ética, construindo confiança duradoura.'
      },
      {
        id: 'p1-m1-q2',
        question: 'Qual é um sinal claro de golpe ou prática enganosa a evitar?',
        options: [
          'Explicar prazos, preço e funcionamento antes do pagamento.',
          'Prometer ganhos rápidos sem esforço, sem produto real e sem entrega clara.',
          'Fazer perguntas ao cliente antes de apresentar uma proposta.'
        ],
        correctIndex: 1,
        explanation:
          'Promessas de ganho fácil sem entrega real são sinais típicos de fraude e destroem a credibilidade.'
      }
    ]
  },
  {
    id: 'p1-m2',
    moduleNumber: 2,
    title: 'O verdadeiro significado de vender',
    estimatedMinutes: 8,
    introduction:
      'Muitos iniciantes confundem vender com falar muito ou decorar frases prontas. Nesta aula vai descobrir que a essência de vender está na troca justa de valor: o cliente troca um valor financeiro por uma solução que vale ainda mais para a sua realidade.',
    detailedExplanation: [
      'Quando uma venda acontece de forma saudável, ambos os lados ganham. O comprador resolve uma dor, economiza tempo ou adquire uma capacidade; o vendedor é remunerado de forma justa pelo seu trabalho e competência.',
      'Se sentir vergonha de cobrar pelo que faz, transmitirá insegurança ao cliente. Quando tem certeza da qualidade do que entrega, apresentar o preço torna-se natural.',
      'Vender significa assumir responsabilidade pelo acompanhamento do comprador até que ele tome uma decisão consciente — seja "sim" ou "não".'
    ],
    practicalExamples: [
      {
        title: 'Mudança de perspetiva sobre o preço',
        detail:
          'Uma aula particular de inglês de 25 euros pode parecer cara isoladamente, mas para um profissional que precisa de passar numa entrevista internacional, representa acesso a uma oportunidade de carreira.'
      },
      {
        title: 'Transparência quando o produto não serve',
        detail:
          'Um vendedor íntegro diz: "Pelo que me explicou, este serviço não é o ideal para a sua fase atual. Recomendo começar por esta alternativa mais simples." Isso gera respeito imediato.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente hesita ao ouvir o valor do serviço',
        dialogueOrAction:
          'Em vez de baixar o preço por medo: "Compreendo que queira avaliar o investimento. O que mais pesa na sua decisão neste momento: o prazo, a forma de pagamento ou confirmar se o serviço resolve o seu caso?"'
      }
    ],
    commonErrors: [
      'Pedir desculpa ao dizer o preço ou baixar o valor antes mesmo de o cliente questionar.',
      'Focar apenas na comissão ou lucro imediato e esquecer o resultado do comprador.'
    ],
    howToFixErrors: [
      'Liste os benefícios concretos da sua oferta antes de falar com qualquer cliente para ganhar segurança.',
      'Comunique preço com voz tranquila e direta, seguido do que está incluído.'
    ],
    practicalExercise: {
      prompt:
        'Liste 3 razões pelas quais o cliente ganha mais do que o dinheiro que investe ao comprar consigo.',
      guidance:
        'Pense em tempo poupado, erros evitados, qualidade de vida ou resultados práticos.'
    },
    dailyTask:
      'Pratique dizer em voz alta o preço da sua oferta (ou de um serviço de exemplo) sem justificações defensivas e com postura serena.',
    quiz: [
      {
        id: 'p1-m2-q1',
        question: 'O que define uma troca comercial saudável?',
        options: [
          'Apenas o vendedor sai a ganhar com a transação.',
          'O cliente recebe um valor real superior ao esforço financeiro e o vendedor é remunerado com justiça.',
          'O vendedor esconde limitações do produto para acelerar o pagamento.'
        ],
        correctIndex: 1,
        explanation:
          'A venda sustentável acontece quando o cliente percebe valor genuíno e fica satisfeito após a compra.'
      },
      {
        id: 'p1-m2-q2',
        question: 'Como deve agir quando percebe que o seu produto não serve ao cliente?',
        options: [
          'Vender mesmo assim para cumprir meta.',
          'Ser honesto, explicar o motivo e não forçar uma compra inadequada.',
          'Mudar a descrição do produto na hora sem cumprir o prometido.'
        ],
        correctIndex: 1,
        explanation:
          'A honestidade protege a sua reputação e gera recomendações futuras.'
      }
    ]
  },
  {
    id: 'p1-m3',
    moduleNumber: 3,
    title: 'Diferença entre divulgar e vender',
    estimatedMinutes: 9,
    introduction:
      '"Não basta divulgar. É preciso saber vender." Esta frase resume um dos maiores bloqueios de quem começa: publicar fotos, links ou anúncios todos os dias e estranhar porque ninguém compra.',
    detailedExplanation: [
      'Divulgar é mostrar que existe. É colocar um cartaz, publicar nas redes sociais ou partilhar uma ligação de pagamento. Isso gera visibilidade, mas visibilidade sozinha raramente gera vendas.',
      'Vender é conduzir a pessoa interessada desde a curiosidade inicial até à decisão segura de compra. Exige diálogo, esclarecimento de dúvidas, prova de utilidade e um convite claro à ação.',
      'Imagine uma loja física: a montra divulga os artigos na rua, mas é o atendimento atento dentro da loja que ajuda o cliente a escolher o tamanho certo e a levar o produto.'
    ],
    practicalExamples: [
      {
        title: 'Apenas divulgar vs. Vender',
        detail:
          'Apenas divulgar: publicar "Curso disponível, clique no link". Vender: explicar que erro o curso resolve, mostrar um exemplo prático do conteúdo, responder a comentários e convidar quem tem interesse para tirar dúvidas.'
      },
      {
        title: 'Uso correto de páginas e plataformas',
        detail:
          'Mesmo ao utilizar páginas na Tutora ou ligações de pagamento na EscalPay, o vendedor precisa de guiar o cliente até lá com contexto, confiança e orientação clara.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Alguém comenta "Tenho interesse" numa publicação',
        dialogueOrAction:
          'Erro: responder apenas com um link frio. Forma profissional: "Olá! Com certeza. Para lhe indicar a melhor opção, procura aplicar isto a nível pessoal ou no seu negócio?"'
      }
    ],
    commonErrors: [
      'Publicar dezenas de vezes o mesmo catálogo sem nunca iniciar conversas reais.',
      'Culpar o algoritmo ou o mercado quando a falha está na ausência de atendimento e clareza.'
    ],
    howToFixErrors: [
      'Para cada conteúdo de divulgação, defina o próximo passo humano: responder mensagens, fazer perguntas de diagnóstico e orientar o fecho.',
      'Substitua "compre já" genérico por explicações claras do porquê e para quem a solução foi criada.'
    ],
    practicalExercise: {
      prompt:
        'Transforme uma frase genérica de divulgação ("Vendo bolos caseiros, encomende já") numa mensagem curta que vende valor e inicia conversa.',
      guidance:
        'Inclua para quem é ideal, um diferencial concreto e uma pergunta simples de abertura.'
    },
    dailyTask:
      'Revise a sua última publicação ou apresentação comercial e verifique se ela apenas mostra o produto ou se guia o cliente para uma conversa real.',
    quiz: [
      {
        id: 'p1-m3-q1',
        question: 'Qual é a principal diferença entre divulgar e vender?',
        options: [
          'Divulgar custa dinheiro e vender é gratuito.',
          'Divulgar dá visibilidade; vender conduz o interessado à decisão de compra com clareza e acompanhamento.',
          'Não existe diferença prática entre ambos.'
        ],
        correctIndex: 1,
        explanation:
          'Divulgação atrai atenção, enquanto a venda transforma interesse em decisão consciente.'
      },
      {
        id: 'p1-m3-q2',
        question: 'O que deve fazer logo que alguém comenta "preço?" ou "quero saber mais"?',
        options: [
          'Enviar apenas um link sem dizer olá.',
          'Cumprimentar, fazer uma pergunta curta de contexto e explicar o valor antes ou junto com o preço.',
          'Ignorar comentários e esperar que a pessoa descubra sozinha.'
        ],
        correctIndex: 1,
        explanation:
          'O contacto humano contextualizado aumenta drasticamente a confiança e a taxa de conversão.'
      }
    ]
  },
  {
    id: 'p1-m4',
    moduleNumber: 4,
    title: 'A mente do comprador',
    estimatedMinutes: 9,
    introduction:
      'Para vender bem, precisa de pensar primeiro como comprador e só depois como vendedor. Toda a pessoa que compra passa por um processo mental de necessidade, dúvida, avaliação de risco e confiança.',
    detailedExplanation: [
      'As pessoas não compram por capricho na maioria das decisões conscientes; compram para resolver uma dor (evitar um problema) ou alcançar um desejo (melhorar uma área da vida ou trabalho).',
      'Ao mesmo tempo, todo o comprador tem receios invisíveis: "Será que isto funciona mesmo para mim?", "Vou perder o meu dinheiro?", "Esta pessoa é de confiança?".',
      'Quanto maior for a sensação de risco, mais o cliente adia a compra. O seu papel não é pressionar, mas reduzir o risco através de explicações simples, honestidade e clareza.'
    ],
    practicalExamples: [
      {
        title: 'Compra racional e emocional em equilíbrio',
        detail:
          'Quem contrata um curso profissional sente o desejo emocional de crescer na carreira, mas procura argumentos racionais (programa, carga horária, suporte e aplicação prática) para justificar a decisão.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente diz "Vou pensar e depois digo-lhe"',
        dialogueOrAction:
          'Na mente dele, algo ainda gera insegurança. Pergunte com respeito: "Sem problema algum. Para eu saber se falhei em explicar algum ponto, o que gostaria de confirmar antes de decidir?"'
      }
    ],
    commonErrors: [
      'Falar apenas daquilo que o vendedor acha bonito no produto, ignorando o que preocupa o cliente.',
      'Ignorar os medos legítimos de quem compra pela primeira vez pela internet.'
    ],
    howToFixErrors: [
      'Antecipe as dúvidas principais (como funciona a entrega, prazos, garantia e contacto de apoio).',
      'Use linguagem quotidiana do cliente em vez de termos complicados.'
    ],
    practicalExercise: {
      prompt:
        'Anote 3 medos ou dúvidas silenciosas que um cliente típico sente antes de comprar um serviço ou produto na sua área.',
      guidance:
        'Pense em dinheiro, tempo, confiança ou medo de não conseguir usar o que comprou.'
    },
    dailyTask:
      'Lembre-se da sua última compra importante e identifique o que lhe deu confiança para pagar naquele momento.',
    quiz: [
      {
        id: 'p1-m4-q1',
        question: 'Porque é que muitos clientes dizem "vou pensar" mesmo gostando da ideia?',
        options: [
          'Porque nunca querem comprar nada.',
          'Porque ainda sentem algum risco ou dúvida não respondida.',
          'Porque o vendedor falou pouco do próprio currículo.'
        ],
        correctIndex: 1,
        explanation:
          'Quando o risco percebido é maior que a clareza, o cérebro adia a decisão para se proteger.'
      },
      {
        id: 'p1-m4-q2',
        question: 'Como o vendedor reduz a insegurança do comprador?',
        options: [
          'Apressando o cliente com contagem decrescente falsa.',
          'Esclarecendo funcionamento, prazos, limites e suporte com transparência.',
          'Escondendo o preço até ao final.'
        ],
        correctIndex: 1,
        explanation:
          'Clareza e transparência diminuem o medo e facilitam decisões seguras.'
      }
    ]
  },
  {
    id: 'p1-m5',
    moduleNumber: 5,
    title: 'Identificação do público certo',
    estimatedMinutes: 8,
    introduction:
      'Quando tenta falar para "todo o mundo", a sua mensagem não toca ninguém. Identificar o público certo significa saber exatamente quem tem o problema que resolve e condições reais para comprar.',
    detailedExplanation: [
      'Vender um software de gestão para estudantes do ensino secundário é desperdício de energia. Vender o mesmo software para donos de pequenas lojas que perdem controlo de stock é altamente relevante.',
      'Definir o público certo envolve observar três pontos: qual a necessidade urgente da pessoa, o que ela já tentou fazer sem sucesso e onde ela costuma procurar soluções.',
      'Com o público definido, até uma conversa simples torna-se muito mais eficaz porque fala diretamente da realidade de quem ouve.'
    ],
    practicalExamples: [
      {
        title: 'Afinação de público numa oficina ou serviço',
        detail:
          'Em vez de anunciar "aulas de matemática para todos", focar em "preparação intensiva de matemática para alunos do 12.º ano que precisam de subir a nota para entrar na universidade".'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Vendedor recebe muitos curiosos sem perfil de compra',
        dialogueOrAction:
          'Rever a comunicação inicial para deixar claro a quem se destina o produto e qual o nível de investimento ou requisito mínimo.'
      }
    ],
    commonErrors: [
      'Ter medo de especificar o público por achar que vai perder clientes.',
      'Criar mensagens vagas que não despertam identificação imediata.'
    ],
    howToFixErrors: [
      'Descreva o seu cliente ideal numa ficha simples: idade aproximada, ocupação, problema principal e objetivo desejado.',
      'Ajuste o vocabulário das suas mensagens para refletir o dia a dia desse público.'
    ],
    practicalExercise: {
      prompt:
        'Defina o perfil de 1 cliente ideal para um produto à sua escolha: quem é, qual o maior problema que enfrenta e o que mais valoriza.',
      guidance:
        'Seja específico: profissão ou contexto de vida, dor concreta e resultado procurado.'
    },
    dailyTask:
      'Escolha um grupo específico de pessoas que realmente precisa do que pretende oferecer e liste 3 lugares (físicos ou digitais) onde essas pessoas estão.',
    quiz: [
      {
        id: 'p1-m5-q1',
        question: 'O que acontece quando tenta vender para "toda a gente" ao mesmo tempo?',
        options: [
          'A mensagem fica genérica e atrai muitos curiosos com baixa conversão.',
          'Vende mais rápido para todos os grupos.',
          'Não precisa de entender os problemas dos clientes.'
        ],
        correctIndex: 0,
        explanation:
          'Mensagens específicas geram identificação imediata com quem realmente precisa da solução.'
      }
    ]
  },
  {
    id: 'p1-m6',
    moduleNumber: 6,
    title: 'Como descobrir as necessidades dos clientes',
    estimatedMinutes: 10,
    introduction:
      'O melhor vendedor não é o que fala mais rápido, mas o que faz as perguntas certas e escuta com atenção. Descobrir a necessidade real evita apresentar argumentos errados.',
    detailedExplanation: [
      'Um médico nunca passa a receita antes de examinar o paciente. Na venda acontece exatamente o mesmo: fazer perguntas de diagnóstico antes de apresentar a solução mostra profissionalismo.',
      'As perguntas abertas ("Como faz isto hoje?", "O que tem sido mais difícil?") convidam o cliente a explicar a situação com as próprias palavras. Nessas palavras estão as razões exatas pelas quais ele comprará.',
      'Escutar ativamente significa não interromper e confirmar que compreendeu bem antes de sugerir qualquer produto.'
    ],
    practicalExamples: [
      {
        title: 'Perguntas de diagnóstico em ação',
        detail:
          'Numa loja de colchões: "Dorme de lado ou de costas? Costuma acordar com dores lombares ou sente calor durante a noite?" Com 2 perguntas, a recomendação torna-se exata.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente pergunta logo "Quanto custa?" no primeiro segundo',
        dialogueOrAction:
          '"Os nossos planos começam em X, dependendo do que precisa. Para não lhe indicar algo mais caro do que precisa, posso fazer-lhe duas perguntas rápidas sobre o seu objetivo?"'
      }
    ],
    commonErrors: [
      'Enviar um texto gigante de apresentação logo após o "olá".',
      'Assumir que sabe o que o cliente quer sem lhe perguntar.'
    ],
    howToFixErrors: [
      'Prepare 3 perguntas curtas e naturais para o início de qualquer atendimento.',
      'Resuma o que o cliente disse antes de apresentar o produto: "Se bem compreendi, o seu foco principal é..."'
    ],
    practicalExercise: {
      prompt:
        'Escreva 3 perguntas abertas que faria a um cliente interessado no seu produto ou serviço antes de apresentar o preço.',
      guidance:
        'Evite perguntas de "sim ou não"; comece com "Como", "O que" ou "Qual".'
    },
    dailyTask:
      'Na próxima conversa comercial ou atendimento de treino, faça pelo menos 2 perguntas antes de explicar a sua solução.',
    quiz: [
      {
        id: 'p1-m6-q1',
        question: 'Porque deve fazer perguntas antes de apresentar o produto?',
        options: [
          'Para atrasar a conversa.',
          'Para descobrir a necessidade real e apresentar apenas o que faz sentido para aquele cliente.',
          'Para testar se o cliente sabe falar sobre o assunto.'
        ],
        correctIndex: 1,
        explanation:
          'O diagnóstico garante que a oferta responda exatamente à dor do comprador.'
      }
    ]
  },
  {
    id: 'p1-m7',
    moduleNumber: 7,
    title: 'Como escolher um produto ou serviço',
    estimatedMinutes: 9,
    introduction:
      'Nem tudo o que parece popular é bom para vender. Escolher bem o produto ou serviço é metade do caminho para vender com orgulho, consistência e tranquilidade.',
    detailedExplanation: [
      'Antes de vender algo — seja um serviço seu, um produto físico ou uma formação digital — avalie três critérios essenciais: utilidade real, qualidade comprovada e clareza na entrega.',
      'Pergunte a si mesmo: "Eu recomendaria isto ao meu melhor amigo ou familiar?" Se a resposta for não, não venda. Vender algo em que não acredita desgasta a sua confiança e destrói o seu nome.',
      'Se optar por vender produtos ou cursos de terceiros através de plataformas reconhecidas (como a Tutora, por exemplo), verifique sempre o conteúdo completo, o suporte dado ao comprador e a política de garantia.'
    ],
    practicalExamples: [
      {
        title: 'Critérios práticos de escolha',
        detail:
          '1) Resolve um problema recorrente ou urgente? 2) Tem suporte verdadeiro após a compra? 3) O preço é coerente com a entrega?'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Escolher entre um produto de moda duvidosa e um serviço útil',
        dialogueOrAction:
          'Opte pelo serviço ou produto com procura contínua e benefícios verificáveis, mesmo que o ganho inicial pareça mais moderado: a constância vence picos passageiros.'
      }
    ],
    commonErrors: [
      'Escolher um produto apenas pelo valor da margem ou comissão sem verificar a qualidade.',
      'Mudar de produto toda a semana sem dar tempo para dominar o mercado.'
    ],
    howToFixErrors: [
      'Teste ou estude profundamente o produto escolhido antes de o oferecer.',
      'Foque-se numa única oferta principal até dominar todas as dúvidas e objeções sobre ela.'
    ],
    practicalExercise: {
      prompt:
        'Avalie um produto ou serviço que pretende vender respondendo: 1) Que problema resolve? 2) Quem precisa dele? 3) Como é entregue ao cliente?',
      guidance:
        'Respostas curtas e objetivas ajudam a validar se a escolha é sólida.'
    },
    dailyTask:
      'Escolha 1 produto ou serviço principal para focar os seus treinos ao longo desta semana.',
    quiz: [
      {
        id: 'p1-m7-q1',
        question: 'Qual é o critério ético número 1 ao escolher o que vender?',
        options: [
          'Ter a maior comissão possível, independentemente da qualidade.',
          'Ter qualidade real, resolver uma necessidade verdadeira e ser algo que recomendaria com consciência tranquila.',
          'Ter um nome difícil para parecer sofisticado.'
        ],
        correctIndex: 1,
        explanation:
          'Credibilidade constrói-se vendendo apenas soluções reais e úteis.'
      }
    ]
  },
  {
    id: 'p1-m8',
    moduleNumber: 8,
    title: 'Como construir uma oferta',
    estimatedMinutes: 9,
    introduction:
      'Produto é aquilo que entrega; oferta é a forma clara, atrativa e segura como apresenta essa solução ao comprador. Uma boa oferta responde a tudo o que o cliente precisa de saber para dizer sim.',
    detailedExplanation: [
      'Uma oferta profissional contém cinco elementos simples: o que o cliente recebe, para quem serve, qual o resultado esperado (realista e honesto), quanto custa e como funciona o suporte ou garantia.',
      'Não precisa de inventar bónus falsos nem inflacionar preços para depois fazer "descontos milagrosos". A transparência torna a oferta mais forte do que truques artificiais.',
      'Quando a oferta está bem organizada, o cliente compreende o valor sem esforço.'
    ],
    practicalExamples: [
      {
        title: 'Estrutura clara de oferta de serviço',
        detail:
          '"Gestão mensal de redes para clínicas dentárias: inclui 12 publicações educativas, resposta a mensagens iniciais e relatório mensal. Investimento: X€/mês, sem fidelização obrigatória."'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente não percebe o que está incluído no valor',
        dialogueOrAction:
          'Apresentar a oferta em 3 tópicos objetivos em vez de um parágrafo longo e confuso.'
      }
    ],
    commonErrors: [
      'Apresentar apenas o nome do produto e o preço, deixando o comprador adivinhar os benefícios.',
      'Usar descontos falsos ou prazos mentirosos de "só hoje" que se repetem todos os dias.'
    ],
    howToFixErrors: [
      'Escreva a sua oferta num bloco de 4 linhas: Problema -> Solução -> O que inclui -> Preço e próximo passo.',
      'Mantenha condições comerciais reais e honestas.'
    ],
    practicalExercise: {
      prompt:
        'Construa a sua oferta em 4 pontos: Público, Solução incluída, Benefício prático e Condição de pagamento.',
      guidance:
        'Use linguagem direta que qualquer pessoa entenda em 15 segundos.'
    },
    dailyTask:
      'Leia a sua oferta a um amigo ou colega e pergunte se ficou 100% claro o que está a vender e quanto custa.',
    quiz: [
      {
        id: 'p1-m8-q1',
        question: 'Qual a diferença entre produto e oferta?',
        options: [
          'São exatamente a mesma palavra.',
          'Produto é o item ou serviço em si; oferta é a apresentação completa do valor, condições, suporte e próximo passo.',
          'Oferta significa obrigatoriamente dar tudo de graça.'
        ],
        correctIndex: 1,
        explanation:
          'Uma boa oferta organiza o valor e remove dúvidas sobre como funciona a compra.'
      }
    ]
  },
  {
    id: 'p1-m9',
    moduleNumber: 9,
    title: 'Como abordar potenciais clientes',
    estimatedMinutes: 9,
    introduction:
      'A abordagem inicial determina se o potencial cliente continua a conversa ou ignora a mensagem. Uma boa abordagem é humana, breve, respeitosa e personalizada.',
    detailedExplanation: [
      'Ninguém gosta de receber mensagens longas copiadas e coladas que começam logo com "compre o meu produto". Esse tipo de abordagem invasiva fecha portas imediatamente.',
      'A abordagem profissional segue três passos: saudação natural, motivo claro e relevante do contacto (mostrando que prestou atenção àquela pessoa ou empresa) e uma pergunta leve para saber se faz sentido conversar.',
      'O objetivo da abordagem inicial não é fechar a venda no primeiro segundo, mas abrir um diálogo genuíno.'
    ],
    practicalExamples: [
      {
        title: 'Abordagem natural por mensagem',
        detail:
          '"Bom dia, João! Vi o trabalho da sua barbearia no bairro e gostei bastante da apresentação. Trabalho com agendamentos digitais para barbearias reduzirem faltas. Faz sentido trocar uma ideia rápida de 5 minutos esta semana?"'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'Cliente não responde à primeira mensagem',
        dialogueOrAction:
          'Aguarde 2 a 3 dias e envie um acompanhamento educado e breve, sem cobranças nem mensagens passivo-agressivas.'
      }
    ],
    commonErrors: [
      'Enviar áudios de 3 minutos sem pedir autorização prévia.',
      'Mandar links de venda logo na primeira mensagem para desconhecidos.'
    ],
    howToFixErrors: [
      'Mantenha a primeira mensagem com 2 a 4 linhas fáceis de ler no telemóvel.',
      'Mostre interesse genuíno pela realidade do cliente antes de falar de si.'
    ],
    practicalExercise: {
      prompt:
        'Redija uma mensagem de abordagem inicial de 3 linhas para um potencial cliente real ou fictício.',
      guidance:
        'Inclua saudação, contexto personalizado e uma pergunta de permissão leve.'
    },
    dailyTask:
      'Teste a clareza da sua mensagem lendo-a em voz alta: se parecer um robô a falar, reescreva como falaria num café.',
    quiz: [
      {
        id: 'p1-m9-q1',
        question: 'Qual é o objetivo principal da primeira abordagem a um potencial cliente?',
        options: [
          'Forçar o pagamento imediato na primeira mensagem.',
          'Despertar interesse legítimo e abrir uma conversa respeitosa.',
          'Enviar todo o catálogo em PDF com 30 páginas.'
        ],
        correctIndex: 1,
        explanation:
          'A primeira abordagem serve para abrir diálogo com relevância e educação.'
      }
    ]
  },
  {
    id: 'p1-m10',
    moduleNumber: 10,
    title: 'Preparação para conquistar a primeira venda',
    estimatedMinutes: 10,
    introduction:
      'Chegou ao fecho do Pilar 1! Agora que compreende a mente do comprador, o diagnóstico, a oferta e a abordagem, está pronto para organizar a sua rotina prática rumo à primeira venda.',
    detailedExplanation: [
      'Resultados em vendas vêm da união entre preparação e ação consistente. Esperar estar "100% perfeito" para começar é apenas uma forma disfarçada de adiamento.',
      'Para conquistar a primeira venda, precisa de ter preparados: 1) a sua oferta escrita com clareza; 2) o método de pagamento seguro pronto (seja transferência, terminal, EscalPay ou outro meio fiável); 3) uma lista de 10 potenciais clientes reais para abordar com educação.',
      'Cada "não" que receber não é fracasso pessoal — é informação valiosa para afinar o próximo contacto.'
    ],
    practicalExamples: [
      {
        title: 'Checklist antes do primeiro contacto comercial',
        detail:
          'Oferta em 4 linhas pronta · 3 perguntas de diagnóstico anotadas · Forma de pagamento testada · Horário diário reservado para falar com pessoas.'
      }
    ],
    realSalesSituations: [
      {
        scenario: 'O nervosismo antes de falar com o primeiro cliente',
        dialogueOrAction:
          'Lembre-se de que está apenas a iniciar uma conversa útil para verificar se pode ajudar. Respire fundo e foque-se em ouvir a outra pessoa.'
      }
    ],
    commonErrors: [
      'Consumir dezenas de aulas sem nunca falar com um único cliente real.',
      'Desanimar após as primeiras duas recusas.'
    ],
    howToFixErrors: [
      'Defina uma meta diária pequena e alcançável: conversar com 3 potenciais clientes por dia.',
      'Registe o que funcionou e o que gerou dúvida em cada conversa.'
    ],
    practicalExercise: {
      prompt:
        'Crie o seu plano de arranque: indique que produto/serviço vai oferecer, a quem e quantos contactos vai iniciar esta semana.',
      guidance:
        'Comprometa-se com números realistas que consiga cumprir com qualidade.'
    },
    dailyTask:
      'Revise os seus apontamentos do Pilar 1 e prepare a sua lista inicial de 5 a 10 pessoas ou negócios que realmente beneficiariam da sua oferta.',
    quiz: [
      {
        id: 'p1-m10-q1',
        question: 'O que transforma conhecimento em vendas reais após terminar a preparação inicial?',
        options: [
          'Continuar apenas a ler teorias durante meses sem abordar ninguém.',
          'Ter a oferta clara, método de pagamento pronto e iniciar conversas consistentes com potenciais clientes.',
          'Copiar mensagens aleatórias e enviar para milhares de desconhecidos.'
        ],
        correctIndex: 1,
        explanation:
          'Preparação estruturada unida a contactos reais diários conduz naturalmente à primeira venda.'
      }
    ]
  }
];
