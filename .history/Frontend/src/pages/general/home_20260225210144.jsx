import React, { useState, useEffect, useRef } from 'react';
import './home.css';
import FoodPartnerBar from './FoodPartnerBar';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const Home = () => {
  const navigate = useNavigate();

  const [videos, setVideos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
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

 

  const currentVideo = videos[currentIndex];

  const handleVisitStore = () => {
    if (!currentVideo) return;
    console.log(`Visiting store: ${currentVideo.storeName}`);
    // Navigate to store page or open modal
    if (currentVideo.foodPartnerId) navigate(`/food-partner/${currentVideo.foodPartnerId}`);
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
          rootRef={containerRef}
        />
      ))}
      <div className="bottom-bar-container">
        <div className="food-description">
          Description: {currentVideo.description}
        </div>
        <FoodPartnerBar
          icon={null} // Use default icon
          businessName={currentVideo.storeName}
          displayName={currentVideo.partnerName}
          description={currentVideo.partnerDescription}
          onVisitStore={handleVisitStore}
          theme="light" // or "dark"
        />
      </div>
    </div>
  );
};

const ReelItem = ({ video, isActive, rootRef }) => {
  const videoRef = useRef(null);
  const wrapperRef = useRef(null);
  const [fallbackUrl, setFallbackUrl] = useState(null);

  useEffect(() => {
    // Play the video if it's active, pause otherwise
    const videoElement = videoRef.current;
    if (!videoElement) return;

    // Use Intersection Observer to play/pause video based on visibility inside the scroll container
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
      { threshold: 0.5, root: rootRef?.current || null }
    );

    const target = wrapperRef.current || videoElement;
    if (target) observer.observe(target);
    return () => observer.disconnect();
  }, [isActive]);

  // If video fails to load (e.g., missing extension or content-type issues), try fetching as blob and use object URL
  useEffect(() => {
    let revoked = false;
    if (!video.src) return;

    const tryBlobFallback = async () => {
      try {
        const resp = await fetch(video.src, { mode: 'cors' });
        if (!resp.ok) throw new Error(`Fetch failed: ${resp.status}`);
        const contentType = resp.headers.get('content-type') || '';
        if (contentType.startsWith('video/')) {
          // server serves correct MIME; nothing to do
          return;
        }
        const blob = await resp.blob();
        const url = URL.createObjectURL(blob);
        if (videoRef.current && !revoked) {
          setFallbackUrl(url);
          videoRef.current.src = url;
          console.warn('Using blob fallback for video', video._id);
        } else {
          URL.revokeObjectURL(url);
        }
      } catch (err) {
        console.error('Blob fallback failed for video', video._id, err.message || err);
      }
    };

    // attempt fallback after small delay so browser first tries native load
    const t = setTimeout(tryBlobFallback, 1200);
    return () => {
      revoked = true;
      clearTimeout(t);
      if (fallbackUrl) URL.revokeObjectURL(fallbackUrl);
    };
  }, [video.src]);

  return (
    <div className="reel-item" ref={wrapperRef}>
      <video
        ref={videoRef}
        src={video.src}
        crossOrigin="anonymous"
        preload="metadata"
        muted
        loop
        playsInline
        autoPlay={isActive}
        onError={(e) => {
          const err = videoRef.current?.error;
          console.error('Video load error:', { id: video._id, src: video.src, mediaError: err, event: e });
        }}
        onLoadedMetadata={() => {
          try { console.log('Video metadata loaded', { id: video._id, src: video.src, duration: videoRef.current?.duration }); } catch (e) {}
        }}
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
