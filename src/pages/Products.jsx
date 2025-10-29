import React, { useState } from 'react';
import { products } from '../data/products';
import './../styles/Products.css';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'SaaS', 'AI', 'Analytics', 'Productivity'];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <div className="products-page">
      {/* Hero Section */}
      <section className="products-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Our Products & Brands</h1>
            <p className="hero-subtitle">
              Discover our in-house digital products built with cutting-edge technology to drive innovation and growth.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="category-filter">
        <div className="container">
          <div className="filter-container">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <div className="container">
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                {/* Product Image/Placeholder */}
                <div className="product-image">
                  <div className="product-icon">{product.icon || '🚀'}</div>
                  <div className="status-badge">{product.status}</div>
                </div>

                {/* Product Content */}
                <div className="product-content">
                  <div className="product-header">
                    <span className="product-category">{product.category}</span>
                    <span className="product-badge">{product.badge}</span>
                  </div>
                  
                  <h3 className="product-name">{product.name}</h3>
                  
                  <p className="product-description">{product.description}</p>

                  {/* Features */}
                  <div className="product-features">
                    {product.features.map((feature, index) => (
                      <span key={index} className="feature-tag">
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button className="product-cta">
                    View Product →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Coming Soon Section */}
          <div className="coming-soon-section">
            <h2 className="coming-soon-title">Coming Soon</h2>
            <div className="coming-soon-grid">
              {['Mobile App Suite', 'Enterprise Platform', 'AI Assistant'].map((product, index) => (
                <div key={index} className="coming-soon-card">
                  <div className="coming-soon-icon">🔜</div>
                  <h3 className="coming-soon-name">{product}</h3>
                  <p className="coming-soon-status">Launching Soon</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="products-cta">
        <div className="container">
          <div className="cta-container">
            <h2 className="cta-title">Want to Build Something Together?</h2>
            <p className="cta-description">
              Let's discuss how we can partner to create amazing digital products.
            </p>
            <button className="cta-button">
              Start Partnership Discussion
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;