import React, { useState, useRef, useCallback } from 'react';
import './addFoodPost.css';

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
