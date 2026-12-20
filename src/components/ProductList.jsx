import React, { useState, useEffect } from "react";
import { db } from "../FirebaseConfig";
import { collection, getDocs } from "firebase/firestore";

const ProductList = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchquery] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "watches"));
        const productsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productsData);
      } catch (error) {
        console.error("Ошибка на сервере", error);
      }
    };
    fetchProduct();
  }, []);

  const hansleSearchChange = (e) => {
    setSearchquery(e.target.value.toLowerCase());
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery),
  );

  return (
    <div className="ProductList">
      <h1>Список часов</h1>
      <input
        type="text"
        placeholder="Посик товаров..."
        value={searchQuery}
        onChange={hansleSearchChange}
        className="watches-input"
      />
      <ul>
        {filteredProducts.map((product) => (
          <div className="watches-card" key={product.id}>
            <div className="watches details">
              <img
                src={product.image}
                alt="product.img"
                className="watches-image"
              />
              <h2 className="watches-h2">{product.name}</h2>
              <p className="watches-desript">{product.description}</p>
              <p className="watches-p">Цена: {product.price}$</p>
              <button onClick={() => addToCart(product)} className="addCart">
                Добавить в корзину
              </button>
            </div>
          </div>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
