import { useState } from "react";
import Cart from "../Cart/Cart";
import { useCart } from "../../contexts/CartContext";
import "./Header.css";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Logo from "../../assets/logo.png";
import { Link } from "react-router-dom";

export default function Header() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const { totalItems } = useCart();

  function modalVisible() {
    setIsModalVisible(true);
  }

  return (
    <div>
      <header className="header">
        <div className="logo-container">
          <Link to="/" aria-label="Linhas & Lendas, voltar para a loja">
            <img src={Logo} alt="Logo" className="logo" />
          </Link>
        </div>
        <div>
          <ShoppingCartIcon
            onClick={modalVisible}
            sx={{ fontSize: 32, color: "#d2d4b1" }}
            className="shopping-cart-icon"
            aria-label="Abrir carrinho de compras"
          />
          <span className="item-count">{totalItems}</span>
        </div>
      </header>
      {isModalVisible && <Cart onClose={() => setIsModalVisible(false)} />}
    </div>
  );
}
