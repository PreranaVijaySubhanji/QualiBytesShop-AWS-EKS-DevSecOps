"use client";

import { useState } from "react";

const products = [
  { id: 1, name: "Wireless Headphones", price: 2499, category: "Electronics", emoji: "🎧" },
  { id: 2, name: "Smart Watch", price: 3999, category: "Electronics", emoji: "⌚" },
  { id: 3, name: "Running Shoes", price: 2999, category: "Fashion", emoji: "👟" },
  { id: 4, name: "Backpack", price: 1499, category: "Accessories", emoji: "🎒" },
  { id: 5, name: "Sunglasses", price: 999, category: "Fashion", emoji: "🕶️" },
  { id: 6, name: "Smart Speaker", price: 1999, category: "Electronics", emoji: "🔊" },
];

export default function Home() {
  const [cart, setCart] = useState<{ id: number; quantity: number }[]>([]);

  const addToCart = (id: number) => {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === id);

      if (existing) {
        return currentCart.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { id, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce((total, item) => {
    const product = products.find((p) => p.id === item.id);
    return total + (product?.price || 0) * item.quantity;
  }, 0);

  return (
    <main style={{ fontFamily: "Arial", background: "#f5f6fa", minHeight: "100vh" }}>

      <header style={{
        background: "#172554",
        color: "white",
        padding: "22px 7%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h1>QualiBytesShop</h1>
        <h3>🛒 Cart ({totalItems})</h3>
      </header>

      <section style={{ padding: "65px 7%", background: "#dbeafe" }}>
        <h1 style={{ fontSize: "40px", color: "#172554" }}>
          Welcome to QualiBytesShop
        </h1>
        <p>Discover quality products at affordable prices.</p>
      </section>

      <section style={{ padding: "40px 7%" }}>
        <h2 style={{ color: "#172554" }}>Featured Products</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "22px",
          marginTop: "25px"
        }}>
          {products.map((product) => (
            <div key={product.id} style={{
              background: "white",
              padding: "25px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 2px 8px #ddd"
            }}>
              <div style={{ fontSize: "55px" }}>{product.emoji}</div>
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <h3>₹{product.price}</h3>

              <button
                onClick={() => addToCart(product.id)}
                style={{
                  background: "#2563eb",
                  color: "white",
                  padding: "12px 20px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      <section style={{
        margin: "20px 7%",
        padding: "25px",
        background: "white",
        borderRadius: "12px"
      }}>
        <h2>🛒 Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty. Add some products!</p>
        ) : (
          <>
            {cart.map((item) => {
              const product = products.find((p) => p.id === item.id)!;

              return (
                <div key={item.id} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px",
                  borderBottom: "1px solid #ddd"
                }}>
                  <span>
                    {product.emoji} {product.name} × {item.quantity}
                  </span>

                  <span>₹{product.price * item.quantity}</span>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      background: "#dc2626",
                      color: "white",
                      border: "none",
                      padding: "8px 12px",
                      borderRadius: "5px",
                      cursor: "pointer"
                    }}
                  >
                    Remove
                  </button>
                </div>
              );
            })}

            <h2>Total: ₹{totalPrice}</h2>
          </>
        )}
      </section>

      <footer style={{
        background: "#172554",
        color: "white",
        padding: "25px",
        textAlign: "center"
      }}>
        © 2026 QualiBytesShop. All rights reserved.
      </footer>

    </main>
  );
}