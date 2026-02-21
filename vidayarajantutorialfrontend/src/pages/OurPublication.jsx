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
  Loader,
  AlertCircle
} from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';
// const API_BASE_URL = import.meta.env.VITE_BASE_URL +api || 'http://localhost:5000/api';
const PublicationsSection = () => {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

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
        // If JSON parsing fails, return empty array
        return [];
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
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPublications();
  }, []);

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
          <p className="text-gray-600 text-lg">Loading study materials...</p>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl p-8 max-w-md mx-auto shadow-lg">
            <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-cyan-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Unable to Load Publications</h3>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={fetchPublications}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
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
        </motion.div>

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
        {publications.length > 0 ? (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {publications.map((publication, index) => (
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
                      {publication.features && publication.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                          <span className="leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <div className="p-6 pt-0">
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
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          // Empty state when no publications are available
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 max-w-2xl mx-auto shadow-lg">
              <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No Study Materials Available</h3>
              <p className="text-gray-600 mb-6">
                We're currently updating our study materials collection. Please check back later for our latest resources.
              </p>
              <div className="space-y-3 text-sm text-gray-500">
                <p>For immediate assistance, contact our support team:</p>
                <p>📞 +91 98343 01046</p>
                <p>📧 support@vidyarjan.com</p>
              </div>
            </div>
          </motion.div>
        )}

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
  );
};

export default PublicationsSection;