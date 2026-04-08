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
