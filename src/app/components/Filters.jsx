"use client";
import { useState } from "react";

export default function Filters({ selectedCategory, setSelectedCategory }) {
  const [open, setOpen] = useState({
    ideal: true,
    occasion: false,
    work: false,
    fabric: false,
    segment: false,
    suitable: false,
    raw: false,
    pattern: false,
  });

  const toggle = (key) => {
    setOpen({ ...open, [key]: !open[key] });
  };

  const handleCategory = (category) => {
    if (selectedCategory.includes(category)) {
      setSelectedCategory(
        selectedCategory.filter((c) => c !== category)
      );
    } else {
      setSelectedCategory([...selectedCategory, category]);
    }
  };

  const clearAll = () => {
    setSelectedCategory([]);
  };

  return (
    <aside className="filters">
      {/* CUSTOMIZABLE */}
      <div className="filter-item">
        <label>
          <input type="checkbox" /> CUSTOMIZABLE
        </label>
      </div>

      {/* IDEAL FOR */}
      <div className="filter-section">
        <div className="filter-header" onClick={() => toggle("ideal")}>
          IDEAL FOR <span>{open.ideal ? "▲" : "▼"}</span>
        </div>

        {open.ideal && (
          <div className="filter-content">
            <p className="sub">All</p>
            <p className="clear" onClick={clearAll}>
              Unselect all
            </p>

            <label>
              <input
                type="checkbox"
                checked={selectedCategory.includes("men's clothing")}
                onChange={() =>
                  handleCategory("men's clothing")
                }
              />
              Men
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedCategory.includes("women's clothing")}
                onChange={() =>
                  handleCategory("women's clothing")
                }
              />
              Women
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedCategory.includes("jewelery")}
                onChange={() =>
                  handleCategory("jewelery")
                }
              />
              Baby & Kids
            </label>
          </div>
        )}
      </div>

      {/* OTHER FILTERS */}
      {[
        "OCCASION",
        "WORK",
        "FABRIC",
        "SEGMENT",
        "SUITABLE FOR",
        "RAW MATERIALS",
        "PATTERN",
      ].map((item, i) => (
        <div key={i} className="filter-section">
          <div
            className="filter-header"
            onClick={() => toggle(item)}
          >
            {item} <span>{open[item] ? "▲" : "▼"}</span>
          </div>

          {open[item] && (
            <div className="filter-content">
              <p className="sub">All</p>
            </div>
          )}
        </div>
      ))}
    </aside>
  );
}