import React from 'react';
import './FoodPartnerBar.css';
import { Link } from 'react-router-dom';

const FoodPartnerBar = ({
  icon,
  businessName,
  displayName,
  description,
  onVisitStore,
  theme = 'light'
}) => {
  return (
    <div className={`food-partner-bar ${theme}`} role="complementary" aria-label="Food partner information">
      <div className="partner-icon">
        {icon ? <img src={icon} alt={`${businessName} icon`} /> : <div className="default-icon">🍽️</div>}
      </div>
      <div className="partner-info">
        <div className="business-name">{businessName}</div>
        <div className="display-name">{displayName}</div>
        <div className="description">{description}</div>
      </div>
      <button
        className="visit-store-btn"
        onClick={onVisitStore}
        aria-label={`Visit ${businessName} store`}
        tabIndex={0}
      >
        Visit Store
      </button>
    </div>
  );
};

export default FoodPartnerBar;