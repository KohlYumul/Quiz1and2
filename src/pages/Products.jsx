import { useState } from "react";
import { products } from "../data/mockData";
import SectionHeader from "../components/SectionHeader";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", "Single Origin", "Espresso Blend", "Brew Gear"];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Our Catalog"
          title="Small-Batch Coffee & Gear"
          subtitle="Filter by roast style or brewing equipment. All beans are shipped whole or ground to order."
        />

        <div className="filter-bar">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`filter-btn ${
                selectedCategory === category ? "active" : ""
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}