import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import './saved.css'; // Reuse saved.css for styling the grid

const UserProfile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [likedVideos, setLikedVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLiked = async () => {
      try {
        const res = await axiosInstance.get('/food/liked');
        const mapped = (res.data.likedItems || []).map(item => ({
            _id: item._id,
            src: item.video,
            description: item.description,
            storeName: item.foodPartner?.businessName || 'Store'
        }));
        setLikedVideos(mapped);
      } catch (err) {
        console.error('Error loading liked videos:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLiked();
  }, []);

  const handleLogout = async () => {
      await logout('user');
      navigate('/');
  };

  if (loading) {
    return <div className="saved-page"><div className="loading">Loading profile...</div></div>;
  }

  return (
    <div className="saved-page">
      <div className="saved-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
            <h1>{user?.username}'s Profile</h1>
            <p>{user?.email}</p>
        </div>
        <button onClick={handleLogout} style={{ padding: '0.5rem 1rem', background: '#ff4757', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'}}>
          Logout
        </button>
      </div>

      <h2 style={{ padding: '1rem' }}>Liked Videos</h2>
      {likedVideos.length === 0 ? (
        <div className="empty-state">
          <p>No liked videos yet</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Explore Videos
          </button>
        </div>
      ) : (
        <div className="saved-grid">
          {likedVideos.map((video) => (
            <div key={video._id} className="saved-card">
              <div className="card-thumbnail">
                <video src={video.src} crossOrigin="anonymous" muted />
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
          <span className="nav-label">home</span>
        </button>
        <button className="nav-item" onClick={() => navigate('/saved')}>
          <span className="nav-label">saved</span>
        </button>
        <button className="nav-item active" onClick={() => navigate('/profile')}>
          <span className="nav-label">profile</span>
        </button>
      </nav>
    </div>
  );
};

export default UserProfile;
