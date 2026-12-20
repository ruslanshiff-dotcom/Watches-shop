import { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Home from "../components/Home";
import ProductList from "../components/ProductList";
import Contact from "../components/Contact";
import Cart from "../components/Cart";
import cartIcon from  "../image/035shoppingcart_101498.png"

const AppRouter = () => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) =>
      prevCart.filter((product) => product.id !== productId),
    );
  };

  return (
    <Router>
      <div className="links">
        <nav>
          <Link to="/Home">Главная</Link>
          <Link to="/List">Часы</Link>
          <Link to="/Contact">Контакты</Link>
          <button onClick={toggleCart} className="corzina">
            <img src={cartIcon} alt="Корзина" />
            Корзина ({cart.length})
          </button>
        </nav>
      </div>

      {isCartOpen && (
        <Cart
          toggleCart={toggleCart}
          removeFromCart={removeFromCart}
          cart={cart}
        />
      )}

      <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/List" element={<ProductList addToCart={addToCart} />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
    </Router>
  );
};
export default AppRouter;
