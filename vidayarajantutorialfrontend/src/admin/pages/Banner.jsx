import React, { useState, useEffect } from "react";
import { FaImage, FaSave, FaTrash, FaTimes, FaCheck, FaExclamationTriangle } from "react-icons/fa";
import axios from "axios";

// const API_BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";
const API_BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:5000/api';
// Toast Component
const Toast = ({ message, type, onClose }) => {
  const icons = {
    success: <FaCheck className="text-green-400" />,
    error: <FaTimes className="text-cyan-400" />,
    warning: <FaExclamationTriangle className="text-yellow-400" />,
  };

  const styles = {
    success: "border-green-500 bg-green-500 bg-opacity-10",
    error: "border-cyan-500 bg-cyan-500 bg-opacity-10",
    warning: "border-yellow-500 bg-yellow-500 bg-opacity-10",
  };

  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`flex items-center gap-3 p-4 rounded-lg border-l-4 ${styles[type]} backdrop-blur-sm animate-slideInRight`}>
      {icons[type]}
      <span className="flex-1 text-white font-medium">{message}</span>
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-white transition-colors"
      >
        <FaTimes />
      </button>
    </div>
  );
};

const UpdateBanner = () => {
  const [bannerText, setBannerText] = useState("");
  const [bannerImage, setBannerImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [savedBanners, setSavedBanners] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Fetch banners on mount
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/banners`);
        if (response.data) {
          setSavedBanners(response.data);
        }
      } catch (err) {
        addToast("Failed to load banners. Check the backend.", "error");
      }
    };
    fetchBanners();
  }, []);

  const addToast = (message, type = "error") => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        addToast("Please select a valid image file", "warning");
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        addToast("Image size should be less than 5MB", "warning");
        return;
      }
      
      setBannerImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    if (!bannerText.trim()) {
      addToast("Please enter banner text", "warning");
      return;
    }
    
    if (!bannerImage) {
      addToast("Please select an image", "warning");
      return;
    }
    
    setLoading(true);

    const formData = new FormData();
    formData.append("text", bannerText.trim());
    formData.append("images", bannerImage);

    try {
      const response = await axios.post(`${API_BASE_URL}/banners`, formData, {
        headers: { 
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data) {
        setSavedBanners(prev => [response.data.banner, ...prev]);
        addToast("Banner created successfully!", "success");
        setBannerText("");
        setBannerImage(null);
        setPreview(null);
        document.querySelector('input[type="file"]').value = '';
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to create banner. Try again.";
      addToast(errorMessage, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this banner?")) return;

    setLoading(true);

    try {
      await axios.delete(`${API_BASE_URL}/banners/${id}`);
      setSavedBanners((prevBanners) => prevBanners.filter((banner) => banner.id !== id));
      addToast("Banner deleted successfully!", "success");
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to delete banner. Try again.";
      addToast(errorMessage, "error");
    } finally {
      setLoading(false);
    }
  };

  // Clean up preview URL
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  return (
    <div className="w-screen min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white px-6 py-8 relative overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
      </div>

      {/* Toast Container */}
      <div className="fixed top-4 right-4 z-50 space-y-3 w-80">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-teal-400 to-purple-400 bg-clip-text text-transparent mb-4">
          Banner Studio
        </h1>
        <p className="text-gray-300 text-lg">Create and manage your promotional banners</p>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        
        {/* Left Column - Creation Panel */}
        <div className="space-y-6">
          {/* Creation Card */}
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <div className="w-2 h-6 bg-teal-500 rounded-full"></div>
              Create New Banner
            </h2>

            {/* Banner Preview */}
            <div className="mb-6">
              <label className="block text-gray-300 text-sm font-medium mb-3">Preview</label>
              <div className="w-full h-48 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl flex items-center justify-center shadow-2xl border-2 border-dashed border-gray-600 relative overflow-hidden group hover:border-teal-500 transition-all duration-300">
                {preview ? (
                  <>
                    <img 
                      src={preview} 
                      alt="Banner Preview" 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-300"></div>
                  </>
                ) : (
                  <div className="text-center text-gray-400 group-hover:text-teal-400 transition-colors">
                    <FaImage className="text-4xl mb-2 mx-auto opacity-60" />
                    <p>No Image Selected</p>
                  </div>
                )}
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-70 px-4 py-2 rounded-lg text-lg font-semibold backdrop-blur-sm">
                  {bannerText || "Your banner text will appear here"}
                </div>
              </div>
            </div>

            {/* Input Section */}
            <div className="space-y-4">
              <label className="flex flex-col gap-2 cursor-pointer group">
                <span className="text-gray-300 text-sm font-medium">Banner Image</span>
                <div className="flex items-center gap-3 px-4 py-3 bg-gray-700 bg-opacity-50 rounded-lg border-2 border-dashed border-gray-600 group-hover:border-teal-500 transition-all duration-300">
                  <FaImage className="text-teal-400 text-lg" />
                  <span className="text-gray-300 flex-1">
                    {bannerImage ? bannerImage.name : "Click to choose an image"}
                  </span>
                  <span className="text-sm text-teal-400 font-medium">Browse</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageChange} 
                    className="hidden" 
                    disabled={loading}
                  />
                </div>
              </label>

              <div className="space-y-2">
                <label className="text-gray-300 text-sm font-medium">Banner Text</label>
                <input
                  type="text"
                  placeholder="Enter your compelling banner text..."
                  value={bannerText}
                  onChange={(e) => setBannerText(e.target.value)}
                  disabled={loading}
                  className="w-full p-4 rounded-lg bg-gray-700 bg-opacity-50 border border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all duration-300 backdrop-blur-sm"
                />
              </div>

              <button
                onClick={handleSave}
                disabled={loading || !bannerText.trim() || !bannerImage}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-teal-500 to-purple-600 text-white rounded-lg font-semibold hover:from-teal-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <FaSave className="text-lg" />
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Creating...
                  </div>
                ) : (
                  "Create Banner"
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Saved Banners */}
        <div className="space-y-6">
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <div className="w-2 h-6 bg-purple-500 rounded-full"></div>
              Your Banners
              <span className="ml-2 px-2 py-1 text-xs bg-purple-500 bg-opacity-20 text-purple-300 rounded-full">
                {savedBanners.length}
              </span>
            </h2>

            {savedBanners.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <FaImage className="text-5xl mx-auto mb-4 opacity-40" />
                <p className="text-lg">No banners created yet</p>
                <p className="text-sm mt-2">Create your first banner to get started!</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                {savedBanners.map((banner) => (
                  <div 
                    key={banner.id} 
                    className="bg-gray-700 bg-opacity-30 rounded-xl p-4 flex justify-between items-center group hover:bg-gray-600 hover:bg-opacity-40 transition-all duration-300 border border-transparent hover:border-teal-500 hover:border-opacity-30"
                  >
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div className="relative">
                        <img 
                          src={banner.image_url.startsWith("http") ? banner.image_url : `${API_BASE_URL}${banner.image_url}`}
                          alt={banner.text}
                          className="w-20 h-14 object-cover rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            e.target.src = "https://via.placeholder.com/80x56/374151/9CA3AF?text=Error";
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black opacity-0 group-hover:opacity-30 rounded-lg transition-opacity duration-300"></div>
                      </div>
                      <span className="text-white font-medium truncate flex-1" title={banner.text}>
                        {banner.text}
                      </span>
                    </div>
                    <button 
                      onClick={() => handleDelete(banner.id)} 
                      disabled={loading}
                      className="flex items-center gap-2 px-4 py-2 text-cyan-400 hover:text-red-300 hover:bg-cyan-500 hover:bg-opacity-20 rounded-lg transition-all duration-300 disabled:opacity-30 group/delete"
                      title="Delete banner"
                    >
                      <FaTrash className="group-hover/delete:scale-110 transition-transform duration-300" />
                      <span className="hidden sm:inline">Delete</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(75, 85, 99, 0.3);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(249, 115, 22, 0.5);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(249, 115, 22, 0.7);
        }
        .animate-slideInRight {
          animation: slideInRight 0.3s ease-out;
        }
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default UpdateBanner;