import React, { useState, useEffect, useRef } from 'react';
import FoodPartnerBar from './FoodPartnerBar';

const Home = () => {
  // Dummy data for videos - replace with API data
  const videos = [
    {
      id: 1,
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', // Placeholder video
      description: 'Delicious pizza with fresh ingredients and crispy crust. Perfect for family dinner.',
      storeName: 'Pizza Palace',
      partnerName: 'Mario Rossi',
      partnerDescription: 'Authentic Italian cuisine since 1995'
    },
    {
      id: 2,
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', // Placeholder video
      description: 'Fresh sushi rolls made with premium fish and vegetables. Experience authentic Japanese cuisine.',
      storeName: 'Sushi Express',
      partnerName: 'Yuki Tanaka',
      partnerDescription: 'Fresh seafood daily from Tokyo Bay'
    },
    {
      id: 3,
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', // Placeholder video
      description: 'Juicy burgers with all the fixings. Made with 100% beef and fresh buns.',
      storeName: 'Burger Joint',
      partnerName: 'Bob Smith',
      partnerDescription: 'Handcrafted burgers with local ingredients'
    }
  ];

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

  const currentVideo = videos[currentIndex];

  const handleVisitStore = () => {
    console.log(`Visiting store: ${currentVideo.storeName}`);
    // Navigate to store page or open modal
  };

  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth" ref={containerRef}>
      {videos.map((video, index) => (
        <ReelItem key={video.id} video={video} isActive={index === currentIndex} />
      ))}
      <FoodPartnerBar
        icon={null} // Use default icon
        businessName={currentVideo.storeName}
        displayName={currentVideo.partnerName}
        description={currentVideo.partnerDescription}
        onVisitStore={handleVisitStore}
        theme="light" // or "dark"
      />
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
    <div className="h-screen relative snap-start">
      <video
        ref={videoRef}
        src={video.src}
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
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
    <div className="absolute top-0 left-0 right-0 p-5 bg-gradient-to-b from-black/70 to-transparent text-white z-10">
      <button
        className="bg-red-500 text-white border-none py-2.5 px-5 rounded-full text-base font-bold cursor-pointer mb-2.5 transition-colors hover:bg-red-600 focus:outline-2 focus:outline-white focus:outline-offset-2"
        onClick={handleVisitStore}
        aria-label={`Visit ${video.storeName} store`}
        tabIndex={0}
      >
        Visit Store
      </button>
      <p className="m-0 text-lg leading-relaxed line-clamp-2 overflow-hidden text-ellipsis" title={video.description}>
        {video.description}
      </p>
    </div>
  );
};

export default Home;
