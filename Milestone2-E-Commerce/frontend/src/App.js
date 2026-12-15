
import React, { useEffect, useState } from "react";
import "./App.css";

const sampleProducts = [
  { _id: "1", productName: "Laptop", category: "Electronics", price: 55000, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },
  { _id: "2", productName: "Smartphone", category: "Electronics", price: 25000, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" },
  { _id: "3", productName: "Office Chair", category: "Furniture", price: 7500, image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e4?w=500" },
  { _id: "4", productName: "Wireless Mouse", category: "Accessories", price: 1200, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500" },
  { _id: "5", productName: "Headphones", category: "Accessories", price: 3000, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" }
];

function App() {
  const [products, setProducts] = useState(sampleProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then(response => {
        if (!response.ok) throw new Error("API error");
        return response.json();
      })
      .then(data => setProducts(data))
      .catch(() => console.log("Showing sample products"));
  }, []);

  const addToCart = (product) => {
    setCart(oldCart => {
      const found = oldCart.find(item => item._id === product._id);

      if (found) {
        return oldCart.map(item =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...oldCart, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart(oldCart =>
      oldCart
        .map(item =>
          item._id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const filteredProducts = products.filter(product =>
    product.productName.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || product.category === category)
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">ShopEase<span>.</span></h2>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button>⌕</button>
        </div>

        <button className="cart-button" onClick={() => setShowCart(!showCart)}>
          🛒 Cart ({cartCount})
        </button>
      </nav>

      <section className="hero">
        <div>
          <p className="offer">WELCOME TO SHOPEASE</p>
          <h1>Discover Products<br />You Will Love.</h1>
          <p>Shop smart. Live better. Find everything in one place.</p>
          <button onClick={() =>
            document.getElementById("products").scrollIntoView()
          }>
            Shop Now →
          </button>
        </div>
      </section>

      <main className="main-content" id="products">
        <h2>Explore Categories</h2>

        <div className="categories">
          {["All", "Electronics", "Furniture", "Accessories"].map(item => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="section-heading">
          <h2>Popular Products</h2>
          <p>{filteredProducts.length} products available</p>
        </div>

        <div className="product-grid">
          {filteredProducts.map(product => (
            <div className="product-card" key={product._id}>
              <img
                src={product.image || sampleProducts.find(
                  p => p.category === product.category
                )?.image || sampleProducts[0].image}
                alt={product.productName}
              />

              <div className="product-info">
                <p className="category-name">{product.category}</p>
                <h3>{product.productName}</h3>
                <p className="rating">⭐ 4.5 | Customer favourite</p>
                <div className="price-row">
                  <h3>₹{product.price.toLocaleString("en-IN")}</h3>
                  <button onClick={() => addToCart(product)}>
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty">No products found.</p>
        )}
      </main>

      {showCart && (
        <div className="cart-panel">
          <div className="cart-heading">
            <h2>Your Shopping Cart</h2>
            <button onClick={() => setShowCart(false)}>✕</button>
          </div>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item._id}>
                <div>
                  <h4>{item.productName}</h4>
                  <p>₹{item.price.toLocaleString("en-IN")}</p>
                  <button onClick={() => changeQuantity(item._id, -1)}>−</button>
                  <span> {item.quantity} </span>
                  <button onClick={() => changeQuantity(item._id, 1)}>+</button>
                </div>
              </div>
            ))
          )}

          <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>
        </div>
      )}

      <footer>
        <h2>ShopEase.</h2>
        <p>Your favourite products, all in one place.</p>
        <p>© 2026 ShopEase. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;