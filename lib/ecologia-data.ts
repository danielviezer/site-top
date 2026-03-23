export interface StudyTopic {
  id: string;
  title: string;
  icon: string;
  summary: string;
  content: string;
  macete: string;
  example?: string;
}

export interface Flashcard {
  id: number;
  front: string;
  back: string;
  category: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: { letter: string; text: string }[];
  correctAnswer: string;
}

export const studyTopics: StudyTopic[] = [
  {
    id: "introducao",
    title: "O que e Ecologia?",
    icon: "leaf",
    summary: "Ecologia estuda como os seres vivos interagem entre si e com o ambiente",
    content: "Imagina um mega encontro de carros: Ecologia seria como os carros interagem entre si e com a pista. Estuda as relacoes dos seres vivos (bioticos) com os fatores do ambiente (abioticos como luz, agua, temperatura).",
    macete: "Ecologia = relacao dos seres vivos com o ambiente",
    example: "Um carro precisa da pista, do combustivel e de outros carros para formar um evento completo!"
  },
  {
    id: "niveis",
    title: "Niveis de Organizacao",
    icon: "layers",
    summary: "Da especie ate a biosfera - como tudo se organiza",
    content: "Especie: mesmo modelo (so Gol). Populacao: varios Gols no mesmo lugar. Comunidade: varios tipos de carro juntos (Gol + Civic + BMW). Ecossistema: carros + pista + clima. Bioma: varios encontros parecidos no Brasil. Biosfera: TODOS os eventos do mundo!",
    macete: "EPOCEBB - Especie, Populacao, Comunidade, Ecossistema, Bioma, Biosfera",
    example: "Encontro de Gol = Populacao | Salao do Automovel = Comunidade"
  },
  {
    id: "cadeia",
    title: "Cadeia Alimentar",
    icon: "link",
    summary: "Sequencia linear de quem come quem",
    content: "E como a fila do combustivel! Produtor (posto de combustivel) fornece energia. Consumidores sao os carros que usam essa energia. Sequencia: milho -> gafanhoto -> sapo -> cobra -> gaviao.",
    macete: "Produtor = faz energia | Consumidor = so usa",
    example: "Produtor = Posto | Consumidor Primario = Carro popular | Consumidor Secundario = SUV"
  },
  {
    id: "teia",
    title: "Teia Alimentar",
    icon: "network",
    summary: "Varias cadeias alimentares interligadas",
    content: "Nao e so uma fila reta! Um animal pode comer varios outros. E tipo o transito de cidade grande - tudo conectado de forma complexa.",
    macete: "Cadeia = linha reta | Teia = transito de cidade grande (baguncado)",
    example: "O sapo come gafanhoto E mosquito. A cobra come sapo E rato."
  },
  {
    id: "decompositores",
    title: "Decompositores",
    icon: "recycle",
    summary: "Reciclam nutrientes - mecanicos da natureza",
    content: "Fungos e bacterias sao os mecanicos da natureza! Limpam tudo e reciclam as pecas (nutrientes) para serem usadas novamente.",
    macete: "Decompositores = limpeza e reciclagem",
    example: "Quando um carro e sucateado, as pecas boas sao reaproveitadas!"
  },
  {
    id: "ciclo-agua",
    title: "Ciclo da Agua",
    icon: "droplet",
    summary: "Evaporacao, nuvem, chuva, solo",
    content: "A agua evapora com o sol, vira nuvem, chove e volta pro solo. Ciclo infinito que mantem a vida!",
    macete: "Sol esquenta -> Evapora -> Nuvem -> Chove -> Repete",
    example: "E como o sistema de arrefecimento do carro - a agua circula sempre!"
  },
  {
    id: "ciclo-carbono",
    title: "Ciclo do Carbono",
    icon: "wind",
    summary: "CO2 circula entre seres vivos e ambiente",
    content: "Pensa na fumaca do carro! O carbono entra na planta pela fotossintese, vai pros animais quando comem as plantas, e volta pro ar pela respiracao e decomposicao.",
    macete: "Carbono = poluicao / CO2 - entra pela planta, sai pela respiracao",
    example: "Fumaca do escapamento = carbono voltando pro ar"
  },
  {
    id: "nitrogenio",
    title: "Ciclo do Nitrogenio",
    icon: "atom",
    summary: "Peca importante do motor da vida",
    content: "Nitrogenio e essencial para formar proteinas e DNA. O segredo: DEPENDE DE BACTERIAS para ser fixado e transformado!",
    macete: "Nitrogenio = bacteria resolve! Cai muito em prova!",
    example: "Bacterias nas raizes de leguminosas fixam o nitrogenio do ar"
  },
  {
    id: "fosforo",
    title: "Ciclo do Fosforo",
    icon: "mountain",
    summary: "Vem das rochas - NAO vai pro ar",
    content: "O fosforo vem das rochas e NAO passa pela atmosfera. E diferente dos outros ciclos!",
    macete: "Fosforo = chao/rocha (NUNCA ar) - muito importante!",
    example: "Pensa no chassi do carro - vem do mineral, nao do ar"
  },
  {
    id: "piramides",
    title: "Piramides Ecologicas",
    icon: "triangle",
    summary: "Energia sempre diminui subindo os niveis",
    content: "Energia: sempre diminui a cada nivel (so desce, nunca sobe). Biomassa e Numeros: podem inverter, principalmente na agua!",
    macete: "Energia so desce, nunca sobe! Biomassa pode inverter.",
    example: "10% da energia passa de um nivel pro outro - o resto vira calor"
  },
  {
    id: "relacoes-harmonicas",
    title: "Relacoes Harmonicas",
    icon: "heart",
    summary: "Ninguem se da mal - paz no transito",
    content: "Mutualismo: os dois ganham (tipo Uber - motorista e passageiro ganham). Comensalismo: um ganha, outro nem liga (carona gratuita).",
    macete: "Harmonica = paz - todo mundo de boa",
    example: "Mutualismo = abelha e flor | Comensalismo = peixe-piloto e tubarao"
  },
  {
    id: "relacoes-desarmonicas",
    title: "Relacoes Desarmonicas",
    icon: "swords",
    summary: "Alguem perde - treta no transito",
    content: "Predatismo: mata pra comer. Parasitismo: suga aos poucos (tipo juros abusivos). Competicao: disputa por recursos. Amensalismo: prejudica sem querer.",
    macete: "Desarmonica = treta - alguem se da mal",
    example: "Predatismo = leao e zebra | Parasitismo = carrapato | Competicao = dois carros querendo a mesma vaga"
  },
  {
    id: "habitat-nicho",
    title: "Habitat e Nicho",
    icon: "map",
    summary: "Onde mora vs o que faz",
    content: "Habitat e o ENDERECO - onde o ser vivo mora. Nicho e a PROFISSAO - o que ele faz no ecossistema, como se alimenta, quando esta ativo.",
    macete: "Habitat = endereco | Nicho = profissao",
    example: "Habitat do leao = savana | Nicho = predador de topo, ativo durante o dia"
  }
];

