import React, { useState, useEffect, useRef } from 'react';
import './home.css';
import axiosInstance from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';


const Home = () => {
  const navigate = useNavigate();
  const { user, foodPartner } = useAuth(); // getting global user to check if needs to prompt login

  const [videos, setVideos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // For Comments Modal
  const [showComments, setShowComments] = useState(false);
  const [currentComments, setCurrentComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  
  const [searchQuery, setSearchQuery] = useState("");

  const containerRef = useRef(null);

  // Fetch videos from backend API
  const fetchVideos = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/food/?search=${encodeURIComponent(searchQuery)}`);

      if (response.data && response.data.foodItems) {
          const mapped = response.data.foodItems.map((item) => ({
            _id: item._id,
            src: item.video,
            description: item.description || '',
            storeName: item.foodPartner?.businessName || item.foodPartner?.name || 'Unknown Store',
            partnerName: item.foodPartner?.name || item.foodPartner?.email || 'Partner',
            partnerDescription: item.foodPartner?.description || '',
            foodPartnerId: item.foodPartner?._id || null,
            likesCount: item.likesCount || 0,
            savesCount: item.savesCount || 0,
            commentsCount: item.commentsCount || 0,
            isLiked: item.isLiked || false,
            isSaved: item.isSaved || false
          }));
          setVideos(mapped);
          setError(null);
        } else {
          setVideos([]);
        }
      } catch (err) {
        console.error('Error fetching videos:', err.response?.data || err.message);
        setError(err.response?.data?.message || 'Failed to load videos. Please login if you haven\'t.');
        setVideos([]);
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
      fetchVideos();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchVideos();
    }

  useEffect(() => {
    const container = containerRef.current;
    if (!container || videos.length === 0) return;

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
    if (currentVideo.foodPartnerId) navigate(`/food-partner/${currentVideo.foodPartnerId}`);
  };

  const handleLike = async () => {
    if (!user) {
      alert("Please login as a user to like videos");
      return;
    }
    const videoId = currentVideo._id;
    try {
      await axiosInstance.post('/food/like', { foodId: videoId });
      setVideos(prev => prev.map(v => {
        if(v._id === videoId) {
           const wasLiked = v.isLiked;
           return { ...v, isLiked: !wasLiked, likesCount: wasLiked ? Math.max(0, v.likesCount - 1) : v.likesCount + 1 };
        }
        return v;
      }));
    } catch(err) {
      console.error(err);
    }
  };

  const handleSave = async () => {
    if (!user) {
      alert("Please login as a user to save videos");
      return;
    }
    const videoId = currentVideo._id;
    try {
      await axiosInstance.post('/food/save', { foodId: videoId });
      setVideos(prev => prev.map(v => {
        if(v._id === videoId) {
           const wasSaved = v.isSaved;
           return { ...v, isSaved: !wasSaved, savesCount: wasSaved ? Math.max(0, v.savesCount - 1) : v.savesCount + 1 };
        }
        return v;
      }));
    } catch(err) {
      console.error(err);
    }
  };

  const handleCommentClick = async () => {
    if (!user) {
       alert("Please login as a user to comment");
       return;
    }
    setShowComments(true);
    const videoId = currentVideo._id;
    try {
       const res = await axiosInstance.get(`/comments/${videoId}`);
       setCurrentComments(res.data.comments || []);
    } catch(err) {
       console.error("Error fetching comments", err);
    }
  };

  const postComment = async (e) => {
    e.preventDefault();
    if(!newComment.trim()) return;
    const videoId = currentVideo._id;
    try {
      const res = await axiosInstance.post('/comments/', { foodId: videoId, text: newComment });
      setCurrentComments(prev => [res.data.comment, ...prev]);
      setNewComment("");
      // Update count
      setVideos(prev => prev.map(v => v._id === videoId ? { ...v, commentsCount: v.commentsCount + 1 } : v));
    } catch(err) {
      console.error("Error posting comment", err);
    }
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
      <form onSubmit={handleSearch} className="search-bar">
        <input 
          type="text" 
          placeholder="Search for food or partners..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {videos.map((video, index) => (
        <ReelItem
          key={video._id}
          video={video}
          isActive={index === currentIndex}
          data-index={index}
          onLike={handleLike}
          onSave={handleSave}
          onComment={handleCommentClick}
          isLiked={likes[video._id]}
          isSaved={saves[video._id]}
        />
      ))}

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

      {/* Comments overlay */}
      {showComments && (
          <div className="comments-modal">
             <div className="comments-header">
                <h3>Comments</h3>
                <button onClick={() => setShowComments(false)}>Close</button>
             </div>
             <div className="comments-list">
                 {currentComments.length === 0 ? <p>No comments yet.</p> : null}
                 {currentComments.map(c => (
                     <div key={c._id} className="comment-item">
                         <strong>{c.user?.username || 'User'}</strong>
                         <p>{c.text}</p>
                     </div>
                 ))}
             </div>
             <form onSubmit={postComment} className="comment-form">
                 <input type="text" value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Add a comment..." required />
                 <button type="submit">Post</button>
             </form>
          </div>
      )}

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
          <div className={`engagement-icon ${video.isLiked ? 'liked' : ''}`}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={video.isLiked ? "#ff4757" : "currentColor"}>
              <path d="M12.001 4.52853C14.35 2.42 17.98 2.49 20.2426 4.75736C22.5053 7.02472 22.583 10.637 20.4786 12.993L11.9999 21.485L3.52138 12.993C1.41705 10.637 1.49571 7.01901 3.75736 4.75736C6.02157 2.49315 9.64519 2.41687 12.001 4.52853ZM18.827 6.1701C17.3279 4.66794 14.9076 4.60701 13.337 6.01687L12.0019 7.21524L10.6661 6.01781C9.09098 4.60597 6.67506 4.66808 5.17157 6.17157C3.68183 7.66131 3.60704 10.0473 4.97993 11.6232L11.9999 18.6543L19.0201 11.6232C20.3935 10.0467 20.319 7.66525 18.827 6.1701Z"></path>
            </svg>
          </div>
          <div className="engagement-count">{video.likesCount}</div>
        </div>
        
        <div className="engagement-item" onClick={onSave}>
          <div className={`engagement-icon ${video.isSaved ? 'saved' : ''}`}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={video.isSaved ? "#ffd700" : "currentColor"}>
              <path d="M5 2H19C19.5523 2 20 2.44772 20 3V22.1433C20 22.4194 19.7761 22.6434 19.5 22.6434C19.4061 22.6434 19.314 22.6168 19.2344 22.5669L12 18.0313L4.76559 22.5669C4.53163 22.7136 4.22306 22.6429 4.07637 22.4089C4.02647 22.3293 4 22.2373 4 22.1433V3C4 2.44772 4.44772 2 5 2ZM18 4H6V19.4324L12 15.6707L18 19.4324V4Z"></path>
            </svg>
          </div>
          <div className="engagement-count">{video.savesCount}</div>
        </div>
        
        <div className="engagement-item" onClick={onComment}>
          <div className="engagement-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 3H14C18.4183 3 22 6.58172 22 11C22 15.4183 18.4183 19 14 19V22.5C9 20.5 2 17.5 2 11C2 6.58172 5.58172 3 10 3ZM12 17H14C17.3137 17 20 14.3137 20 11C20 7.68629 17.3137 5 14 5H10C6.68629 5 4 7.68629 4 11C4 14.61 6.46208 16.9656 12 19.4798V17Z"></path>
            </svg>
          </div>
          <div className="engagement-count">{video.commentsCount}</div>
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
