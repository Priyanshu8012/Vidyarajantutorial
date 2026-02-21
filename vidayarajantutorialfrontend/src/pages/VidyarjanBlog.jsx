import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';
// const API_BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:5000/api';

const VidyarjanBlog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [banner, setBanner] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Fetch all blogs from backend
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/blogs`);
      setBlogs(response.data);
    } catch (error) {
      console.error('Error fetching blogs:', error);
      setError('Failed to load blogs');
    } finally {
      setLoading(false);
    }
  };

  // Fetch banner from backend (if you have banner API)
  const fetchBanner = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/banners`);
      if (response.data.length > 0) {
        setBanner(response.data[0]); // Get first banner
      }
    } catch (error) {
      console.error('Error fetching banner:', error);
    }
  };

  useEffect(() => {
    fetchBlogs();
    fetchBanner();
  }, []);

  // Handle read more click
  const handleReadMore = (blog) => {
    setSelectedBlog(blog);
    setShowModal(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedBlog(null);
  };

  // Group blogs by category
  const blogsByCategory = blogs.reduce((acc, blog) => {
    if (blog.status === 'published') { // Only show published blogs
      if (!acc[blog.category]) {
        acc[blog.category] = [];
      }
      acc[blog.category].push(blog);
    }
    return acc;
  }, {});

  // Categories to display in order
  const categories = [
    'latest',
    'neet', 
    'icse',
    'cbse',
    'text-solutions',
    'general',
    'cuet',
    'learn-and-grow',
    'exam-motivation'
  ];

  // Get latest 4 blogs for the "Latest" section
  const latestBlogs = blogs
    .filter(blog => blog.status === 'published')
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get image URL
  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return null;
    if (imageUrl.startsWith('http')) return imageUrl;
    return `${API_BASE_URL.replace('/api', '')}${imageUrl}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-cyan-500 text-lg">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-4">
        {/* Header */}
        <header className="py-6 border-b border-teal-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-xl shadow-lg">
              📖
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
                Vidyarjan Blog
              </h1>
              <p className="text-gray-600 text-sm mt-1">Knowledge Hub for Students</p>
            </div>
          </div>
        </header>

        {/* Banner */}
        <div className="mt-8 rounded-2xl overflow-hidden shadow-xl relative h-64 bg-gradient-to-r from-purple-600 to-indigo-700 flex items-center justify-center">
          {banner ? (
            <>
              <img 
                src={getImageUrl(banner.image_url)} 
                alt={banner.text}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative z-10 text-center text-white px-4">
                <h2 className="text-4xl font-bold mb-4">{banner.text}</h2>
              </div>
            </>
          ) : (
            <>
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="relative z-10 text-center text-white px-4">
                <h2 className="text-4xl font-bold mb-4">Empowering Students Through Knowledge</h2>
                <p className="text-xl max-w-2xl mx-auto">Latest exam tips, study strategies, and educational resources</p>
              </div>
            </>
          )}
        </div>

        {/* Latest Section */}
        <section className="mt-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span className="w-3 h-7 bg-gradient-to-b from-teal-500 to-cyan-500 rounded-full"></span>
              Latest Articles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestBlogs.map(blog => (
              <div key={blog.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-indigo-600 relative overflow-hidden">
                  {getImageUrl(blog.image_url) ? (
                    <img 
                      src={getImageUrl(blog.image_url)} 
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white">
                      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                  <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                    {blog.category}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                    <span>{formatDate(blog.date)}</span>
                    {blog.read_time && (
                      <>
                        <span>•</span>
                        <span>{blog.read_time}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-bold text-lg mb-2 line-clamp-2">{blog.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{blog.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="px-3 py-1 bg-teal-100 text-teal-600 text-xs font-medium rounded-full capitalize">
                      {blog.category}
                    </span>
                    <button 
                      onClick={() => handleReadMore(blog)}
                      className="text-teal-600 font-medium text-sm hover:text-teal-700 transition-colors"
                    >
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {latestBlogs.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg">No blogs available yet</div>
              <p className="text-gray-500 mt-2">Check back later for new content</p>
            </div>
          )}
        </section>

        {/* Category Sections */}
        {categories.map(category => {
          const categoryBlogs = blogsByCategory[category] || [];
          if (categoryBlogs.length === 0) return null;

          return (
            <section key={category} className="mt-12">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                  <span className="w-3 h-7 bg-gradient-to-b from-teal-500 to-cyan-500 rounded-full"></span>
                  {category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {categoryBlogs.slice(0, 4).map(blog => (
                  <div key={blog.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
                    <div className="h-40 bg-gradient-to-br from-blue-400 to-indigo-600 relative overflow-hidden">
                      {getImageUrl(blog.image_url) ? (
                        <img 
                          src={getImageUrl(blog.image_url)} 
                          alt={blog.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white">
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">{blog.title}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{blog.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">{formatDate(blog.date)}</span>
                        <button 
                          onClick={() => handleReadMore(blog)}
                          className="text-teal-600 font-medium text-sm hover:text-teal-700 transition-colors"
                        >
                          Read More
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {categoryBlogs.length > 4 && (
                <div className="mt-6 flex justify-center">
                  <button className="bg-teal-100 text-teal-500 px-6 py-2 rounded-md font-bold hover:bg-teal-200 transition-colors">
                    VIEW ALL {category.toUpperCase()}
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Blog Detail Modal */}
      {showModal && selectedBlog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative h-64 bg-gradient-to-br from-blue-400 to-indigo-600">
              {getImageUrl(selectedBlog.image_url) ? (
                <img 
                  src={getImageUrl(selectedBlog.image_url)} 
                  alt={selectedBlog.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white">
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
              <button 
                onClick={handleCloseModal}
                className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                {selectedBlog.category}
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <span>{formatDate(selectedBlog.date)}</span>
                {selectedBlog.read_time && (
                  <>
                    <span>•</span>
                    <span>{selectedBlog.read_time}</span>
                  </>
                )}
              </div>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{selectedBlog.title}</h2>
              
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {selectedBlog.description}
                </p>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button 
                  onClick={handleCloseModal}
                  className="bg-teal-500 text-white px-6 py-2 rounded-md font-medium hover:bg-teal-600 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VidyarjanBlog;