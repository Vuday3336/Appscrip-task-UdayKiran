"use client";

import { useEffect, useState } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [showFilters, setShowFilters] = useState(false); // ✅ default hidden for mobile
  const [selectedCategory, setSelectedCategory] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const filteredProducts =
    selectedCategory.length === 0
      ? products
      : products.filter((p) =>
          selectedCategory.includes(p.category)
        );

  return (
    <>
      <Header />

      <div className="container">
        {/* TITLE */}
        <section className="title-section">
          <h1>DISCOVER OUR PRODUCTS</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
            scelerisque.
          </p>
        </section>

        {/* MOBILE TOOLBAR */}
        <div className="mobile-toolbar">
          <button onClick={() => setShowFilters(!showFilters)}>
            FILTER
          </button>

          <div className="divider"></div>

          <div className="sort">RECOMMENDED ⌄</div>
        </div>

        {/* DESKTOP TOOLBAR */}
        <div className="toolbar desktop-only">
          <div className="left">
            <span>{products.length} ITEMS</span>

            <button onClick={() => setShowFilters(!showFilters)}>
              ← {showFilters ? "HIDE FILTER" : "SHOW FILTER"}
            </button>
          </div>

          <div className="right">
            <select>
              <option>RECOMMENDED</option>
              <option>NEWEST FIRST</option>
              <option>POPULAR</option>
              <option>PRICE : HIGH TO LOW</option>
              <option>PRICE : LOW TO HIGH</option>
            </select>
          </div>
        </div>

        {/* MAIN */}
        <div className="main">
          {showFilters && (
            <Filters
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          )}

          <ProductGrid products={filteredProducts} />
        </div>
      </div>

      <Footer />
    </>
  );
}