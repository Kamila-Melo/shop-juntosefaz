import { type Product } from "../types/cart";
import passadeira from "../assets/passadeira-600.jpg";
import papaiNoel from "../assets/papai-noel-porta-600.jpg";
import smurf from "../assets/smurf-600.jpg";
import sousplat from "../assets/sousplat-rosa-600.jpg";
import sousplats from "../assets/sousplats-rosa-600.jpg";
import chaveiro from "../assets/mini-polvo-600.jpg";
import bolsa from "../assets/bolsa-transversal-600.jpg";
import tapete from "../assets/tapete-banheiro-600.jpg";

export const products: Product[] = [
  {
    id: 1,
    name: "Sousplat de crochê redondo",
    description:
      "Sousplat feito à mão em fio de algodão, ideal para mesa posta.",
    price: 45.0,
    category: "Mesa posta",
    image: sousplat,
    stock: 12,
  },
  {
    id: 2,
    name: "Passadeira de crochê zigzag",
    description:
      "Caminho de mesa em zigzag marrom, mostarda e cru, com borlas nas pontas.",
    price: 280.0,
    category: "Mesa posta",
    image: passadeira,
    stock: 2,
  },
  {
    id: 3,
    name: "Mini polvo amigurumi chaveiro",
    description:
      "Polvinho de amigurumi para chaveiro ou mochila, feito sob encomenda.",
    price: 28.0,
    category: "Amigurumi",
    image: chaveiro,
    stock: 0,
  },
  {
    id: 4,
    name: "Enfeite de porta de Natal",
    description:
      "Papai Noel de crochê com barba volumosa para pendurar na porta.",
    price: 85.0,
    category: "Natal",
    image: papaiNoel,
    stock: 5,
  },
  {
    id: 5,
    name: "Kit 4 sousplats de crochê",
    description:
      "Conjunto com quatro sousplats redondos para mesa de quatro lugares.",
    price: 160.0,
    category: "Mesa posta",
    image: sousplats,
    stock: 6,
  },
  {
    id: 6,
    name: "Amigurumi personalizado",
    description:
      "Personagem ou bichinho feito sob encomenda a partir de uma foto.",
    price: 120.0,
    category: "Amigurumi",
    image: smurf,
    stock: 3,
  },
  {
    id: 7,
    name: "Tapete de crochê para banheiro",
    description:
      "Tapete antiderrapante feito à mão em fio de malha, várias cores.",
    price: 65.0,
    category: "Casa",
    image: tapete,
    stock: 8,
  },
  {
    id: 8,
    name: "Bolsa de crochê transversal",
    description:
      "Bolsa artesanal com alça regulável e forro interno, feita sob encomenda.",
    price: 140.0,
    category: "Acessórios",
    image: bolsa,
    stock: 4,
  },
];
