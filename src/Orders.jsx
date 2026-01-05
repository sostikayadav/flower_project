import { useState } from "react";

function Orders({ setPage }) {
  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("flowerOrders")) || []
  );

  // Delete order
  const deleteOrder = (orderId) => {
    const updated = orders.filter(o => o.orderId !== orderId);
    setOrders(updated);
    localStorage.setItem("flowerOrders", JSON.stringify(updated));
  };

  // Update address
  const updateAddress = (orderId) => {
    const newAddress = prompt("Enter new address:");
    if (!newAddress) return;

    const updated = orders.map(o =>
      o.orderId === orderId
        ? { ...o, address: { ...o.address, address: newAddress } }
        : o
    );

    setOrders(updated);
    localStorage.setItem("flowerOrders", JSON.stringify(updated));
  };

  return (
    <div className="cart-box">
      <button className="back-btn" onClick={() => setPage("home")}>
        ⬅ Back
      </button>

      <h2>Your Orders</h2>

      {orders.length === 0 && <p>No orders yet</p>}

      {orders.map((o, i) => (
        <div key={i} className="order-card">
          <b>Order ID:</b> {o.orderId} <br />
          <b>Date:</b> {o.date}
          <br />
          <b>Address:</b> {o.address.address}

          <ul>
            {o.items.map((it, j) => (
              <li key={j}>
                {it.name} × {it.qty}
              </li>
            ))}
          </ul>

          <button onClick={() => updateAddress(o.orderId)}>
            ✏ Update Address
          </button>

          <button onClick={() => deleteOrder(o.orderId)}>
            🗑 Delete Order
          </button>
        </div>
      ))}
    </div>
  );
}

export default Orders;
