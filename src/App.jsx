import Footer from "./Footer";
import { useState, useEffect } from "react";
import Header from "./Header";
import FlowerCard from "./FlowerCard";
import Cart from "./Cart";
import AddressForm from "./AddressForm";
import Orders from "./Orders";
import flowers from "./data";

function App() {
  /* ================= CART STATE (with persistence) ================= */
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("flowerCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [search, setSearch] = useState("");
  const [page, setPage] = useState("home");

  /* Save cart whenever it changes */
  useEffect(() => {
    localStorage.setItem("flowerCart", JSON.stringify(cart));
  }, [cart]);

  /* ================= CART FUNCTIONS ================= */

  // Add to cart (with quantity)
  const addToCart = (flower) => {
    const existingItem = cart.find((item) => item.name === flower.name);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.name === flower.name
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...flower, qty: 1 }]);
    }
  };

  // Increase / decrease quantity
  const updateQty = (name, type) => {
    setCart(
      cart
        .map((item) =>
          item.name === name
            ? {
                ...item,
                qty: type === "inc" ? item.qty + 1 : item.qty - 1,
              }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("flowerCart");
  };

  /* ================= SEARCH ================= */
  const filteredFlowers = flowers.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  /* ================= CART COUNT ================= */
  const cartCount = cart.reduce((total, item) => total + item.qty, 0);

  /* ================= UI ================= */
  return (
    <>
      <Header
        cartCount={cartCount}
        search={search}
        setSearch={setSearch}
        setPage={setPage}
      />

      {/* HOME PAGE */}
     {page === "home" && (
  <>
    <div className="brand-container">
      {filteredFlowers.map((flower, index) => (
        <FlowerCard
          key={index}
          flower={flower}
          addToCart={addToCart}
        />
      ))}
    </div>

    <Footer />
  </>
)}


      {/* CART PAGE */}
      {page === "cart" && (
        <Cart
          cart={cart}
          updateQty={updateQty}
          setPage={setPage}
        />
      )}

      {/* ADDRESS PAGE */}
      {page === "address" && (
        <AddressForm
          cart={cart}
          clearCart={clearCart}
          setPage={setPage}
        />
      )}

      {/* ORDERS PAGE */}
      {page === "orders" && <Orders setPage={setPage} />}
    </>
  );
}

export default App;
