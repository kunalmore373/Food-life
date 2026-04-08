import React, { useState, useEffect, useRef } from 'react';
import './home.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const Home = () => {
  const navigate = useNavigate();

  const [videos, setVideos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likes, setLikes] = useState({});
  const [saves, setSaves] = useState({});
  const [comments, setComments] = useState({});
  const containerRef = useRef(null);

  // Fetch videos from backend API
  useEffect(() => {
    const source = axios.CancelToken.source();

    const fetchVideos = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:3000/api/food/', {
          withCredentials: true,
          cancelToken: source.token,
        });

        if (response.data && response.data.foodItems) {
          const mapped = response.data.foodItems.map((item) => ({
            _id: item._id,
            src: item.video,
            description: item.description || '',
            storeName: item.foodPartner?.businessName || item.foodPartner?.name || 'Unknown Store',
            partnerName: item.foodPartner?.name || item.foodPartner?.email || 'Partner',
            partnerDescription: item.foodPartner?.description || '',
            foodPartnerId: item.foodPartner?._id || null,
          }));
          console.log('Fetched videos:', mapped.map(v => ({id: v._id, src: v.src}))); // debug
          setVideos(mapped);
          setError(null);
        } else {
          setVideos([]);
        }
      } catch (err) {
        if (axios.isCancel(err)) return;
        console.error('Error fetching videos:', err.response?.data || err.message);
        setError(err.response?.data?.message || 'Failed to load videos.');
        setVideos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
    return () => source.cancel('Component unmounted');
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || videos.length === 0) return;

    // Use IntersectionObserver for more reliable visibility detection
    const observer = new IntersectionObserver(
      (entries) => {
        let maxRatio = 0;
        let visibleIndex = 0;
        
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            visibleIndex = parseInt(entry.target.dataset.index, 10);
          }
        });
        
        if (maxRatio > 0) {
          setCurrentIndex(visibleIndex);
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1], root: container }
    );

    const items = container.querySelectorAll('.reel-item');
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [videos]);

 

  const currentVideo = videos[currentIndex];

  const handleVisitStore = () => {
    if (!currentVideo) return;
    console.log(`Visiting store: ${currentVideo.storeName}`);
    // Navigate to store page or open modal
    if (currentVideo.foodPartnerId) navigate(`/food-partner/${currentVideo.foodPartnerId}`);
  };

  const handleLike = () => {
    const videoId = currentVideo._id;
    const isLiked = likes[videoId];
    setLikes(prev => ({
      ...prev,
      [videoId]: !isLiked
    }));
  };

  const handleSave = () => {
    const videoId = currentVideo._id;
    const isSaved = saves[videoId];
    setSaves(prev => ({
      ...prev,
      [videoId]: !isSaved
    }));
  };

  const handleCommentClick = () => {
    console.log('Open comments modal');
  };

  if (loading) {
    return <div className="loading">Loading videos...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (videos.length === 0) {
    return <div className="empty">No videos available.</div>;
  }
  return (
    <div className="video-reel-container" ref={containerRef}>
      {videos.map((video, index) => (
        <ReelItem
          key={video._id}
          video={video}
          isActive={index === currentIndex}
          data-index={index}
        />
      ))}
      
      {/* Right side engagement metrics */}
      <div className="engagement-sidebar">
        <div className="engagement-item" onClick={handleLike}>
          <div className="engagement-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.001 4.52853C14.35 2.42 17.98 2.49 20.2426 4.75736C22.5053 7.02472 22.583 10.637 20.4786 12.993L11.9999 21.485L3.52138 12.993C1.41705 10.637 1.49571 7.01901 3.75736 4.75736C6.02157 2.49315 9.64519 2.41687 12.001 4.52853ZM18.827 6.1701C17.3279 4.66794 14.9076 4.60701 13.337 6.01687L12.0019 7.21524L10.6661 6.01781C9.09098 4.60597 6.67506 4.66808 5.17157 6.17157C3.68183 7.66131 3.60704 10.0473 4.97993 11.6232L11.9999 18.6543L19.0201 11.6232C20.3935 10.0467 20.319 7.66525 18.827 6.1701Z"></path></svg></div>
          <div className="engagement-count">{likes[currentVideo?._id] ? (Math.random() * 100 | 0) + 50 : Math.random() * 100 | 0}</div>
        </div>
        
        <div className="engagement-item" onClick={handleSave}>
          <div className="engagement-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M5 2H19C19.5523 2 20 2.44772 20 3V22.1433C20 22.4194 19.7761 22.6434 19.5 22.6434C19.4061 22.6434 19.314 22.6168 19.2344 22.5669L12 18.0313L4.76559 22.5669C4.53163 22.7136 4.22306 22.6429 4.07637 22.4089C4.02647 22.3293 4 22.2373 4 22.1433V3C4 2.44772 4.44772 2 5 2ZM18 4H6V19.4324L12 15.6707L18 19.4324V4Z"></path></svg></div>
          <div className="engagement-count">{saves[currentVideo?._id] ? (Math.random() * 50 | 0) + 20 : Math.random() * 50 | 0}</div>
        </div>
        
        <div className="engagement-item" onClick={handleCommentClick}>
          <div className="engagement-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10 3H14C18.4183 3 22 6.58172 22 11C22 15.4183 18.4183 19 14 19V22.5C9 20.5 2 17.5 2 11C2 6.58172 5.58172 3 10 3ZM12 17H14C17.3137 17 20 14.3137 20 11C20 7.68629 17.3137 5 14 5H10C6.68629 5 4 7.68629 4 11C4 14.61 6.46208 16.9656 12 19.4798V17Z"></path></svg></div>
          <div className="engagement-count">{Math.random() * 100 | 0}</div>
        </div>
      </div>

      {/* Bottom description and visit store */}
      <div className="bottom-bar-container">
        <div className="store-info">
          <div className="store-name">{currentVideo.storeName}</div>
          <div className="food-description">
            {currentVideo.description}
          </div>
        </div>
        <button className="visit-store-btn" onClick={handleVisitStore}>visit store</button>
      </div>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button className="nav-item active" onClick={() => navigate('/')}>
          <span className="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M21 20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V9.48907C3 9.18048 3.14247 8.88917 3.38606 8.69972L11.3861 2.47749C11.7472 2.19663 12.2528 2.19663 12.6139 2.47749L20.6139 8.69972C20.8575 8.88917 21 9.18048 21 9.48907V20ZM19 19V9.97815L12 4.53371L5 9.97815V19H19Z"></path></svg></span>
          <span className="nav-label">home</span>
        </button>
        <button className="nav-item" onClick={() => navigate('/saved')}>
          <span className="nav-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M5 2H19C19.5523 2 20 2.44772 20 3V22.1433C20 22.4194 19.7761 22.6434 19.5 22.6434C19.4061 22.6434 19.314 22.6168 19.2344 22.5669L12 18.0313L4.76559 22.5669C4.53163 22.7136 4.22306 22.6429 4.07637 22.4089C4.02647 22.3293 4 22.2373 4 22.1433V3C4 2.44772 4.44772 2 5 2ZM18 4H6V19.4324L12 15.6707L18 19.4324V4Z"></path></svg></span>
          <span className="nav-label">saved</span>
        </button>
      </nav>
    </div>
  );
};

