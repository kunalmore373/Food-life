import React, { useState, useEffect, useRef } from 'react';
import './home.css';
import FoodPartnerBar from './FoodPartnerBar';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const Home = () => {
  const [videos, setVideos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const containerRef = useRef(null);

  // Fetch videos from API
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('userToken');
        
        if (!token) {
          setError('No authentication token found. Please log in first.');
          setVideos([]);
          setLoading(false);
          return;
        }

        const response = await axios.get('http://localhost:3000/api/food/', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (response.data && response.data.foodItems) {
          // Map API data to component format
          const mappedVideos = response.data.foodItems.map((item) => ({
            _id: item._id,
            src: item.video,
            description: item.description,
            storeName: item.foodPartner?.name || 'Unknown Store',
            partnerName: item.foodPartner?.email || 'Unknown Partner',
            partnerDescription: item.foodPartner?.description || 'No description available',
            foodPartnerName: item.name || 'Unnamed Item'
          }));
          setVideos(mappedVideos);
          setError(null);
        }
      } catch (err) {
        console.error('Error fetching videos:', err.response?.data || err.message);
        setError(err.response?.data?.message || 'Failed to load videos. Please try again later.');
        setVideos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  // Handle scroll to track current video
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const itemHeight = container.clientHeight;
      const newIndex = Math.round(scrollTop / itemHeight);
      setCurrentIndex(newIndex);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const currentVideo = videos[currentIndex] || null;

  const handleVisitStore = () => {
    if (currentVideo) {
      console.log(`Visiting store: ${currentVideo.storeName}`);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="video-reel-container loading-state">
        <div className="loading-message">Loading videos...</div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="video-reel-container error-state">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  // Empty state
  if (videos.length === 0) {
    return (
      <div className="video-reel-container empty-state">
        <div className="empty-message">No videos available at the moment. Please try again later.</div>
      </div>
    );
  }

  return (
    <div className="video-reel-container" ref={containerRef}>
      {videos.map((video, index) => (
        <ReelItem key={video._id} video={video} isActive={index === currentIndex} />
      ))}
      {currentVideo && (
        <div className="bottom-bar-container">
          <div className="food-description">
            {currentVideo.foodPartnerName}: {currentVideo.description}
          </div>
          <FoodPartnerBar
            icon={null}
            businessName={currentVideo.storeName}
            displayName={currentVideo.partnerName}
            description={currentVideo.partnerDescription}
            onVisitStore={handleVisitStore}
            theme="light"
          />
        </div>
      )}
    </div>
  );
};

const ReelItem = ({ video, isActive }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && isActive) {
            videoElement.play();
          } else {
            videoElement.pause();
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(videoElement);
    return () => observer.disconnect();
  }, [isActive]);

  return (
    <div className="reel-item">
      <video
        ref={videoRef}
        src={video.src}
        muted
        loop
        playsInline
        className="video-player"
        aria-label={`Video for ${video.storeName}`}
      />
      <TopOverlay video={video} />
    </div>
  );
};

const TopOverlay = ({ video }) => {
  const handleVisitStore = () => {
    // Navigate to store page or open modal
    console.log(`Visiting store: ${video.storeName}`);
  };

  return (
    <div className="top-overlay">
      {/* <button
        className="visit-store-btn"
        onClick={handleVisitStore}
        aria-label={`Visit ${video.storeName} store`}
        tabIndex={0}
      >
        Visit Store
      </button> */}
    </div>
  );
};

export default Home;
