function Header({ cartCount, search, setSearch, setPage }) {
  return (
    <header>
      {/* Left: Title */}
      <h1>🌸 Flower Art Gallery</h1>

      {/* Middle: Search */}
      <input
        type="text"
        placeholder="Search flower..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Right: Orders + Cart buttons */}
      <div className="header-actions">
        <button
          className="nav-btn"
          onClick={() => setPage("orders")}
        >
          📦 Orders
        </button>

        <button
          className="nav-btn cart-btn"
          onClick={() => setPage("cart")}
        >
          🛒 Cart
          {cartCount > 0 && (
            <span className="cart-count">{cartCount}</span>
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
