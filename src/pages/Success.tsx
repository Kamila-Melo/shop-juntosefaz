import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import "./Success.css";
import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div className="success-container">
      <div className="success-content">
        <CheckCircleIcon sx={{ color: "var(--green)", fontSize: "5rem" }} />
        <h1 className="success-title"> Pedido Confirmado!</h1>
        <p className="success-text">
          Obrigada pela compra. Você receberá os detalhes por e-mail.
        </p>
        <Link to="/" className="success-button">
          Voltar para a loja
        </Link>
      </div>
    </div>
  );
}
