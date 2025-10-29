import React, { useState } from 'react';
import './../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });

  const contactMethods = [
    {
      icon: '📧',
      title: 'Email',
      details: 'contact@becomecodx.com',
      description: 'Send us an email anytime, and we\'ll respond within 24 hours'
    },
    {
      icon: '📞',
      title: 'Phone',
      details: '+91 98765 43210',
      description: 'Mon to Fri, 9am to 6pm IST. We\'re happy to schedule a call at your convenience'
    },
    {
      icon: '🏢',
      title: 'Office',
      details: 'India HQ',
      description: 'Based in India, serving global clients with distributed teams across time zones'
    }
  ];

  const faqs = [
    {
      question: "How quickly do you respond to partnership inquiries?",
      answer: "We typically respond within 24 hours during business days. For urgent matters requiring immediate attention, please mention 'URGENT' in your subject line, and we'll prioritize your inquiry."
    },
    {
      question: "Do you work with startups outside of India?",
      answer: "Absolutely! We work with startups and businesses globally. Our team is distributed and we're comfortable working across different time zones. We've successfully partnered with companies from North America, Europe, Asia, and Australia."
    },
    {
      question: "What's the typical timeline for a project?",
      answer: "Project timelines vary based on complexity and scope. Simple MVPs typically take 4-8 weeks, medium complexity projects 2-4 months, and more complex enterprise solutions may take 3-6 months. We provide detailed timelines during our initial consultation."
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
    console.log('Contact form submitted:', formData);
    alert('Thank you for your message! We will get back to you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      company: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Get In <span className="gold-text">Touch</span>
            </h1>
            <p className="hero-subtitle">
              Ready to start your next project? Have questions about our services? 
              We'd love to hear from you. Let's start a conversation about how we can help bring your vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="methods-section">
        <div className="container">
          <div className="methods-grid">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className="method-card"
              >
                <div className="method-icon">{method.icon}</div>
                <h3 className="method-title">{method.title}</h3>
                <p className="method-details">{method.details}</p>
                <p className="method-description">
                  {method.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="form-section">
        <div className="container">
          <div className="form-grid">
            {/* Contact Form */}
            <div className="contact-form-container">
              <h2 className="form-title">Send us a Message</h2>
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Your company name"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="form-select"
                    >
                      <option value="">Select a subject</option>
                      <option value="partnership">Partnership Inquiry</option>
                      <option value="product">Product Information</option>
                      <option value="support">Technical Support</option>
                      <option value="careers">Careers</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="6"
                    className="form-textarea"
                    placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="submit-btn"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Additional Information */}
            <div className="info-section">
              <h2>Let's Start Something Amazing</h2>
              
              <div className="info-cards">
                <div className="info-card">
                  <h3 className="info-card-title">Partnership Opportunities</h3>
                  <p className="info-card-content">
                    Interested in collaborating? We're always looking for innovative partners 
                    to build amazing products together. Whether you're a startup with an idea 
                    or an established business looking to innovate, let's explore how we can create value together.
                  </p>
                  <button className="info-btn">
                    Become a Partner
                  </button>
                </div>

                <div className="info-card">
                  <h3 className="info-card-title">Response Time</h3>
                  <p className="info-card-content">
                    We understand that timing is crucial. We typically respond to all inquiries 
                    within 24 hours during business days, and often much sooner for urgent matters.
                  </p>
                  <p className="info-card-highlight">
                    <span>📅</span>
                    Mon - Fri: 9:00 AM - 6:00 PM IST
                  </p>
                </div>

                <div className="info-card">
                  <h3 className="info-card-title">Follow Us</h3>
                  <p className="info-card-content">
                    Stay updated with our latest products, startup insights, industry trends, 
                    and success stories from our community.
                  </p>
                  <div className="social-links">
                    <a href="#" className="social-link">Twitter</a>
                    <a href="#" className="social-link">LinkedIn</a>
                    <a href="#" className="social-link">GitHub</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="faq-container">
            <h2 className="section-title">Frequently Asked Questions</h2>
            
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div key={index} className="faq-item">
                  <h3 className="faq-question">
                    {faq.question}
                  </h3>
                  <p className="faq-answer">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;