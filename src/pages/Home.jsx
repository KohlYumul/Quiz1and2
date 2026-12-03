import { Link } from "react-router-dom";
import { Flame, RefreshCw, Briefcase, ArrowRight } from "lucide-react";
import { companyInfo, products, teamMembers } from "../data/mockData";
import SectionHeader from "../components/SectionHeader";
import ProductCard from "../components/ProductCard";
import TeamCard from "../components/TeamCard";

const iconMap = {
  Flame: <Flame size={28} />,
  RefreshCw: <RefreshCw size={28} />,
  Briefcase: <Briefcase size={28} />,
};

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">Direct-Trade Specialty Coffee</span>
            <h1>{companyInfo.tagline}</h1>
            <p>{companyInfo.mission}</p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">
                Explore Roasts <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Partner With Us
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"
              alt="Pour over coffee brewing"
            />
          </div>
        </div>
      </section>

      {/* Who We Are & What We Do */}
      <section className="section bg-light">
        <div className="container">
          <SectionHeader
            eyebrow="What We Do"
            title="From Highland Farms to Your Daily Cup"
            subtitle={`Founded in ${companyInfo.founded} in ${companyInfo.location}, we eliminate middlemen so farmers earn more and you brew fresher coffee.`}
          />
          <div className="grid-3">
            {companyInfo.services.map((service) => (
              <div key={service.id} className="card service-card">
                <div className="icon-box">{iconMap[service.icon]}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Roasts */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Fresh Off The Roaster"
            title="Signature Beans & Brewing Gear"
            subtitle="Roasted every Tuesday and Thursday. Select any item to view origin traceability and tasting notes."
          />
          <div className="grid-3">
            {products.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="center-cta">
            <Link to="/products" className="btn btn-outline">
              View Full Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* The Team */}
      <section className="section bg-light">
        <div className="container">
          <SectionHeader
            eyebrow="Meet The Team"
            title="The People Behind Every Roast"
            subtitle="A dedicated crew of Q-Graders, roastmasters, and coffee educators."
          />
          <div className="grid-3">
            {teamMembers.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}