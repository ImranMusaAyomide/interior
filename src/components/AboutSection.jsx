// AboutSection.jsx
import React, { useState } from 'react';
import './AboutSection.css';
import BigRoom from '../assets/bigroom.svg';
import ModernKitchen from '../assets/modern.svg';

const AboutSection = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const features = [
    {
      id: 1,
      title: 'Timeless design',
      description: 'Classic pieces designed to last, with thoughtful details and dimensions that never go out of style.',
      icon: '🎨'
    },
    {
      id: 2,
      title: 'Lasting Quality',
      description: 'Durably constructed and rigorously tested. Pieces built to stand up to real life.',
      icon: '⭐'
    },
    {
      id: 3,
      title: 'Comfort First',
      description: 'Softer cushions, deeper seats, and better support. Furniture designed for living.',
      icon: '🛋️'
    },
    {
      id: 4,
      title: 'Effortless Delivery',
      description: 'White-glove delivery and assembly included. We handle the heavy lifting.',
      icon: '🚚'
    }
  ];

  const faqs = [
    {
      id: 1,
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for all items. Items must be in original condition with original packaging."
    },
    {
      id: 2,
      question: "Do you offer assembly services?",
      answer: "Yes, we provide white-glove delivery and assembly service for all furniture pieces at no additional cost."
    },
    {
      id: 3,
      question: "How long does delivery take?",
      answer: "Standard delivery takes 2-4 weeks. Express delivery options are available for select items."
    },
    {
      id: 4,
      question: "Do you offer financing options?",
      answer: "Yes, we offer flexible financing options with 0% APR for qualified customers on purchases over $500."
    },
    {
      id: 5,
      question: "What materials do you use?",
      answer: "We use premium materials including solid wood, high-grade metals, and sustainable fabrics sourced responsibly."
    }
  ];

  const toggleFaq = (faqId) => {
    setOpenFaq(openFaq === faqId ? null : faqId);
  };

  return (
    <section className="about-section">
      <div className="container">
        {/* Hero Image */}
        <div className="about-hero">
          <div className="hero-image">
            <img src={BigRoom} alt="Modern green furniture setup" />
            <div className="hero-overlay">
              <div className="hero-content">
                <h3 className="hero-title">Work Space Friendly Furniture</h3>
                <button className="view-products-btn">
                  View All Products
                  <span className="arrow-icon">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* What Sets Us Apart */}
        <div className="features-section">
          <h2 className="section-title">What sets us Apart?</h2>
          
          <div className="features-content">
            {/* Features List */}
            <div className="features-list">
              {features.map((feature, index) => (
                <div key={feature.id} className="feature-item">
                  <div className="feature-number">{index + 1}.</div>
                  <div className="feature-content">
                    <h4 className="feature-title">{feature.title}</h4>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Feature Image */}
            <div className="feature-image">
              <img src={ModernKitchen} alt="Modern kitchen interior" />
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <div className="faq-header">
            <h2 className="faq-title">You've Got Questions & we've got the Answers</h2>
            <p className="faq-subtitle">Still have a question in mind ?</p>
          </div>

          <div className="faq-list">
            {faqs.map((faq) => (
              <div key={faq.id} className={`faq-item ${openFaq === faq.id ? 'active' : ''}`}>
                <button 
                  className="faq-question"
                  onClick={() => toggleFaq(faq.id)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon">
                    {openFaq === faq.id ? '−' : '+'}
                  </span>
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-cta">
            <button className="contact-btn">Contact Us</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;