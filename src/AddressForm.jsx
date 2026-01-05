function AddressForm({ cart, clearCart, setPage }) {
  const submitOrder = (e) => {
    e.preventDefault();

    const orderId = "ORD" + Date.now();

    const order = {
      orderId,
      items: cart,
      address: {
        name: e.target.name.value,
        phone: e.target.phone.value,
        address: e.target.address.value,
      },
      date: new Date().toLocaleString(),
    };

    const existing =
      JSON.parse(localStorage.getItem("flowerOrders")) || [];

    localStorage.setItem(
      "flowerOrders",
      JSON.stringify([...existing, order])
    );

    clearCart();
    alert(`Order Placed!\nOrder ID: ${orderId}`);
    setPage("home");
  };

  return (
    <div className="address-box">
      <button className="back-btn" onClick={() => setPage("cart")}>
        ⬅ Back
      </button>

      <h2>Delivery Address</h2>

      <form onSubmit={submitOrder}>
        <input name="name" placeholder="Name" required />
        <input name="phone" placeholder="Phone" required />
        <textarea name="address" placeholder="Address" required />
        <button type="submit">Confirm Order</button>
      </form>
    </div>
  );
}

export default AddressForm;
