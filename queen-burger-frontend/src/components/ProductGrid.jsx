export default function ProductGrid({ products, addToCart }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 15 }}>
      {products.map((p) => (
        <div key={p.id} style={{ background: "#fff", padding: 15, borderRadius: 8 }}>
          <h4>{p.name}</h4>
          <p>Rp {p.price}</p>
          <button className="btn-primary" onClick={() => addToCart(p)}>
            Tambah
          </button>
        </div>
      ))}
    </div>
  );
}
