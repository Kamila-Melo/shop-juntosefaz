import { useCart } from "../../contexts/CartContext";
import CloseIcon from "@mui/icons-material/Close";
import "./Cart.css";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Cart({ onClose = () => {} }) {
  const { items, totalItems, subtotal, removeItem, updateQuantity, clearCart } =
    useCart();
  const location = useLocation();

  const handleClose = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLDivElement).id === "modal") onClose();
  };

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const onCheckout = () => {
    onClose();
  };

  return (
    <div>
      <div id="modal" className="modal" onClick={handleClose}>
        <div className="container-modal">
          <div className="close">
            <button
              type="button"
              className="button-close"
              aria-label="Fechar"
              onClick={onClose}
            >
              <CloseIcon fontSize="large" />
            </button>
          </div>
          {items.length > 0 && (
            <div className="shopping-info">
              <span>Itens no carrinho: {totalItems}</span>
              <span>
                Valor total:{" "}
                {subtotal.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </span>
            </div>
          )}
          {items.length === 0 && (
            <div className="empty-cart">
              <p>Seu carrinho está vazio.</p>
              <Link to="/" className="button-empty-cart" onClick={onClose}>
                Ver produtos
              </Link>
            </div>
          )}
          <div className="shopping">
            {items.map((item, index) => {
              return (
                <div className="shopping-item" key={item.id}>
                  <p>
                    {item.name}
                    <br />
                    {item.price.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </p>
                  <div className="quantity">
                    <button
                      className="button-quantity"
                      aria-label="Diminuir quantidade"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button
                      className="button-quantity"
                      aria-label="Aumentar quantidade"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="button-remove"
                    onClick={() => removeItem(item.id)}
                  >
                    Remover
                  </button>
                </div>
              );
            })}
          </div>
          {items.length > 0 && (
            <div className="buttons-cart">
              <Link
                to="/checkout"
                className="button-checkout"
                onClick={(event) => {
                  if (location.pathname === "/checkout") event.preventDefault();
                  onCheckout();
                }}
              >
                Finalizar Compra
              </Link>
              <button onClick={clearCart} className="button-clear">
                Limpar carrinho
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