export const flashcards: Flashcard[] = [
  { id: 1, front: "O que a Ecologia estuda?", back: "Relacoes dos seres vivos entre si e com o ambiente", category: "conceitos" },
  { id: 2, front: "Qual a sequencia dos niveis de organizacao?", back: "EPOCEBB: Especie > Populacao > Comunidade > Ecossistema > Bioma > Biosfera", category: "niveis" },
  { id: 3, front: "O que e Populacao?", back: "Individuos da MESMA especie no mesmo lugar", category: "niveis" },
  { id: 4, front: "O que e Comunidade?", back: "Especies DIFERENTES no mesmo local", category: "niveis" },
  { id: 5, front: "O que e Ecossistema?", back: "Comunidade + fatores abioticos (clima, solo, agua)", category: "niveis" },
  { id: 6, front: "Qual a diferenca entre Cadeia e Teia alimentar?", back: "Cadeia = linha reta | Teia = varias cadeias interligadas (transito)", category: "energia" },
  { id: 7, front: "O que sao Produtores?", back: "Seres que fazem fotossintese e PRODUZEM energia", category: "energia" },
  { id: 8, front: "O que sao Decompositores?", back: "Fungos e bacterias que reciclam nutrientes", category: "energia" },
  { id: 9, front: "O que acontece com a energia na piramide ecologica?", back: "Sempre DIMINUI a cada nivel - so desce, nunca sobe!", category: "piramides" },
  { id: 10, front: "O ciclo do Nitrogenio depende de que?", back: "BACTERIAS! Elas fixam o nitrogenio do ar", category: "ciclos" },
  { id: 11, front: "Qual ciclo NAO passa pelo ar?", back: "FOSFORO - vem das rochas, nunca vai pro ar", category: "ciclos" },
  { id: 12, front: "O que e Habitat?", back: "ENDERECO - onde o ser vivo mora", category: "conceitos" },
  { id: 13, front: "O que e Nicho ecologico?", back: "PROFISSAO - funcao do ser vivo no ambiente", category: "conceitos" },
  { id: 14, front: "O que e Mutualismo?", back: "Relacao onde os DOIS ganham (ex: abelha e flor)", category: "relacoes" },
  { id: 15, front: "O que e Predatismo?", back: "Um MATA o outro para se alimentar", category: "relacoes" },
  { id: 16, front: "O que e Parasitismo?", back: "Um SUGA o outro aos poucos (ex: carrapato)", category: "relacoes" },
  { id: 17, front: "O que e Competicao?", back: "DISPUTA por recursos (comida, espaco, parceiro)", category: "relacoes" },
  { id: 18, front: "O que e Comensalismo?", back: "Um ganha, outro NEM LIGA (ex: peixe-piloto e tubarao)", category: "relacoes" },
  { id: 19, front: "Como o carbono entra nas plantas?", back: "Pela FOTOSSINTESE (absorve CO2)", category: "ciclos" },
  { id: 20, front: "O que e um fator ABIOTICO?", back: "Fatores sem vida: luz, agua, temperatura, solo", category: "conceitos" }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Ecologia estuda:",
    options: [
      { letter: "A", text: "Apenas os animais" },
      { letter: "B", text: "Apenas plantas" },
      { letter: "C", text: "Relacoes dos seres vivos entre si e com o ambiente" },
      { letter: "D", text: "Apenas o solo" }
    ],
    correctAnswer: "C"
  },
  {
    id: 2,
    question: "Um fator abiotico e:",
    options: [
      { letter: "A", text: "Fungos" },
      { letter: "B", text: "Bacterias" },
      { letter: "C", text: "Luz solar" },
      { letter: "D", text: "Animais" }
    ],
    correctAnswer: "C"
  },
  {
    id: 3,
    question: "Populacao e:",
    options: [
      { letter: "A", text: "Varias especies diferentes" },
      { letter: "B", text: "Mesma especie no mesmo local" },
      { letter: "C", text: "Todo o planeta" },
      { letter: "D", text: "So plantas" }
    ],
    correctAnswer: "B"
  },
  {
    id: 4,
    question: "Comunidade e:",
    options: [
      { letter: "A", text: "Uma especie so" },
      { letter: "B", text: "Seres vivos + ambiente" },
      { letter: "C", text: "Especies diferentes no mesmo local" },
      { letter: "D", text: "So animais" }
    ],
    correctAnswer: "C"
  },
  {
    id: 5,
    question: "Ecossistema e:",
    options: [
      { letter: "A", text: "So seres vivos" },
      { letter: "B", text: "Comunidade + fatores abioticos" },
      { letter: "C", text: "Apenas plantas" },
      { letter: "D", text: "Apenas agua" }
    ],
    correctAnswer: "B"
  },
  {
    id: 6,
    question: "Biosfera e:",
    options: [
      { letter: "A", text: "Um bioma" },
      { letter: "B", text: "Todo o conjunto de ecossistemas da Terra" },
      { letter: "C", text: "So florestas" },
      { letter: "D", text: "So oceanos" }
    ],
    correctAnswer: "B"
  },
  {
    id: 7,
    question: "Produtores sao:",
    options: [
      { letter: "A", text: "Animais carnivoros" },
      { letter: "B", text: "Fungos" },
      { letter: "C", text: "Seres que fazem fotossintese" },
      { letter: "D", text: "Parasitas" }
    ],
    correctAnswer: "C"
  },
  {
    id: 8,
    question: "Decompositores sao importantes porque:",
    options: [
      { letter: "A", text: "Produzem energia" },
      { letter: "B", text: "Matam animais" },
      { letter: "C", text: "Reciclam nutrientes" },
      { letter: "D", text: "Fazem fotossintese" }
    ],
    correctAnswer: "C"
  },
  {
    id: 9,
    question: "Na cadeia alimentar, quem vem depois do produtor?",
    options: [
      { letter: "A", text: "Decompositor" },
      { letter: "B", text: "Consumidor primario" },
      { letter: "C", text: "Consumidor terciario" },
      { letter: "D", text: "Predador topo" }
    ],
    correctAnswer: "B"
  },
  {
    id: 10,
    question: "Teia alimentar e:",
    options: [
      { letter: "A", text: "Uma cadeia unica" },
      { letter: "B", text: "Varias cadeias interligadas" },
      { letter: "C", text: "Apenas plantas" },
      { letter: "D", text: "So decompositores" }
    ],
    correctAnswer: "B"
  },
  {
    id: 11,
    question: "Energia na piramide ecologica:",
    options: [
      { letter: "A", text: "Aumenta" },
      { letter: "B", text: "Diminui a cada nivel" },
      { letter: "C", text: "Nao muda" },
      { letter: "D", text: "Some totalmente no topo" }
    ],
    correctAnswer: "B"
  },
  {
    id: 12,
    question: "O ciclo da agua envolve:",
    options: [
      { letter: "A", text: "Respiracao" },
      { letter: "B", text: "Evaporacao e chuva" },
      { letter: "C", text: "Fotossintese" },
      { letter: "D", text: "Predacao" }
    ],
    correctAnswer: "B"
  },
  {
    id: 13,
    question: "O carbono entra nas plantas por:",
    options: [
      { letter: "A", text: "Respiracao" },
      { letter: "B", text: "Fotossintese" },
      { letter: "C", text: "Decomposicao" },
      { letter: "D", text: "Evaporacao" }
    ],
    correctAnswer: "B"
  },
  {
    id: 14,
    question: "Nitrogenio e importante para formar:",
    options: [
      { letter: "A", text: "Acucar" },
      { letter: "B", text: "Proteinas e DNA" },
      { letter: "C", text: "Agua" },
      { letter: "D", text: "Sal" }
    ],
    correctAnswer: "B"
  },
  {
    id: 15,
    question: "O fosforo vem principalmente:",
    options: [
      { letter: "A", text: "Do ar" },
      { letter: "B", text: "Das rochas" },
      { letter: "C", text: "Da chuva" },
      { letter: "D", text: "Dos animais" }
    ],
    correctAnswer: "B"
  },
  {
    id: 16,
    question: "Habitat e:",
    options: [
      { letter: "A", text: "O que o animal come" },
      { letter: "B", text: "Onde o ser vivo vive" },
      { letter: "C", text: "A funcao dele" },
      { letter: "D", text: "Sua cadeia alimentar" }
    ],
    correctAnswer: "B"
  },
  {
    id: 17,
    question: "Nicho ecologico e:",
    options: [
      { letter: "A", text: "Onde vive" },
      { letter: "B", text: "Funcao do ser vivo no ambiente" },
      { letter: "C", text: "Tipo de solo" },
      { letter: "D", text: "Clima" }
    ],
    correctAnswer: "B"
  },
  {
    id: 18,
    question: "Mutualismo e:",
    options: [
      { letter: "A", text: "Um mata o outro" },
      { letter: "B", text: "Um se prejudica" },
      { letter: "C", text: "Ambos se beneficiam" },
      { letter: "D", text: "Ninguem interage" }
    ],
    correctAnswer: "C"
  },
  {
    id: 19,
    question: "Predatismo e:",
    options: [
      { letter: "A", text: "Cooperacao" },
      { letter: "B", text: "Um organismo mata outro para se alimentar" },
      { letter: "C", text: "Nenhuma interacao" },
      { letter: "D", text: "Plantas crescendo" }
    ],
    correctAnswer: "B"
  },
  {
    id: 20,
    question: "Competicao e:",
    options: [
      { letter: "A", text: "Ajuda mutua" },
      { letter: "B", text: "Disputa por recursos" },
      { letter: "C", text: "Fotossintese" },
      { letter: "D", text: "Decomposicao" }
    ],
    correctAnswer: "B"
  }
];
