function FlowerCard({ flower, addToCart }) {
  return (
    <div className="brand-card">
      <img
        src={`/images/${flower.image}`}
        alt={flower.name}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/images/default.jpg";
        }}
      />

      <h3>{flower.name}</h3>
      <h4>₹{flower.price}</h4>

      <button onClick={() => addToCart(flower)}>
        Add to Cart
      </button>
    </div>
  );
}

export default FlowerCard;
