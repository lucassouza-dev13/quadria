type SeedChapter = {
  number: number;
  title: string;
  pages?: string[];
};

type SeedStory = {
  slug: string;
  title: string;
  author: string;
  categorySlug: string;
  coverUrl: string;
  synopsis: string;
  status: "ongoing" | "completed";
  chapters: SeedChapter[];
};

type SeedCategory = {
  name: string;
  slug: string;
};

export const categories: SeedCategory[] = [
  { name: "Fantasia", slug: "fantasia" },
  { name: "Ficção científica", slug: "ficcao-cientifica" },
  { name: "Ação", slug: "acao" },
  { name: "Romance", slug: "romance" },
  { name: "Aventura", slug: "aventura" },
];

export const stories: SeedStory[] = [
  {
    slug: "sombras-do-abismo",
    title: "Sombras do Abismo",
    author: "Akira Santos",
    categorySlug: "fantasia",
    coverUrl: "/covers/sombras-do-abismo.png",
    synopsis:
      "Em um mundo dominado por criaturas das sombras, um jovem guerreiro descobre que seu destino está ligado ao poder que ameaça destruir tudo ao seu redor.",
    status: "ongoing",
    chapters: [
      { number: 1, title: "O Despertar" },
      { number: 2, title: "Ecos da Escuridão" },
      { number: 3, title: "O Primeiro Confronto" },
    ],
  },
  {
    slug: "alem-das-estrelas",
    title: "Além das Estrelas",
    author: "Marina Costa",
    categorySlug: "ficcao-cientifica",
    coverUrl: "/covers/alem-das-estrelas.png",
    synopsis:
      "Durante uma missão espacial, uma jovem exploradora encontra sinais de uma civilização desconhecida e embarca em uma jornada que pode mudar o futuro da humanidade.",
    status: "ongoing",
    chapters: [
      { number: 1, title: "Partida" },
      { number: 2, title: "Sinais do Desconhecido" },
    ],
  },
  {
    slug: "lua-carmesim",
    title: "Lua Carmesim",
    author: "Rafael Oliveira",
    categorySlug: "acao",
    coverUrl: "/covers/lua-carmesim.png",
    synopsis:
      "Sob uma lua vermelha, um guerreiro enfrenta inimigos sobrenaturais enquanto tenta descobrir a origem de uma antiga maldição.",
    status: "ongoing",
    chapters: [
      { number: 1, title: "A Lua Vermelha" },
      { number: 2, title: "O Caçador" },
      { number: 3, title: "Sangue e Honra" },
    ],
  },
  {
    slug: "coracoes-em-neon",
    title: "Corações em Neon",
    author: "Yuna Martins",
    categorySlug: "romance",
    coverUrl: "/covers/coracoes-em-neon.png",
    synopsis:
      "Em uma cidade iluminada por neon, dois jovens de mundos diferentes descobrem que alguns encontros podem transformar suas vidas.",
    status: "ongoing",
    chapters: [
      { number: 1, title: "Um Encontro Inesperado" },
      { number: 2, title: "Entre Luzes e Sentimentos" },
    ],
  },
  {
    slug: "o-ultimo-ronin",
    title: "O Último Ronin",
    author: "Kenji Almeida",
    categorySlug: "aventura",
    coverUrl: "/covers/o-ultimo-ronin.png",
    synopsis:
      "Após perder seu mestre, um samurai errante atravessa terras perigosas em busca de respostas, enquanto enfrenta os fantasmas de seu passado.",
    status: "completed",
    chapters: [
      {
        number: 1,
        title: "O Caminho Solitário",
        pages: [
          "/chapters/o-ultimo-ronin/capitulo-1/01.webp",
          "/chapters/o-ultimo-ronin/capitulo-1/02.webp",
          "/chapters/o-ultimo-ronin/capitulo-1/03.webp",
          "/chapters/o-ultimo-ronin/capitulo-1/04.webp",
          "/chapters/o-ultimo-ronin/capitulo-1/05.webp",
        ],
      },
      { number: 2, title: "Sombras do Passado" },
      { number: 3, title: "A Última Batalha" },
    ],
  },
];