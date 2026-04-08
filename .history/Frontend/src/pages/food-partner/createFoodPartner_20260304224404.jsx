import React, { useState, useRef, useCallback } from 'react';
import './addFoodPost.css';
import axios from 'axios';

const MAX_DESCRIPTION_LENGTH = 500;
const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'];
const ALLOWED_VIDEO_EXTENSIONS = ['.mp4', '.webm', '.ogg', '.mov'];

const AddFoodPost = () => {
  const [formData, setFormData] = useState({
    name: '',
    video: '',
    description: ''
  });
  
  const [videoType, setVideoType] = useState('url'); // 'url' or 'file'
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const fileInputRef = useRef(null);
  const videoUrlInputRef = useRef(null);

  // Validate URL format
  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  // Validate video file type
  const isValidVideoFile = (file) => {
    return ALLOWED_VIDEO_TYPES.includes(file.type);
  };

  // Check file extension for additional validation
  const hasValidExtension = (filename) => {
    const ext = filename.toLowerCase().slice(filename.lastIndexOf('.'));
    return ALLOWED_VIDEO_EXTENSIONS.includes(ext);
  };

  // Validate form fields
  const validateForm = useCallback(() => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Food name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Video validation
    if (videoType === 'url') {
      if (!formData.video.trim()) {
        newErrors.video = 'Video URL is required';
      } else if (!isValidUrl(formData.video.trim())) {
        newErrors.video = 'Please enter a valid URL';
      }
    } else {
      if (!videoFile) {
        newErrors.video = 'Please select a video file';
      } else if (!isValidVideoFile(videoFile) && !hasValidExtension(videoFile.name)) {
        newErrors.video = 'Invalid file type. Allowed: MP4, WebM, OGG, MOV';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData.name, formData.video, videoType, videoFile]);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Handle video URL change
  const handleVideoUrlChange = (e) => {
    const { value } = e.target;
    setFormData(prev => ({ ...prev, video: value }));
    
    if (errors.video) {
      setErrors(prev => ({ ...prev, video: '' }));
    }
  };

  // Handle video type tab change
  const handleVideoTypeChange = (type) => {
    setVideoType(type);
    setFormData(prev => ({ ...prev, video: '' }));
    setVideoFile(null);
    setVideoPreview(null);
    setErrors(prev => ({ ...prev, video: '' }));
  };

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!isValidVideoFile(file) && !hasValidExtension(file.name)) {
        setErrors(prev => ({ ...prev, video: 'Invalid file type. Allowed: MP4, WebM, OGG, MOV' }));
        return;
      }
      
      setVideoFile(file);
      setFormData(prev => ({ ...prev, video: file.name }));
      
      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setVideoPreview(previewUrl);
      
      if (errors.video) {
        setErrors(prev => ({ ...prev, video: '' }));
      }
    }
  };

  // Handle file remove
  const handleRemoveFile = () => {
    if (videoPreview) {
      URL.revokeObjectURL(videoPreview);
    }
    setVideoFile(null);
    setVideoPreview(null);
    setFormData(prev => ({ ...prev, video: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Focus on first error field
      if (errors.name) {
        document.getElementById('food-name')?.focus();
      } else if (errors.video) {
        videoType === 'url' ? videoUrlInputRef.current?.focus() : fileInputRef.current?.focus();
      }
      return;
    }

    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('name', formData.name.trim());
    formData.append('description', formData.description.trim());
    if (videoType === 'file' && videoFile) {
      formData.append('video', videoFile);
    } else {
      formData.append('video', formData.video.trim());
    }


    const response = await axios.post('http://localhost:3000/api/food/', formData, {
      withCredentials: true,
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });

    console.log('API response:', response.data);

    // Prepare form data for submission
    const submissionData = {
      name: formData.name.trim(),
      video: videoType === 'url' ? formData.video.trim() : videoFile,
      description: formData.description.trim()
    };

    // Simulate API call - log to console (replace with actual API call)
    console.log('Form submitted with data:', submissionData);

    // Simulate network delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1000);
  };

  // Handle reset form
  const handleReset = () => {
    setFormData({ name: '', video: '', description: '' });
    setVideoFile(null);
    if (videoPreview) {
      URL.revokeObjectURL(videoPreview);
    }
    setVideoPreview(null);
    setErrors({});
    setIsSuccess(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Character counter class
  const getCharCounterClass = () => {
    const remaining = MAX_DESCRIPTION_LENGTH - formData.description.length;
    if (remaining <= 0) return 'char-counter error';
    if (remaining <= 50) return 'char-counter warning';
    return 'char-counter';
  };

  // Success state
  if (isSuccess) {
    return (
      <div className="add-food-post-page">
        <div className="add-food-post-card">
          <div className="success-container">
            <div className="success-icon" aria-hidden="true">✓</div>
            <h2 className="success-title">Food Post Added!</h2>
            <p className="success-message">
              Your food post "{formData.name}" has been successfully created.
            </p>
            <button 
              className="success-btn"
              onClick={handleReset}
              type="button"
            >
              Add Another Post
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="add-food-post-page">
      <div className="add-food-post-card">
        <header className="form-header">
          <h1 className="form-title">Add Food Post</h1>
          <p className="form-subtitle">Share your delicious food with the world</p>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          {/* Name Input */}
          <div className="form-group">
            <label 
              htmlFor="food-name" 
              className="form-label form-label-required"
            >
              Food Name
            </label>
            <input
              type="text"
              id="food-name"
              name="name"
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="e.g., Margherita Pizza"
              value={formData.name}
              onChange={handleInputChange}
              aria-describedby={errors.name ? 'name-error' : undefined}
              aria-invalid={!!errors.name}
              required
            />
            {errors.name && (
              <div className="error-message" id="name-error" role="alert">
                <span className="error-icon" aria-hidden="true">!</span>
                {errors.name}
              </div>
            )}
          </div>

          {/* Video Input */}
          <div className="form-group">
            <label className="form-label form-label-required">
              Video
            </label>
            
            <div className="video-input-section" role="group" aria-label="Video input options">
              {/* Video Type Tabs */}
              <div className="video-input-tabs" role="tablist" aria-label="Choose video input method">
                <button
                  type="button"
                  role="tab"
                  aria-selected={videoType === 'url'}
                  aria-controls="video-url-panel"
                  id="tab-url"
                  className={`video-tab-btn ${videoType === 'url' ? 'active' : ''}`}
                  onClick={() => handleVideoTypeChange('url')}
                >
                  URL
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={videoType === 'file'}
                  aria-controls="video-file-panel"
                  id="tab-file"
                  className={`video-tab-btn ${videoType === 'file' ? 'active' : ''}`}
                  onClick={() => handleVideoTypeChange('file')}
                >
                  Upload File
                </button>
              </div>

              {/* URL Input Panel */}
              {videoType === 'url' && (
                <div 
                  role="tabpanel" 
                  id="video-url-panel" 
                  aria-labelledby="tab-url"
                >
                  <input
                    type="url"
                    ref={videoUrlInputRef}
                    className={`video-url-input ${errors.video ? 'error' : ''}`}
                    placeholder="https://example.com/video.mp4"
                    value={formData.video}
                    onChange={handleVideoUrlChange}
                    aria-describedby={errors.video ? 'video-error' : 'video-url-hint'}
                    aria-invalid={!!errors.video}
                  />
                  <span id="video-url-hint" className="visually-hidden">
                    Enter a direct URL to a video file (MP4, WebM, OGG, or MOV)
                  </span>
                </div>
              )}

              {/* File Upload Panel */}
              {videoType === 'file' && (
                <div 
                  role="tabpanel" 
                  id="video-file-panel" 
                  aria-labelledby="tab-file"
                  className="file-upload-wrapper"
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="file-upload-input"
                    accept="video/mp4,video/webm,video/ogg,video/quicktime,.mp4,.webm,.ogg,.mov"
                    onChange={handleFileChange}
                    aria-describedby={errors.video ? 'video-error' : 'file-hint'}
                    aria-label="Upload video file"
                    id="video-file-input"
                  />
                  <label 
                    htmlFor="video-file-input" 
                    className="file-upload-label"
                  >
                    <span className="upload-icon" aria-hidden="true">📹</span>
                    <span className="upload-text">
                      {videoFile ? videoFile.name : 'Click to upload video'}
                    </span>
                    <span className="upload-hint" id="file-hint">
                      MP4, WebM, OGG, MOV (max 50MB)
                    </span>
                  </label>
                </div>
              )}

              {/* Video Preview */}
              {videoPreview && (
                <div className="video-preview-container">
                  <video 
                    className="video-preview"
                    src={videoPreview}
                    controls
                    aria-label="Video preview"
                  >
                    Your browser does not support the video tag.
                  </video>
                  <button
                    type="button"
                    className="preview-remove-btn"
                    onClick={handleRemoveFile}
                    aria-label="Remove video"
                  >
                    ×
                  </button>
                </div>
              )}

              {/* URL Preview for links */}
              {videoType === 'url' && formData.video && !errors.video && (
                <div className="video-preview-container">
                  <div className="video-preview-placeholder">
                    Video URL: {formData.video}
                  </div>
                </div>
              )}

              {/* Error Message */}
              {errors.video && (
                <div className="error-message" id="video-error" role="alert">
                  <span className="error-icon" aria-hidden="true">!</span>
                  {errors.video}
                </div>
              )}
            </div>
          </div>

          {/* Description Input */}
          <div className="form-group">
            <label 
              htmlFor="food-description" 
              className="form-label"
            >
              Description
            </label>
            <textarea
              id="food-description"
              name="description"
              className={`form-textarea ${errors.description ? 'error' : ''}`}
              placeholder="Describe your food, ingredients, taste..."
              value={formData.description}
              onChange={handleInputChange}
              maxLength={MAX_DESCRIPTION_LENGTH}
              aria-describedby="description-hint"
            />
            <div className="textarea-footer">
              <span 
                className={getCharCounterClass()}
                id="description-hint"
                aria-live="polite"
              >
                {formData.description.length}/{MAX_DESCRIPTION_LENGTH}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`submit-btn ${isSubmitting ? 'loading' : ''}`}
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? 'Creating...' : 'Create Food Post'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddFoodPost;
