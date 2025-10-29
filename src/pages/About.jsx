import React from 'react';
import { teamMembers } from '../data/team';
import './../styles/About.css';

const About = () => {
  const values = [
    {
      icon: '🎯',
      title: 'Innovation First',
      description: 'We constantly push boundaries to create cutting-edge solutions that redefine industry standards and drive meaningful progress.'
    },
    {
      icon: '🤝',
      title: 'Partnership Driven',
      description: 'We believe in building long-term relationships, not just projects. Your success is our success, and we grow together.'
    },
    {
      icon: '🌱',
      title: 'Sustainable Growth',
      description: 'We focus on scalable solutions that stand the test of time, ensuring lasting impact and continuous value creation.'
    },
    {
      icon: '💡',
      title: 'Transparent Process',
      description: 'Clear communication and honest feedback in everything we do. No surprises, just reliable partnerships and exceptional results.'
    }
  ];

  const milestones = [
    { year: '2020', event: 'Founded with vision to support startups and bridge the gap between ideas and execution' },
    { year: '2021', event: 'Launched first SaaS product and established our unique partnership model with early-stage startups' },
    { year: '2022', event: 'Supported 50+ startups across various industries and expanded our service offerings' },
    { year: '2023', event: 'Community reached 10K+ members and launched our exclusive founder network' },
    { year: '2024', event: 'Expanding to global markets with enhanced AI-powered solutions and international partnerships' }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              About <span className="gold-text">BECOMECODX</span>
            </h1>
            <p className="hero-subtitle">
              We're on a mission to transform innovative ideas into successful digital products 
              through strategic partnerships and cutting-edge technology that drives real impact.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-content">
              <h2>Our Story</h2>
              <p className="mission-text">
                Founded in 2020, BECOMECODX emerged from a simple observation: brilliant ideas often 
                struggle to become reality due to technical challenges and resource constraints. We saw 
                the potential in countless startups that had the vision but lacked the technical expertise 
                to execute.
              </p>
              <p className="mission-text">
                We set out to bridge this gap by creating a unique ecosystem that combines product 
                development, startup support, and community building. Our approach goes beyond traditional 
                development services - we become true partners in our clients' journeys.
              </p>
              <p className="mission-text">
                Today, we're proud to have helped dozens of startups launch successful products 
                while building our own suite of innovative digital solutions. Our commitment remains 
                unchanged: to empower visionaries and transform ideas into reality.
              </p>
            </div>
            <div className="stats-card">
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">20+</span>
                  <div className="stat-label">Products Built</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">50+</span>
                  <div className="stat-label">Startups Supported</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">10K+</span>
                  <div className="stat-label">Community Members</div>
                </div>
                <div className="stat-item">
                  <span className="stat-number">4+</span>
                  <div className="stat-label">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <p className="section-subtitle">
            The principles that guide everything we do and define who we are as a company
          </p>

          <div className="values-grid">
            {values.map((value, index) => (
              <div
                key={index}
                className="value-card"
              >
                <div className="value-icon">{value.icon}</div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">
            The passionate individuals driving our mission forward and building the future with you
          </p>

          <div className="team-grid">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="team-card"
              >
                <div className="member-avatar">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="member-name">{member.name}</h3>
                <p className="member-role">{member.role}</p>
                <p className="member-bio">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section">
        <div className="container">
          <div className="timeline-container">
            <h2 className="section-title">Our Journey</h2>
            <div className="timeline">
              <div className="timeline-line"></div>
              <div className="timeline-items">
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className="timeline-item"
                  >
                    <div className="timeline-content">
                      <div className="timeline-card">
                        <div className="timeline-year">
                          {milestone.year}
                        </div>
                        <p className="timeline-event">
                          {milestone.event}
                        </p>
                      </div>
                    </div>
                    <div className="timeline-dot"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-container">
            <h2 className="cta-title">Join Our Mission</h2>
            <p className="cta-subtitle">
              Ready to be part of something bigger? Whether you're looking to join our team, 
              partner with us, or build something amazing together, we'd love to connect.
            </p>
            <div className="cta-buttons">
              <button className="cta-btn cta-btn-primary">View Open Positions</button>
              <button className="cta-btn cta-btn-secondary">Partner With Us</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;