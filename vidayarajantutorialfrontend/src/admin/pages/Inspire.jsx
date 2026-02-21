import React, { useState, useEffect, useRef } from "react";
import { FaUpload, FaSave, FaTrash, FaPlus, FaQuoteLeft, FaHeart, FaShare, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const API_URL = import.meta.env.VITE_BASE_URL;

const StoriesThatInspire = () => {
  const [storyTitle, setStoryTitle] = useState("");
  const [storyDescription, setStoryDescription] = useState("");
  const [storyImage, setStoryImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [stories, setStories] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/api/stories`);
      setStories(res.data);
    } catch (err) {
      console.error("Error fetching stories:", err);
      setError("Failed to fetch stories. Check the server.");
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }
      setStoryImage(file);
      
      // Create preview without causing white screen
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!storyTitle || !storyDescription || !storyImage) {
      alert("Please fill all fields and upload an image.");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("title", storyTitle);
    formData.append("description", storyDescription);
    formData.append("image", storyImage);

    try {
      const res = await axios.post(`${API_URL}/api/stories`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setStories([res.data, ...stories]);
      resetForm();
      setError(null); // Clear any previous errors
    } catch (err) {
      console.error("Error saving story:", err);
      setError("Failed to save story. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setStoryTitle("");
    setStoryDescription("");
    setStoryImage(null);
    setPreview(null);
    setIsAdding(false);
    setError(null);
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this inspiring story?")) return;
    
    try {
      await axios.delete(`${API_URL}/api/stories/${id}`);
      setStories(stories.filter((story) => story.id !== id));
      setError(null); // Clear any previous errors
    } catch (err) {
      console.error("Error deleting story:", err);
      setError("Failed to delete story.");
    }
  };

  // Clear error after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  const cardVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { type: "spring", stiffness: 300, damping: 24 }
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: { type: "spring", stiffness: 400, damping: 10 }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white py-12 px-4">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 px-6 py-3 rounded-full mb-6"
          >
            <FaQuoteLeft className="text-pink-400 text-xl" />
            <span className="text-lg font-semibold text-pink-300">Inspiring Journeys</span>
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Stories That <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Inspire</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Share and discover incredible journeys of success, perseverance, and transformation from our community of achievers.
          </p>
        </motion.div>

        {/* Global Error Display */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-4 right-4 bg-cyan-500/90 backdrop-blur-lg border border-cyan-400 text-white px-6 py-4 rounded-2xl shadow-2xl z-50 max-w-md"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <FaTimes className="text-cyan-500 text-xs" />
                </div>
                <span>{error}</span>
              </div>
              <button
                onClick={() => setError(null)}
                className="text-white/80 hover:text-white ml-4"
              >
                <FaTimes />
              </button>
            </div>
          </motion.div>
        )}

        {/* Add Story Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          {!isAdding ? (
            <div className="text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsAdding(true)}
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-pink-500/25 hover:shadow-pink-500/40 transition-all duration-300 flex items-center gap-3 mx-auto"
              >
                <FaPlus className="text-xl" />
                Share Inspiring Story
              </motion.button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl max-w-2xl mx-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-pink-300">Share Your Story</h2>
                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
                >
                  <FaTimes className="text-lg" />
                </button>
              </div>

              {/* Photo Upload */}
              <div className="flex flex-col items-center mb-6">
                <div className="relative">
                  {preview ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="relative"
                    >
                      <img
                        src={preview}
                        alt="Preview"
                        className="w-32 h-32 rounded-2xl object-cover border-4 border-pink-400 shadow-lg"
                      />
                      <button
                        onClick={() => {
                          setPreview(null);
                          setStoryImage(null);
                          if (fileInputRef.current) {
                            fileInputRef.current.value = '';
                          }
                        }}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-cyan-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-cyan-600 transition-colors"
                      >
                        <FaTimes />
                      </button>
                    </motion.div>
                  ) : (
                    <div className="w-32 h-32 rounded-2xl border-4 border-dashed border-pink-400/50 flex items-center justify-center bg-white/5">
                      <FaUpload className="text-4xl text-pink-400/50" />
                    </div>
                  )}
                </div>
                <label className="cursor-pointer mt-4 inline-flex items-center gap-2 bg-pink-600 hover:bg-pink-500 transition-all px-6 py-3 rounded-xl text-white font-semibold shadow-lg">
                  <FaUpload />
                  <span>{preview ? "Change Image" : "Upload Story Image"}</span>
                  <input 
                    ref={fileInputRef}
                    type="file" 
                    onChange={handleImageChange} 
                    className="hidden" 
                    accept="image/*"
                  />
                </label>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                <input
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all duration-300 placeholder-gray-400"
                  placeholder="Story Title"
                  value={storyTitle}
                  onChange={(e) => setStoryTitle(e.target.value)}
                />
                
                <textarea
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all duration-300 placeholder-gray-400 resize-none"
                  placeholder="Share your inspiring story..."
                  rows="6"
                  value={storyDescription}
                  onChange={(e) => setStoryDescription(e.target.value)}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={resetForm}
                  className="flex-1 py-4 px-6 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={loading || !storyTitle || !storyDescription || !storyImage}
                  className={`flex-1 py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                    loading || !storyTitle || !storyDescription || !storyImage
                      ? "bg-gray-600 cursor-not-allowed opacity-50"
                      : "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 shadow-lg hover:shadow-pink-500/25"
                  }`}
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sharing...
                    </>
                  ) : (
                    <>
                      <FaSave />
                      Share Story
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Stories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {loading ? (
              // Loading Skeleton
              Array.from({ length: 6 }).map((_, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 animate-pulse"
                >
                  <div className="w-full h-48 bg-white/10 rounded-xl mb-4"></div>
                  <div className="h-4 bg-white/10 rounded mb-2"></div>
                  <div className="h-4 bg-white/10 rounded mb-2"></div>
                  <div className="h-3 bg-white/10 rounded w-2/3"></div>
                </motion.div>
              ))
            ) : stories.length > 0 ? (
              stories.map((story, index) => (
                <motion.div
                  key={story.id}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  onHoverStart={() => setHoveredCard(story.id)}
                  onHoverEnd={() => setHoveredCard(null)}
                  className="group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-2xl hover:shadow-pink-500/10 transition-all duration-500 overflow-hidden"
                >
                  {/* Background Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Delete Button - ALWAYS VISIBLE but with better styling */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDelete(story.id)}
                    className={`absolute top-4 right-4 w-8 h-8 bg-cyan-500 text-white rounded-full flex items-center justify-center transition-all duration-300 z-10 ${
                      hoveredCard === story.id 
                        ? "bg-cyan-500 shadow-lg" 
                        : "bg-cyan-500/70 backdrop-blur-sm"
                    }`}
                  >
                    <FaTrash className="text-xs" />
                  </motion.button>

                  {/* Story Image */}
                  <div className="relative z-10 mb-4">
                    <div className="w-full h-48 rounded-xl overflow-hidden bg-white/5">
                      <img
                        src={story.image?.startsWith("http") ? story.image : `${API_URL}${story.image}`}
                        alt={story.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                        onLoad={() => console.log('Image loaded successfully')}
                        onErrorCapture={() => console.log('Image failed to load')}
                      />
                      <div className="w-full h-full bg-gradient-to-br from-pink-400 to-purple-500 hidden items-center justify-center">
                        <FaQuoteLeft className="text-4xl text-white/50" />
                      </div>
                    </div>
                  </div>

                  {/* Story Content */}
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-white mb-3 leading-tight line-clamp-2">
                      {story.title}
                    </h3>
                    
                    <p className="text-gray-300 leading-relaxed text-sm line-clamp-3 mb-4 min-h-[60px]">
                      {story.description}
                    </p>

                    {/* Story Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="flex items-center gap-4 text-gray-400">
                        <button className="flex items-center gap-1 hover:text-pink-400 transition-colors">
                          <FaHeart className="text-sm" />
                          <span className="text-xs">24</span>
                        </button>
                        <button className="flex items-center gap-1 hover:text-purple-400 transition-colors">
                          <FaShare className="text-sm" />
                          <span className="text-xs">Share</span>
                        </button>
                      </div>
                      <div className="text-xs text-gray-500">
                        {story.createdAt ? new Date(story.createdAt).toLocaleDateString() : 'Recent'}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-20"
              >
                <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-pink-500/10 to-purple-500/10 rounded-3xl flex items-center justify-center border border-pink-400/20">
                  <FaQuoteLeft className="text-6xl text-pink-400/50" />
                </div>
                <h3 className="text-3xl font-bold text-gray-300 mb-4">No Stories Yet</h3>
                <p className="text-gray-400 text-lg max-w-md mx-auto">
                  Be the first to share an inspiring story and motivate others!
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default StoriesThatInspire;