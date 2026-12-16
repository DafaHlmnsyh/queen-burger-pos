import { useEffect, useState } from "react";
import { api } from "../api/api";
import Cart from "../components/Cart";
import "./Dashboard.css";

export default function Dashboard() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [cart, setCart] = useState([]);

  const [tab, setTab] = useState("pos");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    api.get("/categories").then((res) => {
      setCategories(res.data);
      setActiveCategory(res.data[0]?.id);
    });
  }, []);

  useEffect(() => {
    if (activeCategory) {
      api.get(`/products/category/${activeCategory}`).then((res) => {
        setProducts(res.data);
      });
    }
  }, [activeCategory]);

  useEffect(() => {
    if (tab === "history") {
      api.get("/transactions").then((res) => {
        setHistory(res.data);
      });
    }
  }, [tab]);

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const subtotal = cart.reduce((s, p) => s + p.price * p.qty, 0);
  const tax = Math.round(subtotal * 0.12);
  const total = subtotal + tax;

  const checkout = async () => {
    if (cart.length === 0) {
      alert("Keranjang kosong");
      return;
    }

    const confirmPay = confirm(
      `Total pembayaran Rp ${total.toLocaleString()} ?`
    );

    if (!confirmPay) return;

    await api.post("/transactions", {
      cashier_name: "Admin",
      items: cart,
      subtotal,
      tax,
      total,
    });

    alert("Pembayaran berhasil & tersimpan ✅");
    setCart([]);
  };

  return (
    <div>
      {/* TAB */}
      <div className="tabs">
        <button
          onClick={() => setTab("pos")}
          className={tab === "pos" ? "active" : ""}
        >
          POS
        </button>
        <button
          onClick={() => setTab("history")}
          className={tab === "history" ? "active" : ""}
        >
          Histori
        </button>
      </div>

      {/* POS MODE */}
      {tab === "pos" && (
        <div className="pos-layout">
          <div className="sidebar">
            <h3>Kategori</h3>
            {categories.map((c) => (
              <button
                key={c.id}
                className={c.id === activeCategory ? "active" : ""}
                onClick={() => setActiveCategory(c.id)}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="products">
            <h3>Produk</h3>
            <div className="product-grid">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="card"
                  onClick={() => addToCart(p)}
                >
                  <strong>{p.name}</strong>
                  <div>Rp {p.price.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>

          <Cart
            cart={cart}
            onRemove={removeItem}
            onCheckout={checkout}
          />
        </div>
      )}

      {/* HISTORI MODE */}
      {tab === "history" && (
        <div className="history">
          <h3>Histori Transaksi</h3>

          {history.map((h) => (
            <div className="history-card" key={h.id}>
              <strong>Kasir: {h.cashier_name}</strong>
              <div>Total: Rp {h.total.toLocaleString()}</div>
              <div>
                {new Date(h.created_at).toLocaleString()}
              </div>

              <ul>
                {h.items.map((i, idx) => (
                  <li key={idx}>
                    {i.qty}x {i.name} — Rp{" "}
                    {(i.qty * i.price).toLocaleString()}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
