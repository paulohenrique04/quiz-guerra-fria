const data = [
  {
    question: "Qual foi o período aproximado da Guerra Fria?",
    options: [
      "1914-1945",
      "1950-1990",
      "1945-1989",
      "1939-1945"
    ],
    answer: "1945-1989",
    tip: "Começou após a Segunda Guerra Mundial e terminou com a queda do Muro de Berlim."
  },
  {
    question: "Quais foram as duas superpotências que lideraram os blocos opostos na Guerra Fria?",
    options: [
      "Estados Unidos e União Soviética",
      "China e Japão",
      "Alemanha e França",
      "Reino Unido e Itália"
    ],
    answer: "Estados Unidos e União Soviética",
    tip: "Uma era capitalista e a outra comunista."
  },
  {
    question: "O que significava a expressão 'Cortina de Ferro'?",
    options: [
      "Uma barreira militar na fronteira sino-soviética",
      "A divisão ideológica e física entre Europa Oriental e Ocidental",
      "O sistema de defesa antiaérea soviético",
      "A fronteira entre as Coreias do Norte e do Sul"
    ],
    answer: "A divisão ideológica e física entre Europa Oriental e Ocidental",
    tip: "Termo popularizado por Winston Churchill em um discurso de 1946."
  },
  {
    question: "Qual foi o plano de recuperação econômica europeia financiado pelos EUA após a Segunda Guerra?",
    options: [
      "Doutrina Truman",
      "New Deal",
      "Projeto Manhattan",
      "Plano Marshall"
    ],
    answer: "Plano Marshall",
    tip: "Nomeado em homenagem ao Secretário de Estado americano George Marshall."
  },
  {
    question: "Qual crise resultou em um bloqueio terrestre a Berlim Ocidental em 1948?",
    options: [
      "Bloqueio de Berlim",
      "Crise dos Mísseis",
      "Revolução Húngara",
      "Guerra da Coreia"
    ],
    answer: "Bloqueio de Berlim",
    tip: "Os soviéticos tentaram forçar o abandono ocidental da cidade."
  },
  {
    question: "Como foi conhecida a ponte aérea que abasteceu Berlim Ocidental durante o bloqueio?",
    options: [
      "Ponte Aérea de Berlim",
      "Operação Vittles",
      "Air Lift Freedom",
      "Berlin Airlift"
    ],
    answer: "Ponte Aérea de Berlim",
    tip: "Durou quase um ano e transportou mais de 2 milhões de toneladas de suprimentos."
  },
  {
    question: "Qual organização militar foi criada em 1949 como aliança defensiva do bloco ocidental?",
    options: [
      "Pacto de Varsóvia",
      "ONU",
      "OTAN",
      "CEI"
    ],
    answer: "OTAN",
    tip: "Sigla para Organização do Tratado do Atlântico Norte."
  },
  {
    question: "Qual conflito (1950-1953) foi um dos primeiros embates indiretos da Guerra Fria?",
    options: [
      "Guerra do Vietnã",
      "Guerra da Coreia",
      "Revolução Cubana",
      "Guerra do Afeganistão"
    ],
    answer: "Guerra da Coreia",
    tip: "Terminou com a divisão da península coreana no paralelo 38."
  },
  {
    question: "O que foi a 'Doutrina Truman'?",
    options: [
      "Política de contenção ao comunismo",
      "Plano de reconstrução da Europa",
      "Estratégia nuclear americana",
      "Acordo de desarmamento"
    ],
    answer: "Política de contenção ao comunismo",
    tip: "Anunciada pelo presidente Harry Truman em 1947."
  },
  {
    question: "Qual evento em 1962 quase levou a um conflito nuclear direto entre EUA e URSS?",
    options: [
      "Construção do Muro de Berlim",
      "Guerra do Vietnã",
      "Revolução Húngara",
      "Crise dos Mísseis de Cuba"
    ],
    answer: "Crise dos Mísseis de Cuba",
    tip: "Envolveu a instalação de mísseis soviéticos em Cuba."
  },
  {
    question: "Qual foi a resposta soviética à OTAN?",
    options: [
      "Pacto de Varsóvia",
      "KGB",
      "Comecon",
      "Doutrina Brejnev"
    ],
    answer: "Pacto de Varsóvia",
    tip: "Aliança militar dos países do bloco oriental criada em 1955."
  },
  {
    question: "Qual presidente americano é associado à política de 'Détente' (distensão) na década de 1970?",
    options: [
      "John F. Kennedy",
      "Ronald Reagan",
      "Richard Nixon",
      "Jimmy Carter"
    ],
    answer: "Richard Nixon",
    tip: "Visitou Moscou e assinou acordos de limitação de armas estratégicas."
  },
  {
    question: "O que foi a 'Corrida Espacial'?",
    options: [
      "Corrida armamentista nuclear",
      "Disputa por bases militares no Ártico",
      "Competição esportiva durante as Olimpíadas",
      "Competição entre EUA e URSS pela supremacia no espaço",
    ],
    answer: "Competição entre EUA e URSS pela supremacia no espaço",
    tip: "Incluiu o primeiro satélite, o primeiro homem no espaço e a chegada à Lua."
  },
  {
    question: "Qual líder soviético implementou as políticas da Glasnost e Perestroika?",
    options: [
      "Nikita Khrushchev",
      "Mikhail Gorbachev",
      "Leonid Brezhnev",
      "Joseph Stalin"
    ],
    answer: "Mikhail Gorbachev",
    tip: "Seu governo foi o último da União Soviética."
  },
  {
    question: "Quando o Muro de Berlim foi derrubado?",
    options: [
      "1989",
      "1985",
      "1991",
      "1979"
    ],
    answer: "1989",
    tip: "Evento simbólico do fim da Guerra Fria."
  },
  {
    question: "O que foi a 'Doutrina Brejnev'?",
    options: [
      "Política de coexistência pacífica",
      "Estratégia de expansão comunista",
      "Plano econômico para o bloco oriental",
      "Doutrina da soberania limitada dos países do bloco socialista"
    ],
    answer: "Doutrina da soberania limitada dos países do bloco socialista",
    tip: "Justificava a intervenção soviética em outros países socialistas."
  },
  {
    question: "Qual foi o principal órgão de inteligência da União Soviética?",
    options: [
      "CIA",
      "KGB",
      "Stasi",
      "FSB"
    ],
    answer: "KGB",
    tip: "Sigla para Comitê de Segurança do Estado."
  },
  {
    question: "O que significava a política de 'containment' (contenção) dos EUA?",
    options: [
      "Conter o poderio nuclear soviético",
      "Controlar a influência chinesa",
      "Impedir a expansão do comunismo",
      "Limitar o armamento convencional"
    ],
    answer: "Impedir a expansão do comunismo",
    tip: "Formulada pelo diplomata George F. Kennan."
  },
  {
    question: "Qual evento em 1956 mostrou a resistência contra o domínio soviético no bloco oriental?",
    options: [
      "Primavera de Praga",
      "Revolta da Alemanha Oriental",
      "Revolução Húngara",
      "Protestos na Polônia"
    ],
    answer: "Revolução Húngara",
    tip: "Foi esmagada por tanques soviéticos."
  },
  {
    question: "Em que ano a União Soviética foi formalmente dissolvida?",
    options: [
      "1991",
      "1989",
      "1990",
      "1985"
    ],
    answer: "1991",
    tip: "Marcou o fim oficial da Guerra Fria."
  }
];

export default data;