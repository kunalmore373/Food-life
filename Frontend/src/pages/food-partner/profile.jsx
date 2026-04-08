import React, { useState, useEffect, useRef } from 'react';
import './profile.css';
import { useParams, useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { foodPartner, logout } = useAuth();
    const [profileData, setProfileData] = useState(null);
    const [ videos , setVideos ] = useState ( [] );
    const fileInputRef = useRef(null);

    const isOwner = foodPartner && foodPartner.id === id;

    useEffect(() => {
        axiosInstance.get(`/food-partner/${id}`)
            .then(response => {
                setProfileData(response.data.foodPartner);
                setVideos(response.data.foodPartner.foodItems);
            })
            .catch(err => {
                console.error('failed fetching partner profile', err);
            });
    }, [id]);

    const handleLogout = async () => {
        await logout('partner');
        navigate('/');
    };

    const handleLogoUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('logo', file);

        try {
            const res = await axiosInstance.post('/food-partner/logo', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setProfileData(prev => ({ ...prev, logo: res.data.logo }));
        } catch (err) {
            console.error('Failed to upload logo', err);
            alert("Failed to upload logo.");
        }
    };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar-wrapper" onClick={() => isOwner && fileInputRef.current.click()} style={{ cursor: isOwner ? 'pointer' : 'default' }}>
            <img className="profile-avatar" src={profileData?.logo || "https://images.unsplash.com/photo-1754653099086-3bddb9346d37?w=500&auto=format&fit=crop&q=60"} alt="Logo" />
            {isOwner && <div style={{ fontSize: '0.8rem', textAlign: 'center', marginTop: '4px', color: '#ff4757' }}>Change Logo</div>}
          </div>
          <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept="image/*" onChange={handleLogoUpload} />

          <div className="profile-info">
            <h2 className="business-name">{profileData?.businessName}</h2>
            <p className="partner-name">Owned by {profileData?.name}</p>
          </div>
          {isOwner && (
              <div style={{ marginLeft: 'auto' }}>
                  <button onClick={handleLogout} style={{ padding: '0.5rem 1rem', background: '#ff4757', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
                  <button onClick={() => navigate('/create-food')} style={{ padding: '0.5rem 1rem', background: '#2ed573', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginLeft: '5px' }}>Upload Video</button>
              </div>
          )}
        </div>

        <div className="profile-body">
          <p className="description">
            {profileData?.address || 'No address available.'}
          </p>

          <div className="stats">
            <div className="stat">
              <div className="stat-value">{videos.length}</div>
              <div className="stat-label">Videos</div>
            </div>
          </div>
          
          <div className="video-section">
            <h3 className="section-title">Available Videos</h3>
            <div className="video-grid">
              {videos && videos.length > 0 ? (
                videos.map(item => (
                  <div
                    key={item._id}
                    className="video-card"
                    onMouseEnter={e => {
                      const vid = e.currentTarget.querySelector('video');
                      vid?.play().catch(() => {});
                    }}
                    onMouseLeave={e => {
                      const vid = e.currentTarget.querySelector('video');
                      if (vid) {
                        vid.pause();
                        vid.currentTime = 0;
                      }
                    }}
                  >
                    <video
                      src={item.video}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="video-element"
                    />
                  </div>
                ))
              ) : (
                <p className="no-videos">No videos available.</p>
              )}
            </div>
          </div>
        </div>
      </div>
{/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button className="nav-item" onClick={() => navigate('/')}>
          <span className="nav-label">Home</span>
        </button>
      </nav>
    </div>
  );
};

export default Profile;
