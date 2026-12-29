import Header from "./components/Header/Header";
import Store from "./pages/Store";
import { CartProvider } from "./contexts/CartContext";

function App() {
  return (
    <CartProvider>
      <Header />
      <Store />
    </CartProvider>
  );
}

export default App;
