export default function Cart({
  cart,
  onRemove,
  onCheckout,
}) {
  const subtotal = cart.reduce((s, p) => s + p.price * p.qty, 0);
  const tax = Math.round(subtotal * 0.12);
  const total = subtotal + tax;

  return (
    <div className="cart">
      <h3>Pesanan</h3>

      {cart.length === 0 && <p>Belum ada pesanan</p>}

      {cart.map((i) => (
        <div className="cart-item" key={i.id}>
          <span>{i.name}</span>
          <span>{i.qty}x</span>
          <span>Rp {(i.qty * i.price).toLocaleString()}</span>
          <button onClick={() => onRemove(i.id)}>❌</button>
        </div>
      ))}

      <hr />
      <p>Subtotal: Rp {subtotal.toLocaleString()}</p>
      <p>Pajak 12%: Rp {tax.toLocaleString()}</p>
      <h4>Total: Rp {total.toLocaleString()}</h4>

      <button className="checkout-btn" onClick={onCheckout}>
        BAYAR
      </button>
    </div>
  );
}
