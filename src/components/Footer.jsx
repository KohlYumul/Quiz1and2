import { Link } from "react-router-dom";
import { Coffee } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand-logo footer-brand">
            <Coffee size={22} />
            <span>KapeCraft Roasters</span>
          </div>
          <p className="footer-text">
            Direct-trade Philippine specialty coffee roasted weekly and
            delivered fresh to your doorstep.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul className="footer-links">
            <li>
              <Link to="/">About & Team</Link>
            </li>
            <li>
              <Link to="/products">Shop Beans & Gear</Link>
            </li>
            <li>
              <Link to="/contact">Wholesale Inquiries</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Roastery Hours</h4>
          <p className="footer-text">Mon – Sat: 8:00 AM – 6:00 PM</p>
          <p className="footer-text">Clark Freeport Zone, Pampanga</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} KapeCraft Roasters. Built as a React SPA.</p>
      </div>
    </footer>
  );
}