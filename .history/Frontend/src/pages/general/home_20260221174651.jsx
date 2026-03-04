import React, { useState, useEffect, useRef } from 'react';
import './home.css';
import FoodPartnerBar from './FoodPartnerBar';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const Home = () => {
  // Dummy data for videos - replace with API data
  const navigate = useNavigate();
  // const videos = [
  //   {
  //     id: 1,
  //     src: 'https://ik.imagekit.io/kunalrm/ba0ad9e5-9b40-4af3-9ff1-b10313695c2a_MsaYi09fW', // Placeholder video
  //     description: 'Delicious pizza with fresh ingredients and crispy crust. Perfect for family dinner.',
  //     storeName: 'Pizza Palace',
  //     partnerName: 'Mario Rossi',
  //     partnerDescription: 'Authentic Italian cuisine since 1995'
  //   },
  //   {
  //     id: 2,
  //     src: 'https://ik.imagekit.io/kunalrm/ba0ad9e5-9b40-4af3-9ff1-b10313695c2a_MsaYi09fW', // Placeholder video
  //     description: 'Fresh sushi rolls made with premium fish and vegetables. Experience authentic Japanese cuisine.',
  //     storeName: 'Sushi Express',
  //     partnerName: 'Yuki Tanaka',
  //     partnerDescription: 'Fresh seafood daily from Tokyo Bay'
  //   },
  //   {
  //     id: 3,
  //     src: 'https://ik.imagekit.io/kunalrm/ba0ad9e5-9b40-4af3-9ff1-b10313695c2a_MsaYi09fW', // Placeholder video
  //     description: 'Juicy burgers with all the fixings. Made with 100% beef and fresh buns.',
  //     storeName: 'Burger Joint',
  //     partnerName: 'Bob Smith',
  //     partnerDescription: 'Handcrafted burgers with local ingredients'
  //   }
  // ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);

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

  useEffect(() => {
    // Fetch videos from API
    const fetchVideos = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/food/'); // Replace with your API endpoint
        setVideos(response.data.foodItems); // Assuming API returns { foodItems: [...] }
      } catch (error) {
        console.error('Error fetching videos:', error);
      }
    };

    fetchVideos();
  }, [] ) ; 

  const currentVideo = videos[currentIndex];

  const handleVisitStore = () => {
    console.log(`Visiting store: ${currentVideo.storeName}`);
    // Navigate to store page or open modal
    navigate(`/food-partner/${currentVideo.foodPartner}`); // Example navigation
  };

  // If videos are still loading or empty, show a loading state
  if (!currentVideo) {
    return <div className="loading">Loading...</div>;
  }
  return (
    <div className="video-reel-container" ref={containerRef}>
      {videos.map((video, index) => (
        <ReelItem key={video._id} video={video} isActive={index === currentIndex} />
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

const ReelItem = ({ video, isActive }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    // Play the video if it's active, pause otherwise
    const videoElement = videoRef.current;
    if (!videoElement) return;

    // Use Intersection Observer to play/pause video based on visibility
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
