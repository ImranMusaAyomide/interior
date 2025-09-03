import React from 'react';
import './FeaturedSections.css';
import FeatureImg from '../assets/featured-room.svg';
import chair1 from '../assets/chairs1.svg';
import chair2 from '../assets/chairs2.svg';
import chair3 from '../assets/chairs3.svg';
import chair4 from '../assets/chairs4.svg';
import chair5 from '../assets/chairs5.svg';
import chair6 from '../assets/chairs6.svg';

const FeaturedSections = () => {
  const collections = [
    {
      id: 1,
      name: 'Riley Armrest Chair',
      price: '$180.01',
      image: chair1, // Update with your image path
      isNew: true,
      isOnSale: false
    },
    {
      id: 2,
      name: 'Riley Armrest Chair',
      price: '$180.01',
      image: chair2, // Update with your image path
      isNew: true,
      isOnSale: true
    },
    {
      id: 3,
      name: 'Riley Armrest Chair',
      price: '$180.01',
      image: chair3, // Update with your image path
      isNew: true,
      isOnSale: false
    },
    {
      id: 4,
      name: 'Riley Armrest Chair',
      price: '$180.01',
      image: chair4, // Update with your image path
      isNew: true,
      isOnSale: false
    },
    {
      id: 5,
      name: 'Riley Armrest Chair',
      price: '$180.01',
      image: chair5, // Update with your image path
      isNew: true,
      isOnSale: true
    },
    {
      id: 6,
      name: 'Riley Armrest Chair',
      price: '$180.01',
      image: chair6, // Update with your image path
      isNew: true,
      isOnSale: false
    }
  ];

  return (
    <div className="featured-sections">
      {/* Featured Categories Section */}
      <section className="featured-categories">
        <div className="container">
          <h2 className="section-title">Featured Categories</h2>
          <div className="categories-content">
            <div className="category-text">
              <h3 className="category-heading">Explore by the way you live</h3>
              <p className="category-description">
                At FurniFine we believe furniture should do more than fill a space. It should elevate it. 
                Our mission is to blend functional design with timeless appeal, all at an honest price.
              </p>
            </div>
            <div className="category-image">
              <img src={FeatureImg} alt="Featured room setup" />
            </div>
          </div>
        </div>
      </section>

      {/* New Collections Section */}
      <section className="new-collections">
        <div className="container">
          <div className="collections-header">
            <h2 className="section-title">Our New Collections</h2>
            <div className="collections-nav">
                <input type="text"  className='input' placeholder='Search' />
            </div>
          </div> 
          
          <div className="collections-grid">
            {collections.map((item) => (
              <div key={item.id} className="collection-card">
                <div className="card-image">
                  <img src={item.image} alt={item.name} />
                  <div className="card-badges">
                    {item.isNew && <span className="badge new-badge">New</span>}
                    {item.isOnSale && <span className="badge sale-badge">Sale</span>}
                  </div>
                  <div className="card-actions">
                    <button className="action-btn favorite-btn">
                      <span className="heart-icon">🤍</span>
                    </button>
                    <button className="action-btn cart-btn">
                      <span className="cart-icon">🛒</span>
                    </button>
                  </div>
                </div>
                <div className="card-info">
                  <h4 className="card-title">{item.name}</h4>
                  <p className="card-price">{item.price}</p>
                  <div className="card-rating">
                    <span className="stars">⭐⭐⭐⭐⭐</span>
                    <span className="rating-text">Five Stars</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
                    <button className='downbtn'>See Recomendations</button>
    </div>
  );
};

export default FeaturedSections;