import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "Office Subscription",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section">
      <div className="container narrow-container">
        <SectionHeader
          eyebrow="Work With Us"
          title="Wholesale, Office Coffee & Inquiries"
          subtitle="Tell us about your team size or cafe setup, and we will prepare a custom tasting box and quote."
        />

        {submitted ? (
          <div className="card success-card">
            <CheckCircle2 size={42} color="#16a34a" />
            <h3>Proposal Request Received!</h3>
            <p>
              Thank you, <strong>{formData.name}</strong>. Our partnerships team
              will reach out to <strong>{formData.email}</strong> within 24
              hours.
            </p>
            <button
              className="btn btn-outline"
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  name: "",
                  email: "",
                  inquiryType: "Office Subscription",
                  message: "",
                });
              }}
            >
              Send Another Inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card contact-form">
            <div className="form-group">
              <label htmlFor="name">Full Name / Company</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="e.g., Jane Dela Cruz — Acme Tech"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Work Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="jane@company.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="inquiryType">Inquiry Type</label>
              <select
                id="inquiryType"
                name="inquiryType"
                value={formData.inquiryType}
                onChange={handleChange}
              >
                <option value="Office Subscription">Office Coffee Pantry</option>
                <option value="Cafe Wholesale">Cafe / Restaurant Supply</option>
                <option value="Custom Event">Corporate Event / Pop-up</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Estimated Weekly Volume / Notes</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                placeholder="Tell us how many cups your team drinks daily or what equipment you need..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary full-width">
              Request Sample & Quote
            </button>
          </form>
        )}
      </div>
    </section>
  );
}