import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  FileText, 
  BarChart3, 
  Crown, 
  MessageCircle, 
  Phone, 
  CheckCircle,
  Zap,
  Clock,
  Users,
  Award,
  Plus,
  Edit,
  Trash2,
  X
} from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

const PublicationsSection = () => {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingPublication, setEditingPublication] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    originalPrice: '',
    type: 'formula',
    features: '',
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50',
    popular: false,
    order_index: 0,
    image: null
  });

  // Static fallback data
  const staticPublications = [
    {
      id: 1,
      title: 'Formula Book',
      description: 'Comprehensive formula collections for Physics, Chemistry, and Mathematics designed for quick revision',
      price: 'Starting at ₹499',
      originalPrice: '₹799',
      type: 'formula',
      features: ['All subjects covered', 'Quick revision', 'Exam focused', 'Color-coded sections'],
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50',
      popular: false
    },
    {
      id: 2,
      title: 'Short Notes',
      description: 'Concise and effective notes crafted for last-minute revision and quick recall',
      price: 'Starting at ₹399',
      originalPrice: '₹599',
      type: 'notes',
      features: ['Chapter-wise notes', 'Important points', 'Memory tricks', 'Diagrams included'],
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-50 to-emerald-50',
      popular: true
    },
    {
      id: 3,
      title: 'Test Series',
      description: 'Complete test series with detailed solutions and performance analytics',
      price: 'Starting at ₹1299',
      originalPrice: '₹1799',
      type: 'test',
      features: ['Chapter tests', 'Full syllabus tests', 'Performance analysis', 'All India ranking'],
      gradient: 'from-purple-500 to-violet-500',
      bgGradient: 'from-purple-50 to-violet-50',
      popular: false
    },
    {
      id: 4,
      title: 'Premium Package',
      description: 'Complete premium study materials with video solutions and doubt support',
      price: 'Starting at ₹2499',
      originalPrice: '₹3499',
      type: 'premium',
      features: ['Video lectures', 'Solved examples', 'Doubt support', 'Personal mentor'],
      gradient: 'from-teal-500 to-cyan-500',
      bgGradient: 'from-teal-50 to-cyan-50',
      popular: false
    }
  ];

  const stats = [
    { icon: Users, value: '10,000+', label: 'Students Helped' },
    { icon: Award, value: '98%', label: 'Success Rate' },
    { icon: Clock, value: '24/7', label: 'Support' },
    { icon: Zap, value: '500+', label: 'Study Materials' }
  ];

  // Helper function to safely parse features
  const parseFeatures = (features) => {
    if (!features) return [];
    if (Array.isArray(features)) return features;
    if (typeof features === 'string') {
      try {
        const parsed = JSON.parse(features);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        // If JSON parsing fails, try splitting by comma
        return features.split(',').map(f => f.trim()).filter(f => f);
      }
    }
    return [];
  };

  // Fetch publications from backend
  const fetchPublications = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`${API_BASE_URL}/publications`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch publications');
      }
      
      const data = await response.json();
      
      // Process features for each publication
      const processedData = data.map(pub => ({
        ...pub,
        features: parseFeatures(pub.features)
      }));
      
      setPublications(processedData);
    } catch (err) {
      console.error('Error fetching publications:', err);
      setError(err.message);
      // Fallback to static data
      setPublications(staticPublications);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPublications();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      image: e.target.files[0]
    }));
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      price: '',
      originalPrice: '',
      type: 'formula',
      features: '',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50',
      popular: false,
      order_index: 0,
      image: null
    });
    setEditingPublication(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('originalPrice', formData.originalPrice);
      formDataToSend.append('type', formData.type);
      formDataToSend.append('features', JSON.stringify(formData.features.split(',').map(f => f.trim())));
      formDataToSend.append('gradient', formData.gradient);
      formDataToSend.append('bgGradient', formData.bgGradient);
      formDataToSend.append('popular', formData.popular.toString());
      formDataToSend.append('order_index', formData.order_index.toString());

      if (formData.image) {
        formDataToSend.append('image', formData.image);
      }

      const url = editingPublication 
        ? `${API_BASE_URL}/publications/${editingPublication.id}`
        : `${API_BASE_URL}/publications`;
      
      const method = editingPublication ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        body: formDataToSend,
      });

      if (!response.ok) {
        throw new Error('Failed to save publication');
      }

      await fetchPublications();
      resetForm();
      alert(`Publication ${editingPublication ? 'updated' : 'added'} successfully!`);
    } catch (err) {
      console.error('Error saving publication:', err);
      alert('Failed to save publication. Please try again.');
    }
  };

  const handleEdit = (publication) => {
    setEditingPublication(publication);
    setFormData({
      title: publication.title,
      description: publication.description,
      price: publication.price,
      originalPrice: publication.originalPrice || '',
      type: publication.type,
      features: Array.isArray(publication.features) ? publication.features.join(', ') : '',
      gradient: publication.gradient,
      bgGradient: publication.bgGradient,
      popular: publication.popular || false,
      order_index: publication.order_index || 0,
      image: null
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this publication?')) {
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/publications/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete publication');
      }

      await fetchPublications();
      alert('Publication deleted successfully!');
    } catch (err) {
      console.error('Error deleting publication:', err);
      alert('Failed to delete publication. Please try again.');
    }
  };

  const handleWhatsAppRedirect = (productName) => {
    const message = `Hello! I'm interested in purchasing ${productName} from Vidyarjan Tutorial. Please provide more details.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919834301046?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const getTypeIcon = (type, gradient) => {
    const IconComponent = 
      type === 'formula' ? BookOpen :
      type === 'notes' ? FileText :
      type === 'test' ? BarChart3 : Crown;
    
    return (
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${gradient} flex items-center justify-center shadow-lg`}>
        <IconComponent className="w-8 h-8 text-white" />
      </div>
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // Loading state
  if (loading) {
    return (
      <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"
          />
          <p className="text-gray-600 text-lg">Loading publications...</p>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Modal Overlay - Fixed positioning */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[100]"
          onClick={resetForm}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingPublication ? 'Edit Publication' : 'Add New Publication'}
              </h2>
              <button
                onClick={resetForm}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="formula">Formula Book</option>
                    <option value="notes">Short Notes</option>
                    <option value="test">Test Series</option>
                    <option value="premium">Premium Package</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows="3"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price *</label>
                  <input
                    type="text"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    placeholder="Starting at ₹499"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Original Price</label>
                  <input
                    type="text"
                    name="originalPrice"
                    value={formData.originalPrice}
                    onChange={handleInputChange}
                    placeholder="₹799"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gradient *</label>
                  <select
                    name="gradient"
                    value={formData.gradient}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="from-blue-500 to-cyan-500">Blue to Cyan</option>
                    <option value="from-green-500 to-emerald-500">Green to Emerald</option>
                    <option value="from-purple-500 to-violet-500">Purple to Violet</option>
                    <option value="from-teal-500 to-cyan-500">Orange to Red</option>
                    <option value="from-pink-500 to-rose-500">Pink to Rose</option>
                    <option value="from-indigo-500 to-purple-500">Indigo to Purple</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Background Gradient *</label>
                  <select
                    name="bgGradient"
                    value={formData.bgGradient}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="from-blue-50 to-cyan-50">Blue to Cyan</option>
                    <option value="from-green-50 to-emerald-50">Green to Emerald</option>
                    <option value="from-purple-50 to-violet-50">Purple to Violet</option>
                    <option value="from-teal-50 to-cyan-50">Orange to Red</option>
                    <option value="from-pink-50 to-rose-50">Pink to Rose</option>
                    <option value="from-indigo-50 to-purple-50">Indigo to Purple</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Features (comma separated) *</label>
                <input
                  type="text"
                  name="features"
                  value={formData.features}
                  onChange={handleInputChange}
                  required
                  placeholder="All subjects covered, Quick revision, Exam focused, Color-coded sections"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Order Index</label>
                  <input
                    type="number"
                    name="order_index"
                    value={formData.order_index}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="popular"
                    checked={formData.popular}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label className="ml-2 text-sm font-medium text-gray-700">
                    Mark as Popular
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Image {editingPublication && <span className="text-gray-500">(Leave empty to keep current)</span>}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg transition-colors font-semibold"
                >
                  {editingPublication ? 'Update Publication' : 'Add Publication'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-3 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}

      {/* Main Content */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-20 translate-x-1/3 translate-y-1/3"></div>
        
        <div className="container mx-auto px-4 relative">
          {/* Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full border border-gray-200 shadow-sm mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Crown className="w-5 h-5 text-teal-500 mr-2" />
              <span className="font-semibold text-gray-700">Premium Resources</span>
            </motion.div>
            
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Study <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Materials</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transform your preparation with our expertly crafted resources designed for 
              <span className="font-semibold text-blue-600"> JEE, NEET, and Board Exams</span>
            </p>

            {/* Add Publication Button (Admin) */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowForm(true)}
              className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2 mx-auto shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Plus className="w-5 h-5" />
              Add New Publication
            </motion.button>
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto mb-8 bg-yellow-50 border border-yellow-200 rounded-2xl p-4 text-center"
            >
              <p className="text-yellow-700">
                {error} - Showing demo data
              </p>
            </motion.div>
          )}

          {/* Stats Section */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Publications Grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {publications.map((publication, index) => {
              // Safely get features array
              const features = parseFeatures(publication.features);
              
              return (
                <motion.div
                  key={publication.id}
                  variants={cardVariants}
                  onMouseEnter={() => setHoveredCard(publication.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`relative group cursor-pointer ${
                    publication.popular ? 'md:transform md:-translate-y-4' : ''
                  }`}
                >
                  {/* Popular Badge */}
                  {publication.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                      <div className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg flex items-center gap-1">
                        <Zap className="w-3 h-3" fill="currentColor" />
                        MOST POPULAR
                      </div>
                    </div>
                  )}

                  <div className={`bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 ${
                    publication.popular ? 'border-teal-200' : 'border-white'
                  } ${hoveredCard === publication.id ? 'transform -translate-y-2' : ''}`}>
                    
                    {/* Header with Gradient */}
                    <div className={`bg-gradient-to-r ${publication.gradient} p-6 relative overflow-hidden`}>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-4">
                          {getTypeIcon(publication.type, publication.gradient)}
                          {publication.popular && (
                            <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                              <span className="text-white text-sm font-semibold">🔥 Popular</span>
                            </div>
                          )}
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {publication.title}
                        </h3>
                        <p className="text-white/90 text-sm leading-relaxed">
                          {publication.description}
                        </p>
                      </div>
                    </div>

                    {/* Pricing */}
                    <div className="p-6 border-b border-gray-100">
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-3xl font-bold text-gray-900">{publication.price}</span>
                        {publication.originalPrice && (
                          <span className="text-lg text-gray-500 line-through">{publication.originalPrice}</span>
                        )}
                      </div>
                      <div className="text-sm text-green-600 font-semibold flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        Special Discount Available
                      </div>
                    </div>

                    {/* Features */}
                    <div className="p-6">
                      <h4 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-blue-500" />
                        What's Included:
                      </h4>
                      <ul className="space-y-3">
                        {features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                            <span className="leading-relaxed">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="p-6 pt-0 space-y-3">
                      <motion.button
                        onClick={() => handleWhatsAppRedirect(publication.title)}
                        className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl ${
                          publication.popular 
                            ? 'bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600' 
                            : 'bg-gradient-to-r from-gray-900 to-slate-800 hover:from-gray-800 hover:to-slate-700'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <MessageCircle className="w-5 h-5" />
                        Enquire Now
                      </motion.button>

                      {/* Admin Actions */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(publication)}
                          className="flex-1 p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors flex items-center justify-center gap-1"
                        >
                          <Edit className="w-4 h-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(publication.id)}
                          className="flex-1 p-2 text-cyan-500 hover:bg-cyan-50 rounded-lg transition-colors flex items-center justify-center gap-1"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Contact CTA */}
          <motion.div
            className="bg-gradient-to-r from-gray-900 to-slate-800 rounded-3xl p-8 md:p-12 text-white text-center shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Need Help Choosing?
            </h3>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Our academic counselors are available to help you select the perfect study materials tailored to your needs and goals.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="https://wa.me/919834301046"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </motion.a>
              
              <div className="flex items-center gap-2 text-gray-300 bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">+91 98343 01046</span>
              </div>
            </div>

            <div className="mt-6 text-green-400 font-semibold flex items-center justify-center gap-2">
              <Clock className="w-4 h-4" />
              24/7 Support Available
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default PublicationsSection;