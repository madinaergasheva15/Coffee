import React, { useState } from "react";
import "./BestOffer.css";
import brazilImg from "../assets/brazilian-coffee.png";
import vietnamImg from "../assets/vietnam-coffee.png";
import indonesiaImg from "../assets/indonesian-coffee.png";

const initialProducts = [
  {
    id: 1,
    name: "Brazilian coffe beans",
    price: 5.99,
    description: "Coffee that's always you handle your own the way you like.",
    image: brazilImg,
    qty: 3,
  },
  {
    id: 2,
    name: "Vietnam coffe beans",
    price: 4.99,
    description: "Coffee that's always you handle your own the way you like.",
    image: vietnamImg,
    qty: 2,
  },
  {
    id: 3,
    name: "Indonesian coffe beans",
    price: 3.99,
    description: "Coffee that's always you handle your own the way you like.",
    image: indonesiaImg,
    qty: 1,
  },
];

const BestOffer = () => {
  const [products, setProducts] = useState(initialProducts);

  const updateQty = (id, delta) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      )
    );
  };

  return (
    <section className="offer-section" id="menu">
      <div className="container">
        <div className="offer-header">
          <div>
            <h2>That is Our Best Offer</h2>
            <p>
              A coffee shop will help you to tell the audience what your
              business.
            </p>
          </div>
          <div className="slider-controls">
            <button className="circle-btn prev" aria-label="Previous">
              &#8249;
            </button>
            <button className="circle-btn next active" aria-label="Next">
              &#8250;
            </button>
          </div>
        </div>

        <div className="offer-grid">
          {products.map((product) => (
            <div className="offer-card" key={product.id}>
              <div className="offer-img-box">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="offer-price">$ {product.price.toFixed(2)}</div>
              <h3 className="offer-title">{product.name}</h3>
              <p className="offer-desc">{product.description}</p>

              <div className="offer-actions">
                <div className="qty-box">
                  <span className="qty-value">{product.qty}</span>
                  <div className="qty-buttons">
                    <button onClick={() => updateQty(product.id, 1)}>+</button>
                    <button onClick={() => updateQty(product.id, -1)}>-</button>
                  </div>
                </div>
                <button className="delivery-btn">Get Delivery</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestOffer;