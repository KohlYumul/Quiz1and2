import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { products } from "../data/mockData";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const [grind, setGrind] = useState("Whole Bean");
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="container section">
        <h2>Product not found.</h2>
        <Link to="/products" className="btn btn-primary">
          Back to Catalog
        </Link>
      </div>
    );
  }

  const handleOrder = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  return (
    <section className="section">
      <div className="container">
        <Link to="/products" className="btn-link back-link">
          <ArrowLeft size={16} /> Back to All Products
        </Link>

        <div className="detail-grid">
          <img
            src={product.image}
            alt={product.name}
            className="detail-image"
          />
          <div className="detail-info">
            <span className="eyebrow">{product.category}</span>
            <h1>{product.name}</h1>
            <p className="detail-price">
              ₱{product.price.toLocaleString()} <span>/ {product.weight}</span>
            </p>
            <p className="detail-desc">{product.description}</p>

            <div className="specs-box">
              <div>
                <strong>Tasting Notes:</strong> {product.notes.join(", ")}
              </div>
              {product.altitude !== "N/A" && (
                <div>
                  <strong>Elevation:</strong> {product.altitude}
                </div>
              )}
              {product.process !== "Hardware" && (
                <div>
                  <strong>Process:</strong> {product.process}
                </div>
              )}
            </div>

            {product.category !== "Brew Gear" && (
              <div className="form-group">
                <label htmlFor="grind-select">Select Grind Size:</label>
                <select
                  id="grind-select"
                  value={grind}
                  onChange={(e) => setGrind(e.target.value)}
                >
                  <option value="Whole Bean">Whole Bean</option>
                  <option value="Pour Over (V60)">Pour Over (V60)</option>
                  <option value="Espresso">Espresso</option>
                  <option value="French Press">French Press</option>
                </select>
              </div>
            )}

            <button onClick={handleOrder} className="btn btn-primary">
              Add to Bag — ₱{product.price.toLocaleString()}
            </button>

            {added && (
              <p className="success-msg">
                <CheckCircle2 size={18} /> Added {product.name} ({grind}) to
                your sample bag!
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}