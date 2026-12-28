import { produtos, type Produto } from "./../../data/products";
import "./Product.css";

export default function Product() {
  return (
    <div className="product">
      {produtos.map((produto: Produto) => (
        <div key={produto.id} className="product-card">
          <span className="product-image">{produto.imagem}</span>
          <h2 className="product-name">{produto.nome}</h2>
          <p className="product-description">{produto.descricao}</p>
          <p className="product-price">R$ {produto.preco.toFixed(2)}</p>
          <button className="product-button">Comprar</button>
        </div>
      ))}
    </div>
  );
}
