import React from 'react';
import { useState, useEffect } from 'react';    
import './profile.css';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
    const { id } = useParams();
    const [profileData, setProfileData] = useState(null);
    const [ videos , setVideos ] = useState ( [] ) ;  

    useEffect(() => {
        axios.get(`http://localhost:3000/api/food-partner/${id}`, { withCredentials: true })
            .then(response => {
                console.log('profile response', response.data);
                setProfileData(response.data.foodPartner);
                setVideos(response.data.foodPartner.foodItems);
            })
            .catch(err => {
                console.error('failed fetching partner profile', err);
            });
    }, [id]);

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <img className="profile-avatar" src="https://images.unsplash.com/photo-1754653099086-3bddb9346d37?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Nnx8fGVufDB8fHx8fA%3D%3D" alt="" />
          <div className="profile-info">
            <h2 className="business-name">{profileData?.businessName}</h2>
            <p className="partner-name">Owned by {profileData?.name}</p>
          </div>
        </div>

        <div className="profile-body">
          <p className="description">
            {profileData?.address || 'No address available.'}
          </p>

          <div className="stats">
            <div className="stat">
              <div className="stat-value">{profileData?.totalMeals}</div>
              <div className="stat-label">Items</div>
            </div>
            <div className="stat">
              <div className="stat-value">{profileData?.customerServed}</div>
              <div className="stat-label">Followers</div>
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
    </div>
  );
};

export default Profile;
