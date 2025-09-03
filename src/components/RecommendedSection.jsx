// RecommendedSection.jsx
import React from 'react';
import './RecommendedSection.css';
import room1 from '../assets/room1.svg';
import room2 from '../assets/room2.svg';
import room3 from '../assets/room3.svg';

const RecommendedSection = () => {
  const recommendedRooms = [
    {
      id: 1,
      title: 'Living Room Furnitures',
      image: room1,
      category: 'living-room'
    },
    {
      id: 2,
      title: 'Bed Room Furnitures',
      image: room2,
      category: 'bedroom'
    },
    {
      id: 3,
      title: 'Living Room Furnitures',
      image: room3,
      category: 'living-room-alt'
    }
  ];

  return (
    <section className="recommended-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <p className="section-subtitle">See More Collections</p>
          <h2 className="section-title">Recommended With Style</h2>
          <p className="section-description">
            Curated pieces that bring comfort and elegance to your 
            space effortlessly.
          </p>
        </div>

        {/* Recommended Grid */}
        <div className="recommended-grid">
          {recommendedRooms.map((room) => (
            <div key={room.id} className={`room-card room-${room.id}`}>
              <div className="room-image">
                <img src={room.image} alt={room.title} />
                <div className="room-overlay">
                  <div className="room-content">
                    <h3 className="room-title">{room.title}</h3>
                    <button className="view-products-btn">
                      View All Products
                      <span className="arrow-icon">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecommendedSection;