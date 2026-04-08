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
          isSaved: item.isSaved || false,
          avatar: item.foodPartner?.logo || "https://images.unsplash.com/photo-1754653099086-3bddb9346d37?w=500&auto=format&fit=crop&q=60"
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

  const handleVisitStore = (foodPartnerId) => {
    if (!foodPartnerId) return;
    navigate(`/food-partner/${foodPartnerId}`);
  };

  const handleLike = async (videoId) => {
    if (!user) {
      alert("Please login as a user to like videos");
      return;
    }
    try {
      await axiosInstance.post('/food/like', { foodId: videoId });
      setVideos(prev => prev.map(v => {
        if (v._id === videoId) {
          const wasLiked = v.isLiked;
          return { ...v, isLiked: !wasLiked, likesCount: wasLiked ? Math.max(0, v.likesCount - 1) : v.likesCount + 1 };
        }
        return v;
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async (videoId) => {
    if (!user) {
      alert("Please login as a user to save videos");
      return;
    }
    try {
      await axiosInstance.post('/food/save', { foodId: videoId });
      setVideos(prev => prev.map(v => {
        if (v._id === videoId) {
          const wasSaved = v.isSaved;
          return { ...v, isSaved: !wasSaved, savesCount: wasSaved ? Math.max(0, v.savesCount - 1) : v.savesCount + 1 };
        }
        return v;
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleCommentClick = async (videoId) => {
    if (!user) {
      alert("Please login as a user to comment");
      return;
    }
    setShowComments(true);
    try {
      const res = await axiosInstance.get(`/comments/${videoId}`);
      setCurrentComments(res.data.comments || []);
    } catch (err) {
      console.error("Error fetching comments", err);
    }
  };

  const postComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || !currentVideo) return;
    const videoId = currentVideo._id;
    try {
      const res = await axiosInstance.post('/comments/', { foodId: videoId, text: newComment });
      setCurrentComments(prev => [res.data.comment, ...prev]);
      setNewComment("");
      setVideos(prev => prev.map(v => v._id === videoId ? { ...v, commentsCount: v.commentsCount + 1 } : v));
    } catch (err) {
      console.error("Error posting comment", err);
    }
  };

  if (loading) {
    return <div className="bg-surface text-on-surface h-screen w-full flex items-center justify-center font-body text-xl">Loading gourmet experiences...</div>;
  }

  if (error) {
    return <div className="bg-surface text-error h-screen w-full flex items-center justify-center font-body text-xl">{error}</div>;
  }

  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary/30 overflow-hidden h-screen w-full relative">

      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 w-full h-[72px] z-50 bg-[#0e0e0e] border-b border-white/5 flex justify-between items-center px-8 py-4">
        <div className="flex items-center gap-4">
          <span className="text-2xl font-bold text-[#FF4757] uppercase font-headline tracking-tight pointer-events-none">Food Life</span>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="w-full bg-surface-container-highest/40 backdrop-blur-md rounded-full flex items-center px-4 py-2 border border-white/5 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
            <span className="material-symbols-outlined text-on-surface-variant mr-3 text-xl" style={{ fontVariationSettings: "'FILL' 0" }}>search</span>
            <input
              className="w-full bg-transparent border-none outline-none text-sm placeholder:text-on-surface-variant text-white focus:ring-0"
              placeholder="Search flavors, chefs, or spots..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              type="text"
            />
          </div>
        </form>

        <div className="flex items-center gap-6">
          <button className="text-on-surface-variant hover:text-white transition-colors relative">
            <span className="material-symbols-outlined font-icon">notifications</span>
            <span className="absolute top-0 right-0 w-2 h-2 bg-[#FF4757] rounded-full"></span>
          </button>
        </div>
      </header>

      {/* Side Navigation (Web Only) */}
      <aside className="hidden md:flex flex-col p-6 gap-4 h-[calc(100vh-72px)] w-64 fixed left-0 top-[72px] border-r border-neutral-800/30 bg-[#0e0e0e] z-40">
        <div className="mb-8 px-2">
          {user && (
            <div className="flex items-center gap-3 mb-2">
              <img alt="User avatar" className="w-10 h-10 rounded-full border border-primary/20" src={`https://ui-avatars.com/api/?name=${user.username}&background=random`} />
              <div>
                <p className="text-sm font-black text-white">{user.username}</p>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Premium Discovery</p>
              </div>
            </div>
          )}
        </div>
        <nav className="flex flex-col gap-2">
          <button onClick={() => navigate('/')} className="flex items-center gap-4 px-4 py-3 bg-gradient-to-r from-[#FF4757] to-[#FF7579] text-white rounded-xl shadow-lg transition-all active:scale-98">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
            <span className="font-bold">Home</span>
          </button>
          <button onClick={() => navigate('/saved')} className="flex items-center gap-4 px-4 py-3 text-neutral-500 hover:bg-neutral-800 transition-all rounded-xl text-left">
            <span className="material-symbols-outlined">bookmark</span>
            <span className="font-medium">Saved</span>
          </button>
          <button onClick={() => navigate('/profile')} className="flex items-center gap-4 px-4 py-3 text-neutral-500 hover:bg-neutral-800 transition-all rounded-xl text-left">
            <span className="material-symbols-outlined">person</span>
            <span className="font-medium">Profile</span>
          </button>
        </nav>
      </aside>

      {/* Main Content Canvas */}
      <main className="h-[calc(100vh-72px)] w-full md:pl-64 bg-black overflow-hidden relative top-[72px]">
        <div
          ref={containerRef}
          className="h-full w-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide flex flex-col items-center pb-24 md:pb-6"
          style={{ scrollBehavior: 'smooth' }}
        >
          {videos.length === 0 ? (
            <div className="text-white mt-40">No videos found.</div>
          ) : (
            videos.map((video, index) => (
              <ReelItem
                key={video._id}
                video={video}
                isActive={index === currentIndex}
                data-index={index}
                onLike={() => handleLike(video._id)}
                onSave={() => handleSave(video._id)}
                onComment={() => handleCommentClick(video._id)}
                onVisit={() => handleVisitStore(video.foodPartnerId)}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                handleSearch={handleSearch}
              />
            ))
          )}
        </div>
      </main>

      {/* Bottom Navigation Bar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pt-3 pb-8 bg-neutral-900/80 backdrop-blur-2xl rounded-t-3xl border-t border-white/5 shadow-[0_-8px_30px_rgb(0,0,0,0.12)] z-50">
        <button onClick={() => navigate('/')} className="flex flex-col items-center justify-center text-[#FF4757] scale-110 active:scale-90 transition-transform">
          <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="font-label text-[10px] font-medium">Home</span>
        </button>
        <button onClick={() => navigate('/saved')} className="flex flex-col items-center justify-center text-neutral-500 hover:text-[#FF4757] active:scale-90 transition-transform">
          <span className="material-symbols-outlined mb-1">bookmark</span>
          <span className="font-label text-[10px] font-medium">Saved</span>
        </button>
        <button onClick={() => navigate('/profile')} className="flex flex-col items-center justify-center text-neutral-500 hover:text-[#FF4757] active:scale-90 transition-transform">
          <span className="material-symbols-outlined mb-1">person</span>
          <span className="font-label text-[10px] font-medium">Profile</span>
        </button>
      </nav>

      {/* Floating Action Button */}
      {foodPartner && (
        <div className="fixed right-6 bottom-28 md:bottom-10 z-30">
          <button onClick={() => navigate('/create-food')} className="bg-gradient-to-r from-[#FF4757] to-[#FF7579] text-white h-14 w-14 md:w-auto md:px-8 rounded-full shadow-[0_8px_32px_rgba(255,71,87,0.4)] flex items-center justify-center gap-3 group transition-all hover:scale-105 active:scale-95">
            <span className="material-symbols-outlined">add_circle</span>
            <span className="hidden md:block font-bold">Post Reel</span>
          </button>
        </div>
      )}

      {/* Comments overlay */}
      {showComments && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end md:items-center justify-center">
          <div className="bg-surface-container-high w-full md:w-[400px] h-3/4 md:h-[600px] rounded-t-3xl md:rounded-3xl flex flex-col shadow-2xl border border-white/10 animate-slide-up">
            <div className="p-4 border-b border-white/5 flex justify-between items-center text-white">
              <h3 className="font-headline font-bold text-lg">Comments</h3>
              <button onClick={() => setShowComments(false)} className="material-symbols-outlined hover:text-[#FF4757]">close</button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
              {currentComments.length === 0 ? <p className="text-on-surface-variant text-center my-10">No comments yet. Start the conversation!</p> : null}
              {currentComments.map(c => (
                <div key={c._id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold flex-shrink-0">
                    {(c.user?.username || 'U').charAt(0).toUpperCase()}
                  </div>
                  <div className="bg-surface-container-highest px-3 py-2 rounded-2xl rounded-tl-none w-max max-w-[85%] border border-white/5">
                    <p className="text-xs font-bold text-white/50 mb-1">{c.user?.username || 'User'}</p>
                    <p className="text-sm text-white">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={postComment} className="p-4 border-t border-white/5 bg-surface/50 flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a sweet comment..."
                required
                className="flex-1 bg-surface-container-highest/80 border-none rounded-full px-4 py-2 text-white placeholder-white/40 focus:ring-1 focus:ring-primary outline-none"
              />
              <button type="submit" className="w-10 h-10 rounded-full bg-[#FF4757] text-white flex items-center justify-center hover:bg-[#ff2f42] active:scale-95 transition-all">
                <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const ReelItem = ({ video, isActive, onLike, onSave, onComment, onVisit, searchQuery, setSearchQuery, handleSearch, ...props }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isActive) {
      videoElement.play().catch(() => { });
    } else {
      videoElement.pause();
      videoElement.currentTime = 0;
    }
  }, [isActive]);

  return (
    <div className="reel-item snap-start relative w-full h-full md:h-[85vh] md:w-auto md:aspect-[9/16] md:max-h-[850px] bg-black overflow-hidden md:rounded-3xl my-0 md:my-8 lg:my-10 md:shadow-2xl mx-auto flex-shrink-0" {...props}>
      <div className="absolute inset-0 w-full h-full bg-black flex items-center justify-center">
        <video
          ref={videoRef}
          src={video.src}
          crossOrigin="anonymous"
          preload="metadata"
          muted
          loop
          playsInline
          className="w-full h-full object-cover md:object-contain"
        />
        <div className="absolute inset-0 scrim-bottom pointer-events-none"></div>
        <div className="absolute inset-0 scrim-top md:hidden pointer-events-none"></div>
      </div>

      {/* Mobile Search Overlay (Top) - Mirrored for mobile convenience */}
      <div className="absolute top-24 left-0 w-full px-6 md:hidden z-10">
        <form onSubmit={handleSearch} className="glass-panel rounded-full px-5 py-3 flex items-center gap-3 border border-white/10">
          <button type="submit" className="material-symbols-outlined text-white text-xl">search</button>
          <input
            type="text"
            className="bg-transparent border-none outline-none text-white placeholder:text-white/70 text-sm flex-1"
            placeholder="Find your next craving..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      </div>

      {/* Interaction Buttons (Right) */}
      <div className="absolute right-4 bottom-32 flex flex-col gap-6 items-center z-20">
        <div className="flex flex-col items-center gap-1 group">
          <button onClick={onLike} className="w-14 h-14 glass-panel rounded-full flex items-center justify-center text-white active:scale-90 transition-transform border border-white/5">
            <span className="material-symbols-outlined text-2xl transition-colors" style={{ color: video.isLiked ? '#FF4757' : 'inherit', fontVariationSettings: video.isLiked ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
          </button>
          <span className="text-xs font-bold text-white drop-shadow-md">{video.likesCount}</span>
        </div>
        <div className="flex flex-col items-center gap-1 group">
          <button onClick={onComment} className="w-14 h-14 glass-panel rounded-full flex items-center justify-center text-white active:scale-90 transition-transform border border-white/5">
            <span className="material-symbols-outlined text-2xl group-hover:text-tertiary transition-colors" style={{ fontVariationSettings: "'FILL' 1" }}>chat_bubble</span>
          </button>
          <span className="text-xs font-bold text-white drop-shadow-md">{video.commentsCount}</span>
        </div>
        <div className="flex flex-col items-center gap-1 group">
          <button onClick={onSave} className="w-14 h-14 glass-panel rounded-full flex items-center justify-center text-white active:scale-90 transition-transform border border-white/5">
            <span className="material-symbols-outlined text-2xl transition-colors" style={{ color: video.isSaved ? '#ffd700' : 'inherit', fontVariationSettings: video.isSaved ? "'FILL' 1" : "'FILL' 0" }}>bookmark</span>
          </button>
          <span className="text-xs font-bold text-white drop-shadow-md">{video.savesCount}</span>
        </div>

        {/* Partner Logo Bubble */}
        <div className="mt-4 hover:scale-110 transition-transform cursor-pointer" onClick={onVisit}>
          <div className="w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-[#FF4757] via-tertiary to-[#FF4757]">
            <img alt="Dish Avatar" className="w-full h-full rounded-full object-cover border-2 border-black" src={video.avatar} />
          </div>
        </div>
      </div>

      {/* Content Overlay (Bottom Left) */}
      <div className="absolute bottom-10 left-6 right-20 z-20 pointer-events-none">
        <div className="flex items-center gap-2 mb-3">
          <div className="px-3 py-1 bg-[#FF4757] text-on-primary text-[10px] font-black uppercase tracking-widest rounded-md">Trending</div>
          <div className="px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-md border border-white/10" onClick={(e) => { e.stopPropagation(); onVisit(); }} style={{ pointerEvents: 'auto', cursor: 'pointer' }}>{video.storeName}</div>
        </div>
        <h2 className="text-3xl font-headline font-extrabold text-white mb-2 leading-tight drop-shadow-xl">{video.description.substring(0, 30) || 'Delicious Food'}</h2>
        <p className="text-lg font-medium text-white/90 mb-4 line-clamp-2 drop-shadow-lg leading-relaxed max-w-sm">
          {video.description}
          <span className="text-primary font-bold ml-1">#FoodLife #{video.storeName.replace(/\s+/g, '')}</span>
        </p>
      </div>
    </div>
  );
};

export default Home;
