import React from 'react';
import { Link } from 'react-router-dom';
import './../styles/Home.css';

const Home = () => {
  const stats = [
    { number: '20+', label: 'Own products' },
    { number: '50+', label: 'Startups supported' },
    { number: '10K+', label: 'Founders in community' },
  ];

  const products = [
    {
      title: "In-house apps and digital products",
      subtitle: "Our Products & Brands",
      description: "Innovative digital solutions built with cutting-edge technology"
    },
    {
      title: "Tech partnership and services", 
      subtitle: "Startup Support",
      description: "Comprehensive support to help startups scale and succeed"
    },
    {
      title: "Private network for founders",
      subtitle: "Founder Communities", 
      description: "Exclusive community for founders to connect and grow"
    }
  ];

  const featuredProduct = {
    title: "SaaS App",
    description: "A versatile software tool for startups",
    buttonText: "View Product"
  };

  const startupForm = {
    fields: [
      { label: "Startup Name", type: "text" },
      { label: "Contact Email", type: "email" },
      { label: "Idea Summary", type: "textarea" },
      { label: "Select Model", type: "select" }
    ]
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Build. Support. Grow. <span className="gold-text">Together.</span>
          </h1>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">
              Explore Products
            </Link>
            <Link to="/startups" className="btn btn-secondary">
              For Startups
            </Link>
          </div>
        </div>
      </section>

      {/* Products & Brands Section */}
      <section className="products-section">
        <div className="container">
          <h2 className="section-title">Our Products & Brands</h2>
          <div className="products-grid">
            {products.map((product, index) => (
              <div key={index} className="product-card">
                <div className="product-content">
                  <h3 className="product-subtitle">{product.subtitle}</h3>
                  <p className="product-title">{product.title}</p>
                  <p className="product-description">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why BECOMECODX Section */}
      <section className="stats-section">
        <div className="container">
          <h2 className="section-title">Why BECOMECODX?</h2>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className="stat-number">{stat.number}</span>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Product Section */}
      <section className="featured-product-section">
        <div className="container">
          <h2 className="section-title">Our Product</h2>
          <div className="featured-product">
            <div className="product-info">
              <h3 className="product-name">{featuredProduct.title}</h3>
              <p className="product-desc">{featuredProduct.description}</p>
              <Link to="/products" className="btn btn-primary">
                {featuredProduct.buttonText}
              </Link>
            </div>
            <div className="product-visual">
              <div className="product-placeholder">
                <div className="icon">🚀</div>
                <p>SaaS App Preview</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Startups Section */}
      <section className="startups-section">
        <div className="container">
          <h2 className="section-title">For Startups</h2>
          <div className="startup-form-container">
            <div className="form-content">
              <p className="form-intro">Ready to partner with us? Fill out the form below and we'll get back to you within 24 hours.</p>
              <form className="startup-form">
                {startupForm.fields.map((field, index) => (
                  <div key={index} className="form-group">
                    <label className="form-label">{field.label}</label>
                    {field.type === 'textarea' ? (
                      <textarea 
                        className="form-input"
                        placeholder={`Enter your ${field.label.toLowerCase()}...`}
                        rows="4"
                      />
                    ) : field.type === 'select' ? (
                      <select className="form-input">
                        <option value="">Select partnership model</option>
                        <option value="equity">Equity Collaboration</option>
                        <option value="partnership">Tech Partnership</option>
                        <option value="paid">Paid Services</option>
                      </select>
                    ) : (
                      <input 
                        type={field.type} 
                        className="form-input"
                        placeholder={`Enter your ${field.label.toLowerCase()}...`}
                      />
                    )}
                  </div>
                ))}
                <button type="submit" className="btn btn-primary form-submit">
                  Submit Application
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="community-section">
        <div className="container">
          <div className="community-content">
            <h2 className="section-title">Private Founder Community</h2>
            <p className="community-description">
              Join a private network of founders, developers, and creators. Connect, collaborate, and grow together in our exclusive ecosystem.
            </p>
            <Link to="/community" className="btn btn-secondary">
              Join Community
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;