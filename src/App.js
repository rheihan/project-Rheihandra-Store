import React, { useState } from "react";
import products from "./data";

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const checkout = () => {
    if (cart.length === 0) {
      setCheckoutMessage("Keranjang kosong, tidak bisa checkout.");
      return;
    }
    setCheckoutMessage(`Pembayaran berhasil! Total: Rp ${totalPrice.toLocaleString()}`);
    setCart([]);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const groupedProducts = filteredProducts.reduce((acc, product) => {
    if (!acc[product.category]) acc[product.category] = [];
    acc[product.category].push(product);
    return acc;
  }, {});

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{
      fontFamily: "'Orbitron', sans-serif",
      background: "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%)",
      minHeight: "100vh",
      color: "#fff",
      padding: "20px"
    }}>
      {/* Header */}
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px",
        background: "rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(10px)",
        borderRadius: "15px",
        marginBottom: "30px",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)"
      }}>
        <h1 style={{
          margin: 0,
          fontSize: "2rem",
          textShadow: "0 0 10px #00ffff"
        }}>Rheihandra Store</h1>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <input
            type="text"
            placeholder="Cari produk..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "25px",
              border: "none",
              outline: "none",
              background: "rgba(255, 255, 255, 0.2)",
              color: "#fff",
              fontSize: "1rem",
              width: "200px"
            }}
          />
          <button
            onClick={() => setShowCart(!showCart)}
            style={{
              background: "linear-gradient(45deg, #ff6b6b, #ffa500)",
              border: "none",
              borderRadius: "50%",
              width: "50px",
              height: "50px",
              cursor: "pointer",
              position: "relative",
              boxShadow: "0 4px 15px rgba(255, 107, 107, 0.4)"
            }}
          >
            🛒
            {cart.length > 0 && (
              <span style={{
                position: "absolute",
                top: "-5px",
                right: "-5px",
                background: "#ff0000",
                color: "#fff",
                borderRadius: "50%",
                width: "20px",
                height: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.8rem"
              }}>
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Cart Modal */}
      {showCart && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0, 0, 0, 0.8)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000
        }}>
          <div style={{
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
            padding: "30px",
            borderRadius: "15px",
            maxWidth: "500px",
            width: "90%",
            maxHeight: "80vh",
            overflowY: "auto"
          }}>
            <h2>Keranjang Belanja</h2>
            {cart.length === 0 ? (
              <p>Keranjang kosong</p>
            ) : (
              <>
                {cart.map((item, index) => (
                  <div key={index} style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "10px",
                    padding: "10px",
                    background: "rgba(255, 255, 255, 0.1)",
                    borderRadius: "10px"
                  }}>
                    <span>{item.name}</span>
                    <span>Rp {item.price.toLocaleString()}</span>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        background: "#ff6b6b",
                        border: "none",
                        borderRadius: "5px",
                        padding: "5px 10px",
                        cursor: "pointer"
                      }}
                    >
                      Hapus
                    </button>
                  </div>
                ))}
                <h3>Total: Rp {totalPrice.toLocaleString()}</h3>
                <button
                  onClick={checkout}
                  style={{
                    background: "linear-gradient(45deg, #00ff00, #008000)",
                    border: "none",
                    borderRadius: "10px",
                    padding: "10px 20px",
                    cursor: "pointer",
                    marginTop: "10px",
                    color: "#fff",
                    fontWeight: "bold"
                  }}
                >
                  Checkout & Bayar
                </button>
                {checkoutMessage && (
                  <p style={{ color: "#00ff00", marginTop: "10px" }}>{checkoutMessage}</p>
                )}
              </>
            )}
            <button
              onClick={() => setShowCart(false)}
              style={{
                background: "#00ffff",
                border: "none",
                borderRadius: "10px",
                padding: "10px 20px",
                cursor: "pointer",
                marginTop: "20px"
              }}
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Products by Category */}
      {Object.keys(groupedProducts).map((category) => (
        <div key={category} style={{ marginBottom: "50px" }}>
          <h2 style={{
            textAlign: "center",
            fontSize: "1.8rem",
            marginBottom: "20px",
            color: "#ffa500",
            textShadow: "0 0 10px #ffa500"
          }}>
            {category}
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "30px",
            padding: "20px"
          }}>
            {groupedProducts[category].map((item) => (
              <div
                key={item.id}
                style={{
                  background: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "20px",
                  padding: "20px",
                  textAlign: "center",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  cursor: "pointer"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 15px 40px rgba(0, 255, 255, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 32px rgba(0, 0, 0, 0.3)";
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "100%",
                    borderRadius: "15px",
                    marginBottom: "15px"
                  }}
                />
                <h3 style={{ margin: "10px 0", color: "#00ffff" }}>{item.name}</h3>
                <p style={{ fontSize: "0.9rem", opacity: 0.8 }}>{item.category}</p>
                <p style={{ fontSize: "1.2rem", fontWeight: "bold", color: "#ffa500" }}>
                  Rp {item.price.toLocaleString()}
                </p>
                <button
                  onClick={() => addToCart(item)}
                  style={{
                    background: "linear-gradient(45deg, #00ffff, #0080ff)",
                    color: "#fff",
                    border: "none",
                    borderRadius: "25px",
                    padding: "12px 24px",
                    cursor: "pointer",
                    fontSize: "1rem",
                    fontWeight: "bold",
                    marginTop: "15px",
                    transition: "background 0.3s",
                    boxShadow: "0 4px 15px rgba(0, 255, 255, 0.4)"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "linear-gradient(45deg, #0080ff, #00ffff)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "linear-gradient(45deg, #00ffff, #0080ff)"}
                >
                  Tambah ke Keranjang
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
