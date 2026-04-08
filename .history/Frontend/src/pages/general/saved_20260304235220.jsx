import React, { useState, useEffect } from 'react';
import './saved.css';
import { useNavigate } from 'react-router-dom';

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

  return (
    <div className="saved-page">
      <div className="saved-header">
        <h1>Saved Videos</h1>
      </div>

      {savedVideos.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔖</div>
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
          <span className="nav-icon">🏠</span>
          <span className="nav-label">home</span>
        </button>
        <button className="nav-item active" onClick={() => navigate('/saved')}>
          <span className="nav-icon">🔖</span>
          <span className="nav-label">saved</span>
        </button>
      </nav>
    </div>
  );
};

export default Saved;
