import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import { CartProvider } from "./contexts/CartContext";
import { BrowserRouter } from "react-router-dom";
import RoutesApp from "./routes";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Header />
        <RoutesApp />
        <Footer />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
