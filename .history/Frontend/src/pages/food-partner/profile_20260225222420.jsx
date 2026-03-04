import React from 'react';
import { useState, useEffect } from 'react';    
import './profile.css';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
    const { id } = useParams();
    const [profileData, setProfileData] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await axios.get(`http://localhost:3000/api/food-partner/${id}`, {
                    withCredentials: true,
                });
                setProfileData(response.data.foodPartner);
            } catch (err) {
                console.error('Error fetching profile:', err.response?.data || err.message);
            }
        };
        fetchProfile();
    }, [id]);

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar">FP</div>
          <div className="profile-info">
            <h2 className="business-name">{profileData?.businessName}</h2>
            <p className="partner-name">Owned by {profileData?.name}</p>
            <div className="actions">
              <button className="btn btn-primary">Edit Profile</button>
            </div>
          </div>
        </div>

        <div className="profile-body">
          <p className="description">
            This is a short description about the food partner. Keep it concise and
            informative so visitors know what you offer.
          </p>

          <div className="stats">
            <div className="stat">
              <div className="stat-value">120</div>
              <div className="stat-label">Items</div>
            </div>
            <div className="stat">
              <div className="stat-value">4.8</div>
              <div className="stat-label">Rating</div>
            </div>
            <div className="stat">
              <div className="stat-value">1.2k</div>
              <div className="stat-label">Followers</div>
            </div>
          </div>
          
          <div className="video-section">
            <h3 className="section-title">Available Videos</h3>
            <div className="video-grid">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="video-card">video</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
