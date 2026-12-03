import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <article className="card product-card">
      <div className="card-img-wrapper">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="badge">{product.category}</span>
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span>{product.weight}</span>
          {product.roast !== "N/A" && <span>• {product.roast} Roast</span>}
        </div>
        <h3>{product.name}</h3>
        <div className="notes-list">
          {product.notes.map((note) => (
            <span key={note} className="note-pill">
              {note}
            </span>
          ))}
        </div>
        <div className="card-footer">
          <span className="price">₱{product.price.toLocaleString()}</span>
          <Link to={`/products/${product.id}`} className="btn-link">
            View Details <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}