export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string; // emoji usado como imagem provisória
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}
