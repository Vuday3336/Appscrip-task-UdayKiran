"use client";
import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useContext(WishlistContext);

  return (
    <div className="container">
      <h1>Wishlist</h1>

      <div className="products">
        {wishlist.length === 0 ? (
          <p>No items liked yet</p>
        ) : (
          wishlist.map((p) => <ProductCard key={p.id} product={p} />)
        )}
      </div>
    </div>
  );
}