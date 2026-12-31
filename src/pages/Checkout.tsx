import { useCart } from "../contexts/CartContext";
import { useState } from "react";
import "./Checkout.css";
import { formatPrice } from "../utils/formatPrice";
import { processPayment } from "../services/payment";
import { Link, useNavigate } from "react-router-dom";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const descontoPix = subtotal * 0.05;
  const totalPix = subtotal - descontoPix;

  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");
  const [paymentState, setPaymentState] = useState<
    "parado" | "processando" | "sucesso" | "erro"
  >("parado");

  const total = paymentMethod === "pix" ? totalPix : subtotal;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPaymentState("processando");
    try {
      await processPayment(total);
      setPaymentState("sucesso");
      clearCart();
      navigate("/sucesso");
    } catch {
      setPaymentState("erro");
    }
  }

  return (
    <div className="checkout-container">
      <h1 className="checkout-title">Finalizar Compra</h1>
      <p className="checkout-description">
        Quase lá! Preencha seus dados para concluir seu pedido.
      </p>
      <div className="checkout-content">
        {items.length === 0 ? (
          <div className="empty-checkout">
            <p>Seu carrinho está vazio.</p>
            <Link to="/" className="empty-checkout-button">
              Ver produtos
            </Link>
          </div>
        ) : (
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2 className="form-section-title">
              <span className="form-section-number">1</span> Seus dados
            </h2>
            <div className="form-group">
              <label htmlFor="name">Nome completo</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Ex.: Maria Clara Souza"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="seuemail@exemplo.com"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="address">Endereço</label>
              <input
                type="text"
                id="address"
                name="address"
                placeholder="Rua, número, complemento (opcional)"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="city">Cidade</label>
              <input
                type="text"
                id="city"
                name="city"
                placeholder="Ex.: Ipatinga"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="cep">CEP</label>
              <input
                type="text"
                id="cep"
                name="cep"
                placeholder="00000-000"
                inputMode="numeric"
                pattern="[0-9]{5}-?[0-9]{3}"
                title="Digite um CEP válido, com 8 dígitos"
                required
              />
            </div>
            <h2 className="form-section-title">
              <span className="form-section-number">2</span> Forma de
              Pagamento{" "}
            </h2>
            <div className="form-group">
              <label htmlFor="payment-method">
                Selecione o método de pagamento:
              </label>
              <div className="payment-options">
                <button
                  type="button"
                  className={
                    paymentMethod === "pix"
                      ? "payment-card selected"
                      : "payment-card"
                  }
                  onClick={() => setPaymentMethod("pix")}
                >
                  <span className="payment-title">Pix</span>
                  <span className="payment-info">Aprovação imediata</span>
                  <span className="payment-badge">5% OFF no Pix</span>
                  {paymentMethod === "pix" && (
                    <span className="payment-check">✓</span>
                  )}
                </button>

                <button
                  type="button"
                  className={
                    paymentMethod === "card"
                      ? "payment-card selected"
                      : "payment-card"
                  }
                  onClick={() => setPaymentMethod("card")}
                >
                  <span className="payment-title">Cartão de crédito</span>
                  <span className="payment-info">Em até 3x sem juros</span>
                  {paymentMethod === "card" && (
                    <span className="payment-check">✓</span>
                  )}
                </button>
              </div>

              {paymentMethod === "pix" && (
                <p className="payment-note">
                  Pagamento Pix aprovado na demonstração.
                </p>
              )}
            </div>
            {paymentMethod === "card" && (
              <div className="card-fields">
                <div className="form-group">
                  <label htmlFor="cardNumber">Número do cartão</label>
                  <input
                    id="cardNumber"
                    placeholder="4242 4242 4242 4242"
                    inputMode="numeric"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cardName">Nome impresso no cartão</label>
                  <input
                    id="cardName"
                    placeholder="Ex.: MARIA C SOUZA"
                    required
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="cardExpiry">Validade</label>
                    <input id="cardExpiry" placeholder="12/30" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cardCvv">CVV</label>
                    <input
                      id="cardCvv"
                      placeholder="123"
                      inputMode="numeric"
                      required
                    />
                  </div>
                </div>
                <p className="payment-note">
                  Demonstração: nenhum dado de cartão é enviado ou armazenado.
                </p>
              </div>
            )}
            <button
              type="submit"
              className={
                subtotal > 0 ? "btn-submit" : "btn-submit disabled-button"
              }
              disabled={subtotal === 0 || paymentState === "processando"}
            >
              {paymentState === "processando" ? "Processando..." : "Pagar"}
            </button>
          </form>
        )}
        {items.length > 0 && (
          <div className="order-summary">
            <h2 className="resum-title">Resumo do Pedido</h2>
            <div className="resum-content">
              {items.map((item, index) => {
                return (
                  <div className="resum-item" key={item.id}>
                    <img
                      className="resum-image"
                      src={item.image}
                      alt={item.name}
                    />
                    <p className="resum-text">
                      {item.name}
                      <br />
                      {item.quantity} × {formatPrice(item.price)} ={" "}
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="info-price">
              <div className="group-price">
                <p className="price-text">Subtotal:</p>
                <span className="price-value">{formatPrice(subtotal)}</span>
              </div>
              <div className="group-price">
                <p className="price-text">Frete: </p>
                <span className="price-delivery">
                  <LocalShippingIcon /> Grátis
                </span>
              </div>
              {paymentMethod === "pix" && (
                <div className="group-price">
                  <p className="price-text">Desconto no Pix: </p>
                  <span className="discount-pix">
                    - {formatPrice(descontoPix)}
                  </span>
                </div>
              )}
              <div className="group-price total">
                <p className="price-text">Total:</p>
                <span className="price-total">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
