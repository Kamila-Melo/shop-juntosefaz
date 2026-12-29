export interface Product {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
  imagem: string; // emoji usado como imagem provisória
  estoque: number;
}

export interface CartItem extends Product {
  quantity: number;
}