const ReelItem = ({ video, isActive, onLike, onSave, onComment, isLiked, isSaved, ...props }) => {
  const videoRef = useRef(null);
  const [showLikeAnimation, setShowLikeAnimation] = useState(false);

  // Play/pause based on isActive prop directly
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isActive) {
      videoElement.play().catch(err => {
        console.error('Play failed:', err.message);
      });
    } else {
      videoElement.pause();
      videoElement.currentTime = 0; // Reset video to beginning when not active
    }
  }, [isActive]);

  // Handle double click to like
  const handleDoubleClick = () => {
    if (!isLiked) {
      onLike();
      setShowLikeAnimation(true);
      setTimeout(() => setShowLikeAnimation(false), 1000);
    }
  };

  return (
    <div className="reel-item" {...props}>
      <video
        ref={videoRef}
        src={video.src}
        crossOrigin="anonymous"
        preload="metadata"
        muted
        loop
        playsInline
        onCanPlay={() => {
          if (isActive) {
            videoRef.current.play().catch(err => console.error('Play failed:', err));
          }
        }}
        onError={(e) => {
          const err = videoRef.current?.error;
          console.error('Video load error:', { id: video._id, src: video.src, mediaError: err, event: e });
        }}
        onLoadedMetadata={() => {
          try { console.log('Video metadata loaded', { id: video._id, src: video.src, duration: videoRef.current?.duration }); } catch (e) {}
        }}
        onDoubleClick={handleDoubleClick}
        className="video-player"
        aria-label={`Video for ${video.storeName}`}
      />
      
      {/* Like animation overlay */}
      {showLikeAnimation && (
        <div className="like-animation">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.001 4.52853C14.35 2.42 17.98 2.49 20.2426 4.75736C22.5053 7.02472 22.583 10.637 20.4786 12.993L11.9999 21.485L3.52138 12.993C1.41705 10.637 1.49571 7.01901 3.75736 4.75736C6.02157 2.49315 9.64519 2.41687 12.001 4.52853ZM18.827 6.1701C17.3279 4.66794 14.9076 4.60701 13.337 6.01687L12.0019 7.21524L10.6661 6.01781C9.09098 4.60597 6.67506 4.66808 5.17157 6.17157C3.68183 7.66131 3.60704 10.0473 4.97993 11.6232L11.9999 18.6543L19.0201 11.6232C20.3935 10.0467 20.319 7.66525 18.827 6.1701Z"></path>
          </svg>
        </div>
      )}
      
      {/* Right side engagement metrics - inside the video */}
      <div className="engagement-sidebar">
        <div className="engagement-item" onClick={onLike}>
          <div className={`engagement-icon ${isLiked ? 'liked' : ''}`}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={isLiked ? "#ff4757" : "currentColor"}>
              <path d="M12.001 4.52853C14.35 2.42 17.98 2.49 20.2426 4.75736C22.5053 7.02472 22.583 10.637 20.4786 12.993L11.9999 21.485L3.52138 12.993C1.41705 10.637 1.49571 7.01901 3.75736 4.75736C6.02157 2.49315 9.64519 2.41687 12.001 4.52853ZM18.827 6.1701C17.3279 4.66794 14.9076 4.60701 13.337 6.01687L12.0019 7.21524L10.6661 6.01781C9.09098 4.60597 6.67506 4.66808 5.17157 6.17157C3.68183 7.66131 3.60704 10.0473 4.97993 11.6232L11.9999 18.6543L19.0201 11.6232C20.3935 10.0467 20.319 7.66525 18.827 6.1701Z"></path>
            </svg>
          </div>
          <div className="engagement-count">{Math.random() * 100 | 0}</div>
        </div>
        
        <div className="engagement-item" onClick={onSave}>
          <div className={`engagement-icon ${isSaved ? 'saved' : ''}`}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={isSaved ? "#ffd700" : "currentColor"}>
              <path d="M5 2H19C19.5523 2 20 2.44772 20 3V22.1433C20 22.4194 19.7761 22.6434 19.5 22.6434C19.4061 22.6434 19.314 22.6168 19.2344 22.5669L12 18.0313L4.76559 22.5669C4.53163 22.7136 4.22306 22.6429 4.07637 22.4089C4.02647 22.3293 4 22.2373 4 22.1433V3C4 2.44772 4.44772 2 5 2ZM18 4H6V19.4324L12 15.6707L18 19.4324V4Z"></path>
            </svg>
          </div>
          <div className="engagement-count">{Math.random() * 50 | 0}</div>
        </div>
        
        <div className="engagement-item" onClick={onComment}>
          <div className="engagement-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 3H14C18.4183 3 22 6.58172 22 11C22 15.4183 18.4183 19 14 19V22.5C9 20.5 2 17.5 2 11C2 6.58172 5.58172 3 10 3ZM12 17H14C17.3137 17 20 14.3137 20 11C20 7.68629 17.3137 5 14 5H10C6.68629 5 4 7.68629 4 11C4 14.61 6.46208 16.9656 12 19.4798V17Z"></path>
            </svg>
          </div>
          <div className="engagement-count">{Math.random() * 100 | 0}</div>
        </div>
      </div>
      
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
