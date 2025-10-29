import React, { useState } from 'react';
import './../styles/Community.css';

const Community = () => {
  const [loginForm, setLoginForm] = useState({
    email: '',
    inviteCode: ''
  });

  const communityFeatures = [
    {
      icon: '💬',
      title: 'Discussion Forum',
      description: 'Engage with fellow founders in topic-specific discussions about scaling, fundraising, and technical challenges.'
    },
    {
      icon: '🤝',
      title: 'Networking',
      description: 'Connect with investors, mentors, and potential co-founders through our curated introduction system.'
    },
    {
      icon: '📅',
      title: 'Exclusive Events',
      description: 'Access to private webinars, workshops, and networking events with industry leaders and successful founders.'
    },
    {
      icon: '🎯',
      title: 'Mentorship',
      description: 'Get personalized guidance from experienced entrepreneurs and industry experts through our mentorship program.'
    },
    {
      icon: '📚',
      title: 'Resources',
      description: 'Comprehensive library of templates, guides, pitch decks, and startup resources to accelerate your growth.'
    },
    {
      icon: '🚀',
      title: 'Job Board',
      description: 'Find top talent and exciting opportunities within our trusted community of founders and developers.'
    }
  ];

  const upcomingEvents = [
    {
      title: 'Founder Fireside Chat',
      date: 'January 15, 2024',
      time: '6:00 PM IST',
      type: 'Virtual'
    },
    {
      title: 'Startup Pitch Practice',
      date: 'January 20, 2024',
      time: '3:00 PM IST',
      type: 'In-Person'
    },
    {
      title: 'Tech Stack Deep Dive',
      date: 'January 25, 2024',
      time: '5:00 PM IST',
      type: 'Virtual'
    }
  ];

  const testimonials = [
    {
      stars: '⭐⭐⭐⭐⭐',
      quote: "The BECOMECODX community has been invaluable for my startup journey. The connections I've made and the knowledge I've gained through the mentorship program are priceless.",
      author: "Alex Thompson",
      role: "Tech Startup Founder"
    },
    {
      stars: '⭐⭐⭐⭐⭐',
      quote: "As a first-time founder, the resources and support from this community helped me avoid costly mistakes and accelerate our growth trajectory significantly.",
      author: "Sarah Chen",
      role: "SaaS Founder"
    }
  ];

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // Handle login logic
    console.log('Login attempt:', loginForm);
    alert('Welcome to the community! You will receive access instructions shortly.');
    setLoginForm({ email: '', inviteCode: '' });
  };

  return (
    <div className="community-page">
      {/* Hero Section */}
      <section className="community-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Founder <span className="gold-text">Community</span>
            </h1>
            <p className="hero-subtitle">
              Join our exclusive private network of founders, developers, and creators. 
              Connect, learn, and grow together in a supportive ecosystem designed for startup success.
            </p>
          </div>
        </div>
      </section>

      {/* Community Access */}
      <section className="access-section">
        <div className="container">
          <div className="access-container">
            <div className="access-header">
              <h2 className="access-title">Private Community Access</h2>
              <p className="access-subtitle">
                Enter your invite code to join our exclusive founder community
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="login-form">
              <div className="form-group">
                <label className="form-label">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={loginForm.email}
                  onChange={handleLoginChange}
                  required
                  className="form-input"
                  placeholder="your@email.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Invite Code
                </label>
                <input
                  type="text"
                  name="inviteCode"
                  value={loginForm.inviteCode}
                  onChange={handleLoginChange}
                  required
                  className="form-input"
                  placeholder="Enter your invite code"
                />
              </div>

              <button
                type="submit"
                className="login-btn"
              >
                Join Community
              </button>
            </form>

            <div className="access-footer">
              <p className="access-link">
                Don't have an invite code?{' '}
                <a href="/contact" className="gold-link">
                  Request access
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Features */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Community Features</h2>
          <p className="section-subtitle">
            Everything you need to connect, learn, and grow with fellow founders in our premium ecosystem
          </p>

          <div className="features-grid">
            {communityFeatures.map((feature, index) => (
              <div
                key={index}
                className="feature-card"
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Stats & Events */}
      <section className="stats-events-section">
        <div className="container">
          <div className="stats-events-grid">
            {/* Community Stats */}
            <div className="stats-section">
              <h2>Community by Numbers</h2>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">10K+</span>
                  <div className="stat-label">Active Members</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">50+</span>
                  <div className="stat-label">Countries</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">100+</span>
                  <div className="stat-label">Monthly Events</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">500+</span>
                  <div className="stat-label">Success Stories</div>
                </div>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="events-section">
              <h2>Upcoming Events</h2>
              <div className="events-list">
                {upcomingEvents.map((event, index) => (
                  <div
                    key={index}
                    className="event-card"
                  >
                    <div className="event-header">
                      <h3 className="event-title">{event.title}</h3>
                      <span className="event-type">{event.type}</span>
                    </div>
                    <div className="event-details">
                      {event.date} • {event.time}
                    </div>
                  </div>
                ))}
              </div>
              <button className="events-btn">
                View All Events
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <div className="testimonials-container">
            <h2 className="section-title">What Members Say</h2>
            <div className="testimonials-grid">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="testimonial-card">
                  <div className="testimonial-stars">{testimonial.stars}</div>
                  <p className="testimonial-quote">
                    {testimonial.quote}
                  </p>
                  <div className="testimonial-author">{testimonial.author}</div>
                  <div className="testimonial-role">{testimonial.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Community;