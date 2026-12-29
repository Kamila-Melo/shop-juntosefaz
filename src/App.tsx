import Header from "./components/Header/Header";
import Store from "./pages/Store";
import Footer from "./components/Footer/Footer";
import { CartProvider } from "./contexts/CartContext";

function App() {
  return (
    <CartProvider>
      <Header />
      <Store />
      <Footer />
    </CartProvider>
  );
}

export default App;
