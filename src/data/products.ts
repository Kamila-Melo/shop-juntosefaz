export interface Produto {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
  imagem: string; // emoji usado como imagem provisória
  estoque: number;
}

export const produtos: Produto[] = [
  {
    id: 1,
    nome: "Sousplat de crochê redondo",
    descricao: "Sousplat feito à mão em fio de algodão, ideal para mesa posta.",
    preco: 45.0,
    categoria: "Mesa posta",
    imagem: "🧶",
    estoque: 12,
  },
  {
    id: 2,
    nome: "Passadeira de crochê zigzag",
    descricao:
      "Caminho de mesa em zigzag marrom, mostarda e cru, com borlas nas pontas.",
    preco: 280.0,
    categoria: "Mesa posta",
    imagem: "🧵",
    estoque: 2,
  },
  {
    id: 3,
    nome: "Mini polvo amigurumi chaveiro",
    descricao:
      "Polvinho de amigurumi para chaveiro ou mochila, feito sob encomenda.",
    preco: 28.0,
    categoria: "Amigurumi",
    imagem: "🐙",
    estoque: 20,
  },
  {
    id: 4,
    nome: "Enfeite de porta de Natal",
    descricao:
      "Papai Noel de crochê com barba volumosa para pendurar na porta.",
    preco: 85.0,
    categoria: "Natal",
    imagem: "🎅",
    estoque: 5,
  },
  {
    id: 5,
    nome: "Kit 4 sousplats de crochê",
    descricao:
      "Conjunto com quatro sousplats redondos para mesa de quatro lugares.",
    preco: 160.0,
    categoria: "Mesa posta",
    imagem: "🍽️",
    estoque: 6,
  },
  {
    id: 6,
    nome: "Amigurumi personalizado",
    descricao:
      "Personagem ou bichinho feito sob encomenda a partir de uma foto.",
    preco: 120.0,
    categoria: "Amigurumi",
    imagem: "🧸",
    estoque: 3,
  },
  {
    id: 7,
    nome: "Tapete de crochê para banheiro",
    descricao:
      "Tapete antiderrapante feito à mão em fio de malha, várias cores.",
    preco: 65.0,
    categoria: "Casa",
    imagem: "🛁",
    estoque: 8,
  },
  {
    id: 8,
    nome: "Bolsa de crochê transversal",
    descricao:
      "Bolsa artesanal com alça regulável e forro interno, feita sob encomenda.",
    preco: 140.0,
    categoria: "Acessórios",
    imagem: "👜",
    estoque: 4,
  },
];
