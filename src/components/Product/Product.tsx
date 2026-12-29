import { products } from "../../data/products";
import type { Product } from "../../types/cart";
import { useCart } from "../../contexts/CartContext";
import "./Product.css";

export default function Product() {
  const { addItem } = useCart();

  return (
    <div className="product">
      {products.map((product: Product) => (
        <div key={product.id} className="product-card">
          <img
            className="product-image"
            src={product.image}
            alt={product.name}
          />
          <h2 className="product-name">{product.name}</h2>
          <p className="product-description">{product.description}</p>
          <p className="product-price">
            {product.price.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </p>
          {product.stock > 0 ? (
            <button className="product-button" onClick={() => addItem(product)}>
              Adicionar ao carrinho
            </button>
          ) : (
            <button className="product-button disabled-button" disabled>
              Esgotado
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
