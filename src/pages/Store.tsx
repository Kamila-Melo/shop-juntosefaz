import Product from "../components/Product/Product";
import "./Store.css";

export default function Store() {
  return (
    <div className="store">
      <div className="product-list">
        <Product />
      </div>
    </div>
  );
}
