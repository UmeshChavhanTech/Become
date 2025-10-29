import React, { useState } from 'react';
import './../styles/Startups.css';

const Startups = () => {
  const [formData, setFormData] = useState({
    startupName: '',
    contactEmail: '',
    ideaSummary: '',
    modelType: ''
  });

  const partnershipModels = [
    {
      icon: '📈',
      title: 'Equity Collaboration',
      description: 'We invest development resources in exchange for equity in your startup',
      features: ['No upfront cost', 'Long-term partnership', 'Shared success']
    },
    {
      icon: '🤝',
      title: 'Tech-for-Partnership',
      description: 'Strategic partnership where we provide tech expertise for mutual growth',
      features: ['Reduced costs', 'Strategic alignment', 'Resource sharing']
    },
    {
      icon: '💳',
      title: 'Paid Services',
      description: 'Direct development services with flexible engagement models',
      features: ['Fixed pricing', 'Quick start', 'Dedicated team']
    }
  ];

  const successStories = [
    {
      quote: "BECOMECODX helped us build our MVP in record time. Their technical expertise and partnership approach was exactly what we needed to validate our idea and secure funding.",
      author: "Sarah Chen, Founder of TechFlow"
    },
    {
      quote: "The equity collaboration model allowed us to focus on product development without worrying about upfront costs. Their team became true partners in our journey.",
      author: "Marcus Rodriguez, CEO of InnovateLabs"
    },
    {
      quote: "Working with BECOMECODX transformed our startup trajectory. Their strategic guidance combined with technical excellence helped us scale faster than we imagined.",
      author: "Alex Thompson, Co-founder of GrowthStack"
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your application! We will get back to you within 24 hours.');
    setFormData({
      startupName: '',
      contactEmail: '',
      ideaSummary: '',
      modelType: ''
    });
  };

  return (
    <div className="startups-page">
      {/* Hero Section */}
      <section className="startups-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              For <span className="gold-text">Startups</span>
            </h1>
            <p className="hero-subtitle">
              We partner with founders to turn innovative ideas into successful digital products. 
              Choose the collaboration model that fits your startup's needs.
            </p>
          </div>
        </div>
      </section>

      {/* Partnership Models */}
      <section className="partnership-section">
        <div className="container">
          <h2 className="section-title">Partnership Models</h2>
          <p className="section-subtitle">
            Flexible collaboration options designed for startup success
          </p>
          
          <div className="models-grid">
            {partnershipModels.map((model, index) => (
              <div key={index} className="model-card">
                <div className="model-icon">{model.icon}</div>
                <h3 className="model-title">{model.title}</h3>
                <p className="model-description">
                  {model.description}
                </p>
                <ul className="model-features">
                  {model.features.map((feature, idx) => (
                    <li key={idx} className="model-feature">
                      <span className="feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="application-section">
        <div className="container">
          <div className="form-container">
            <div className="form-header">
              <h2 className="form-title">Apply for Partnership</h2>
              <p className="form-subtitle">
                Tell us about your startup and we'll get back to you within 24 hours
              </p>
            </div>

            <form onSubmit={handleSubmit} className="startup-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    Startup Name *
                  </label>
                  <input
                    type="text"
                    name="startupName"
                    value={formData.startupName}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="Enter your startup name"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Contact Email *
                  </label>
                  <input
                    type="email"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

               <div className="form-group">
                <label className="form-label">
                  Idea Summary *
                </label>
                <textarea
                  name="ideaSummary"
                  value={formData.ideaSummary}
                  onChange={handleInputChange}
                  required
                  rows="6"
                  className="form-textarea"
                  placeholder="Describe your startup idea, target market, and what you're looking to build..."
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Partnership Model *
                </label>
                <select
                  name="modelType"
                  value={formData.modelType}
                  onChange={handleInputChange}
                  required
                  className="form-select"
                >
                  <option value="">Select a partnership model</option>
                  <option value="equity">Equity Collaboration</option>
                  <option value="tech-partnership">Tech-for-Partnership</option>
                  <option value="paid-services">Paid Services</option>
                </select>
              </div>

              <button
                type="submit"
                className="submit-btn"
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="success-section">
        <div className="container">
          <h2 className="section-title">Success Stories</h2>
          <p className="section-subtitle">
            Startups that transformed their ideas with our partnership
          </p>
          
          <div className="stories-grid">
            {successStories.map((story, index) => (
              <div key={index} className="story-card">
                <div className="story-icon">🌟</div>
                <p className="story-quote">
                  {story.quote}
                </p>
                <div className="story-author">{story.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Startups;