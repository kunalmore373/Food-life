import React, { useState, useEffect } from 'react';
import './saved.css';
import { useNavigate } from 'react-router-dom';
import FoodPartnerBar from '../general/FoodPartnerBar';

const Saved = () => {
  const navigate = useNavigate();
  const [savedVideos, setSavedVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch saved videos from local storage or backend
    try {
      const saved = localStorage.getItem('savedVideos');
      setSavedVideos(saved ? JSON.parse(saved) : []);
    } catch (err) {
      console.error('Error loading saved videos:', err);
      setSavedVideos([]);
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return <div className="saved-page"><div className="loading">Loading saved videos...</div></div>;
  }

  // determine partner info from first saved video
  const firstVideo = savedVideos[0];
  const partnerProps = firstVideo
    ? {
        businessName: firstVideo.storeName || 'Partner Store',
        displayName: firstVideo.partnerName || '',
        description: firstVideo.description || '',
        onVisitStore: () => navigate(`/food-partner/${firstVideo.foodPartnerId}`),
      }
    : null;

  return (
    <div className="saved-page">
      {partnerProps && <FoodPartnerBar {...partnerProps} theme="light" />}
      <div className="saved-header">
        <h1>Saved Videos</h1>
      </div>

      {savedVideos.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M5 2H19C19.5523 2 20 2.44772 20 3V22.1433C20 22.4194 19.7761 22.6434 19.5 22.6434C19.4061 22.6434 19.314 22.6168 19.2344 22.5669L12 18.0313L4.76559 22.5669C4.53163 22.7136 4.22306 22.6429 4.07637 22.4089C4.02647 22.3293 4 22.2373 4 22.1433V3C4 2.44772 4.44772 2 5 2ZM18 4H6V19.4324L12 15.6707L18 19.4324V4Z"></path></svg></div>
          <p>No saved videos yet</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Explore Videos
          </button>
        </div>
      ) : (
        <div className="saved-grid">
          {savedVideos.map((video) => (
            <div key={video._id} className="saved-card">
              <div className="card-thumbnail">
                <video src={video.src} crossOrigin="anonymous" />
              </div>
              <div className="card-info">
                <h3>{video.storeName}</h3>
                <p>{video.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button className="nav-item" onClick={() => navigate('/')}>
          <span className="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M21 20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V9.48907C3 9.18048 3.14247 8.88917 3.38606 8.69972L11.3861 2.47749C11.7472 2.19663 12.2528 2.19663 12.6139 2.47749L20.6139 8.69972C20.8575 8.88917 21 9.18048 21 9.48907V20ZM19 19V9.97815L12 4.53371L5 9.97815V19H19Z"></path></svg></span>
          <span className="nav-label">home</span>
        </button>
        <button className="nav-item active" onClick={() => navigate('/saved')}>
          <span className="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M5 2H19C19.5523 2 20 2.44772 20 3V22.1433C20 22.4194 19.7761 22.6434 19.5 22.6434C19.4061 22.6434 19.314 22.6168 19.2344 22.5669L12 18.0313L4.76559 22.5669C4.53163 22.7136 4.22306 22.6429 4.07637 22.4089C4.02647 22.3293 4 22.2373 4 22.1433V3C4 2.44772 4.44772 2 5 2ZM18 4H6V19.4324L12 15.6707L18 19.4324V4Z"></path></svg></span>
          <span className="nav-label">saved</span>
        </button>
      </nav>
    </div>
  );
};

export default Saved;
