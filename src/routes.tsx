import { Routes, Route } from "react-router";
import Store from "./pages/Store";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";

export default function RoutesApp() {
  return (
    <Routes>
      <Route path="/" element={<Store />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/sucesso" element={<Success />} />
    </Routes>
  );
}
