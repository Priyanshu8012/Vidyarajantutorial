import { useState, useMemo, useEffect } from 'react';
import axios from 'axios';
import { X, Play, Image, Star, Award, Users, BookOpen, Calendar, Clock, Search, Filter } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';
// const API_BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:5000/api';
// Modern Media Card Component
const MediaCard = ({ item, onOpen }) => {
  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return null;
    if (imageUrl.startsWith('http')) return imageUrl;
    return `${API_BASE_URL.replace('/api', '')}${imageUrl}`;
  };

  const getThumbnailUrl = (item) => {
    if (item.content_type === 'youtube' && item.thumbnail_url) {
      return item.thumbnail_url;
    }
    if (item.thumbnail_url) {
      return getImageUrl(item.thumbnail_url);
    }
    if (item.file_url) {
      return getImageUrl(item.file_url);
    }
    return 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500';
  };

  const getYouTubeEmbedUrl = (url) => {
    if (!url) return null;
    const videoId = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return videoId ? `https://www.youtube.com/embed/${videoId[1]}` : null;
  };

  const getMediaType = (item) => {
    if (item.content_type === 'youtube') return 'video';
    if (item.content_type === 'video') return 'video';
    if (item.content_type === 'image') return 'photo';
    return 'photo';
  };

  const mediaType = getMediaType(item);

  return (
    <div 
      className="group relative bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer border border-gray-100"
      onClick={() => onOpen(item)}
    >
      {/* Featured Badge */}
      {item.featured && (
        <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-yellow-400 to-teal-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
          <Star className="w-3 h-3" fill="white" />
          Featured
        </div>
      )}
      
      <div className="relative overflow-hidden">
        {mediaType === 'video' ? (
          <>
            <img 
              src={getThumbnailUrl(item)} 
              alt={item.title}
              className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 transform scale-0 group-hover:scale-100 transition-transform duration-300">
                <Play className="w-8 h-8 text-white" fill="white" />
              </div>
            </div>
            <div className="absolute top-4 right-4 bg-cyan-500 text-white px-3 py-1 rounded-lg text-sm font-bold shadow-lg">
              {item.content_type === 'youtube' ? 'YouTube' : 'Video'}
            </div>
            {/* Video Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{item.duration || 'Watch'}</span>
                </div>
                <div className="flex items-center gap-1">
                  {/* <Users className="w-4 h-4" />
                  <span>{item.views || '0'} views</span> */}
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <img 
              src={getThumbnailUrl(item)} 
              alt={item.title}
              className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-lg text-sm font-bold shadow-lg flex items-center gap-1">
              <Image className="w-4 h-4" />
              Photo
            </div>
            {/* Photo Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
              <div className="flex items-center justify-between text-sm">
                {/* <div className="flex items-center gap-1">
                  <Star className="w-4 h-4" fill="currentColor" />
                  <span>{item.likes || ''} </span>
                </div> */}
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      
      <div className="p-5">
        <h3 className="font-bold text-gray-800 mb-3 line-clamp-2 text-lg leading-tight group-hover:text-blue-600 transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {item.description}
        </p>
        <div className="flex justify-between items-center">
          <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium capitalize shadow-lg">
            {item.category}
          </span>
          <span className="text-gray-500 text-sm flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {new Date(item.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      
      {/* Hover Effect Border */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-400 rounded-2xl transition-all duration-300 pointer-events-none" />
    </div>
  );
};

// Modern Filter Tabs Component
const FilterTabs = ({ activeTab, onTabChange, categories, mediaCounts, searchQuery, onSearchChange }) => {
  return (
    <div className="mb-12">
      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search videos and photos..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
          />
          <Filter className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-3 justify-center">
        {categories.map(category => (
          <button
            key={category.id || category}
            onClick={() => onTabChange(category.id || category)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 capitalize flex items-center gap-2 border-2 ${
              activeTab === (category.id || category)
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-2xl border-transparent transform scale-105'
                : 'bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white border-gray-200 hover:border-blue-300 hover:shadow-lg'
            }`}
          >
            {category.icon || <BookOpen className="w-4 h-4" />}
            {category.name || category}
            <span className={`px-2 py-1 rounded-full text-xs ${
              activeTab === (category.id || category) ? 'bg-white/20' : 'bg-blue-100 text-blue-600'
            }`}>
              {mediaCounts[category.id || category] || 0}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

// Main Gallery Component
const Gallery = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mediaData, setMediaData] = useState({ videos: [], photos: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categories = [
    { id: 'all', name: 'All', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'featured', name: 'Featured', icon: <Star className="w-4 h-4" /> },
    { id: 'science', name: 'Science', icon: <Award className="w-4 h-4" /> },
    { id: 'mathematics', name: 'Mathematics', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'physics', name: 'Physics', icon: <Award className="w-4 h-4" /> },
    { id: 'technology', name: 'Technology', icon: <Award className="w-4 h-4" /> },
    { id: 'events', name: 'Events', icon: <Calendar className="w-4 h-4" /> },
    { id: 'infrastructure', name: 'Infrastructure', icon: <Award className="w-4 h-4" /> },
    { id: 'labs', name: 'Labs', icon: <Award className="w-4 h-4" /> },
    { id: 'sports', name: 'Sports', icon: <Award className="w-4 h-4" /> },
    { id: 'campus', name: 'Campus', icon: <Award className="w-4 h-4" /> },
    { id: 'research', name: 'Research', icon: <Award className="w-4 h-4" /> },
    { id: 'achievements', name: 'Achievements', icon: <Award className="w-4 h-4" /> }
  ];

  // Fetch media from backend
  const fetchMedia = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/content`);
      const allContent = response.data;

      // Separate videos and photos
      const videos = allContent.filter(item => 
        item.content_type === 'video' || item.content_type === 'youtube'
      );
      const photos = allContent.filter(item => 
        item.content_type === 'image'
      );

      setMediaData({ videos, photos });
    } catch (error) {
      console.error('Error fetching media:', error);
      setError('Failed to load media content');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  // Calculate media counts for each category
  const mediaCounts = useMemo(() => {
    const allMedia = [...mediaData.videos, ...mediaData.photos];
    const counts = { all: allMedia.length };
    
    categories.forEach(category => {
      const categoryId = category.id || category;
      if (categoryId !== 'all') {
        if (categoryId === 'featured') {
          counts[categoryId] = allMedia.filter(item => item.featured).length;
        } else {
          counts[categoryId] = allMedia.filter(item => item.category === categoryId).length;
        }
      }
    });
    
    return counts;
  }, [mediaData, categories]);

  // Filter media based on active tab and search query
  const filteredMedia = useMemo(() => {
    let allMedia = [...mediaData.videos, ...mediaData.photos];
    
    // Apply category filter
    if (activeTab === 'featured') {
      allMedia = allMedia.filter(item => item.featured);
    } else if (activeTab !== 'all') {
      allMedia = allMedia.filter(item => item.category === activeTab);
    }
    
    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      allMedia = allMedia.filter(item => 
        item.title.toLowerCase().includes(query) ||
        (item.description && item.description.toLowerCase().includes(query)) ||
        item.category.toLowerCase().includes(query)
      );
    }
    
    return allMedia.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [activeTab, searchQuery, mediaData]);

  const openMedia = (item) => {
    setSelectedMedia(item);
  };

  const closeMedia = () => {
    setSelectedMedia(null);
  };

  const getYouTubeEmbedUrl = (url) => {
    if (!url) return null;
    const videoId = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return videoId ? `https://www.youtube.com/embed/${videoId[1]}` : null;
  };

  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return null;
    if (imageUrl.startsWith('http')) return imageUrl;
    return `${API_BASE_URL.replace('/api', '')}${imageUrl}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading media content...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-cyan-500 text-lg mb-4">{error}</div>
          <button
            onClick={fetchMedia}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-lg mb-6">
            <Award className="w-8 h-8 text-blue-600" />
            <span className="text-lg font-semibold text-gray-700">Excellence in Education Since 2005</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Vidyarjan Tutorial
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our world-class educational environment through immersive videos and stunning photography. 
            Where innovation meets excellence in science education.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{mediaData.videos.length}</div>
            <div className="text-gray-600 font-semibold">Educational Videos</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{mediaData.photos.length}</div>
            <div className="text-gray-600 font-semibold">Campus Photos</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">{categories.length - 1}</div>
            <div className="text-gray-600 font-semibold">Categories</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="text-3xl font-bold text-teal-600 mb-2">
              {mediaData.videos.length + mediaData.photos.length}
            </div>
            <div className="text-gray-600 font-semibold">Total Media</div>
          </div>
        </div>

        {/* Filter Tabs with Search */}
        <FilterTabs 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          categories={categories}
          mediaCounts={mediaCounts}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Results Count */}
        <div className="text-center mb-8">
          <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-gray-600 font-semibold shadow-lg">
            Showing {filteredMedia.length} of {mediaData.videos.length + mediaData.photos.length} items
          </span>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
          {filteredMedia.map(item => (
            <MediaCard 
              key={`${item.content_type}-${item.id}`} 
              item={item} 
              onOpen={openMedia}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredMedia.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-gray-100 max-w-2xl mx-auto">
              <Image className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-600 mb-4">No media found</h3>
              <p className="text-gray-500 text-lg mb-6">
                {searchQuery ? `No results found for "${searchQuery}"` : 'Try selecting a different category'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('all');
                }}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Modal for Media View */}
      {selectedMedia && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[95vh] overflow-hidden shadow-2xl border border-gray-200">
            <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
              <h3 className="text-2xl font-bold text-gray-800">{selectedMedia.title}</h3>
              <button
                onClick={closeMedia}
                className="p-3 hover:bg-gray-100 rounded-xl transition-all duration-300 hover:scale-110"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            
            <div className="p-6 max-h-[70vh] overflow-auto">
              {(selectedMedia.content_type === 'video' || selectedMedia.content_type === 'youtube') ? (
                <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ paddingBottom: '56.25%' }}>
                  {selectedMedia.content_type === 'youtube' && selectedMedia.youtube_url ? (
                    <iframe
                      src={getYouTubeEmbedUrl(selectedMedia.youtube_url)}
                      className="absolute top-0 left-0 w-full h-full rounded-2xl"
                      allowFullScreen
                      title={selectedMedia.title}
                    />
                  ) : (
                    <video
                      controls
                      className="absolute top-0 left-0 w-full h-full rounded-2xl"
                      poster={getImageUrl(selectedMedia.thumbnail_url)}
                    >
                      <source src={getImageUrl(selectedMedia.file_url)} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  )}
                </div>
              ) : (
                <img
                  src={getImageUrl(selectedMedia.file_url || selectedMedia.thumbnail_url)}
                  alt={selectedMedia.title}
                  className="w-full h-auto max-h-96 object-contain rounded-2xl shadow-2xl mx-auto"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600';
                  }}
                />
              )}
              
              <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
                <div className="flex flex-wrap gap-4 justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold capitalize shadow-lg">
                      {selectedMedia.category}
                    </span>
                    {selectedMedia.featured && (
                      <span className="bg-gradient-to-r from-yellow-400 to-teal-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <Star className="w-3 h-3" fill="white" />
                        Featured
                      </span>
                    )}
                  </div>
                  <span className="text-gray-600 text-sm flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm">
                    <Calendar className="w-4 h-4" />
                    {new Date(selectedMedia.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">{selectedMedia.description}</p>
                
                {/* Additional Info */}
                <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
                  {(selectedMedia.content_type === 'video' || selectedMedia.content_type === 'youtube') && (
                    <>
                      <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-lg">
                        <Clock className="w-4 h-4" />
                        {selectedMedia.duration || 'Watch Now'}
                      </span>
                      <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-lg">
                        <Users className="w-4 h-4" />
                        {selectedMedia.views || '0'} views
                      </span>
                    </>
                  )}
                  {selectedMedia.content_type === 'image' && (
                    <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-lg">
                      {/* <Star className="w-4 h-4" fill="currentColor" />
                      {selectedMedia.likes || '0'} likes */}
                    </span>
                  )}
                  {selectedMedia.file_size && (
                    <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-lg">
                   
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;