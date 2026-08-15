export type Product = {
  slug: string;
  name: string;
  eyebrow: string;
  line: "Construir" | "Equilibrar" | "Imaginar";
  age: string;
  pieceCount: string;
  description: string;
  longDescription: string;
  prompt: string;
  skills: string[];
  waysToPlay: string[];
  tone: string;
  crop: string;
};

export const products: Product[] = [
  {
    slug: "arcos-do-mundo",
    name: "Arcos do Mundo",
    eyebrow: "Um caminho nunca é só um caminho",
    line: "Construir",
    age: "3+ anos",
    pieceCount: "12 peças",
    description:
      "Arcos, pontes e túneis para erguer cidades, inventar percursos e começar tudo outra vez.",
    longDescription:
      "Uma coleção de formas abertas que muda junto com a imaginação. Hoje, uma cidade. Amanhã, uma floresta, uma garagem ou uma criatura que ainda não tem nome.",
    prompt: "O que mais pode nascer daqui?",
    skills: ["Coordenação", "Imaginação", "Noção espacial"],
    waysToPlay: [
      "Empilhe do maior para o menor.",
      "Crie um túnel para um brinquedo favorito.",
      "Invente uma construção que fique de pé com apenas três peças.",
    ],
    tone: "coral",
    crop: "72% 58%",
  },
  {
    slug: "bichos-de-pe",
    name: "Bichos de Pé",
    eyebrow: "Equilíbrio também pode virar história",
    line: "Equilibrar",
    age: "3+ anos",
    pieceCount: "8 peças",
    description:
      "Bichos e bases para testar equilíbrio, criar personagens e descobrir novos jeitos de ficar de pé.",
    longDescription:
      "Personagens de formas simples convidam a criança a equilibrar, combinar e contar histórias sem roteiro pronto. Cada tentativa abre uma nova possibilidade.",
    prompt: "Quantos bichos cabem nessa aventura?",
    skills: ["Precisão", "Paciência", "Narrativa"],
    waysToPlay: [
      "Monte uma torre de bichos.",
      "Conte uma história usando apenas três personagens.",
      "Descubra qual peça se equilibra de mais maneiras.",
    ],
    tone: "lilac",
    crop: "42% 52%",
  },
  {
    slug: "cidade-inventada",
    name: "Cidade Inventada",
    eyebrow: "Toda casa começa com uma pergunta",
    line: "Imaginar",
    age: "4+ anos",
    pieceCount: "24 peças",
    description:
      "Um pequeno universo modular de casas, torres, árvores e caminhos para montar sem mapa.",
    longDescription:
      "Uma cidade que não vem pronta — cresce a partir das escolhas de quem brinca. As peças se combinam em escalas e histórias diferentes, sozinhas ou em família.",
    prompt: "Quem mora na cidade que você inventou?",
    skills: ["Planejamento", "Criatividade", "Cooperação"],
    waysToPlay: [
      "Construa uma cidade sem duas casas iguais.",
      "Crie caminhos entre todos os lugares.",
      "Cada pessoa da família acrescenta uma peça por vez.",
    ],
    tone: "blue",
    crop: "86% 50%",
  },
  {
    slug: "trilha-curiosa",
    name: "Trilha Curiosa",
    eyebrow: "Uma pista para muitas descobertas",
    line: "Construir",
    age: "3+ anos",
    pieceCount: "16 peças",
    description:
      "Rampas, curvas e apoios que transformam o chão em laboratório de movimento.",
    longDescription:
      "A criança monta, testa e muda o percurso para observar o que acontece. Uma brincadeira aberta que acolhe hipóteses, surpresas e novas tentativas.",
    prompt: "O que muda quando a pista fica mais alta?",
    skills: ["Causa e efeito", "Autonomia", "Persistência"],
    waysToPlay: [
      "Faça dois caminhos chegarem ao mesmo lugar.",
      "Experimente alturas diferentes.",
      "Desenhe no papel a pista antes de montar.",
    ],
    tone: "teal",
    crop: "66% 78%",
  },
  {
    slug: "casa-que-cresce",
    name: "Casa que Cresce",
    eyebrow: "Cabe uma família inteira de ideias",
    line: "Imaginar",
    age: "4+ anos",
    pieceCount: "18 peças",
    description:
      "Paredes, telhados e aberturas para construir casas de todos os tamanhos e histórias.",
    longDescription:
      "Arquitetura em pequena escala para imaginar ambientes, relações e rotinas. Cada montagem nasce de um jeito e pode crescer com outras peças da Lurê.",
    prompt: "Como seria uma casa feita para brincar?",
    skills: ["Expressão", "Noção espacial", "Vínculo"],
    waysToPlay: [
      "Construa uma casa para um personagem querido.",
      "Crie um cômodo que ainda não existe.",
      "Monte uma casa em dupla, sem combinar antes.",
    ],
    tone: "yellow",
    crop: "80% 22%",
  },
  {
    slug: "pecas-soltas",
    name: "Peças Soltas",
    eyebrow: "Nenhuma resposta pronta. Todas as possibilidades.",
    line: "Equilibrar",
    age: "3+ anos",
    pieceCount: "20 peças",
    description:
      "Formas essenciais para misturar, ordenar, equilibrar e transformar em qualquer coisa.",
    longDescription:
      "Um conjunto de formas livres pensado para acompanhar diferentes fases do brincar. As peças não dizem o que são — deixam essa parte para a criança.",
    prompt: "O que esta peça escolheu ser hoje?",
    skills: ["Autonomia", "Classificação", "Pensamento aberto"],
    waysToPlay: [
      "Separe por cor, forma ou uma regra inventada.",
      "Faça uma composição que ocupe pouco espaço.",
      "Transforme a mesma peça em três coisas diferentes.",
    ],
    tone: "natural",
    crop: "23% 76%",
  },
];

export const productLines = ["Todos", "Construir", "Equilibrar", "Imaginar"] as const;

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function whatsappUrl(message: string) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
