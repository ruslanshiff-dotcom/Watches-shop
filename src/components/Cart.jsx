import React from "react";

const Cart = ({ cart, toggleCart, removeFromCart }) => {
  const togglePrice = cart.reduce(
    (total, product) => total + +product.price,
    0,
  );

  return (
    <div className="cart-overlay" onClick={toggleCart}>
      <div className="cart-container" onClick={(e) => e.stopPropagation()}>
        <button onClick={toggleCart} className="close-cart">Закрыть</button>

        <h2>Ваша корзина:</h2>

        {cart.length === 0 ? (
          <p>Корзина пуста</p>
        ) : (
          <ul>
            {cart.map((product) => (
              <li key={product.id}  className="cart-in">
                <img src={product.image} alt="" className="cart-image"/>
                <h3>{product.name}</h3>
                <p>Цена: {product.price}$</p>
                <button onClick={() => removeFromCart(product.id)} className="delete-cart">
                  Удалить
                </button>
              </li>
            ))}
          </ul>
        )}

        <h3>Общая стоимость: {togglePrice}$</h3>
      </div>
    </div>
  );
};

export default Cart;
