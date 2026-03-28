"use client";
import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist } = useContext(WishlistContext);

  const liked = wishlist.find((p) => p.id === product.id);

  return (
    <div className="card">
      <img src={product.image} alt={product.title} />

      <h4>{product.title.slice(0, 25)}</h4>
      <p>${product.price}</p>

      <div className="card-bottom">
        <span>Sign in to see pricing</span>

        <button onClick={() => toggleWishlist(product)}>
          {liked ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}