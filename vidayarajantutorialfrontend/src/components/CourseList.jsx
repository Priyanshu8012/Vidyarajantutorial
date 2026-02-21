import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBook,
  FaStar,
  FaClock,
  FaUsers,
  FaWhatsapp,
} from "react-icons/fa";

const API_BASE_URL = import.meta.env.VITE_BASE_URL;

const fallbackImage = "https://via.placeholder.com/300";

// ✅ CourseCard Component
const CourseCard = ({ image, name, price, description, duration, category }) => {
  const imageUrl = image ? `${API_BASE_URL}${image}` : fallbackImage;
  const [showFullDesc, setShowFullDesc] = useState(false);

  const isLongDescription = description && description.length > 120;
  const displayDescription = showFullDesc
    ? description
    : isLongDescription
      ? description.slice(0, 120) + "..."
      : description;

  const handleWhatsAppRedirect = () => {
    const message = `Hello! I'm interested in enrolling for the course: ${name}. Please share more details.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/9595849800?text=${encodedMessage}`, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-2xl border border-gray-100"
    >
      {/* Course Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          onError={(e) => (e.target.src = fallbackImage)}
        />
        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-teal-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {category}
          </span>
        </div>
        {/* Price Badge */}
        <div className="absolute top-3 right-3">
          <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            ₹{price}
          </span>
        </div>
      </div>

      {/* Course Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 leading-tight">
          {name}
        </h3>

        {/* ✅ Read More / Read Less Toggle */}
        <p className="text-gray-600 text-sm mb-2 leading-relaxed">
          {displayDescription ||
            "Comprehensive course with live classes, study material, and regular tests."}
        </p>
        {isLongDescription && (
          <button
            onClick={() => setShowFullDesc(!showFullDesc)}
            className="text-teal-500 text-sm font-semibold mb-4 hover:underline focus:outline-none"
          >
            {showFullDesc ? "Read Less" : "Read More"}
          </button>
        )}

        {/* Course Features */}
        <div className="space-y-2 mb-4">
          {duration && (
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <FaClock className="text-teal-500" />
              <span>{duration}</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <FaUsers className="text-blue-500" />
            <span>Live Interactive Classes</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <FaBook className="text-green-500" />
            <span>Study Material & Tests</span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <FaStar key={star} className="text-yellow-400 text-sm" />
          ))}
          <span className="text-sm text-gray-500 ml-1">(4.9)</span>
        </div>

        {/* ✅ Enroll via WhatsApp */}
        <button
          onClick={handleWhatsAppRedirect}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white text-center py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-green-500/25"
        >
          <FaWhatsapp className="text-lg" />
          Enroll Now on WhatsApp
        </button>
      </div>
    </motion.div>
  );
};

// ✅ Main CourseList Component
const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/api/courses`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      setCourses(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching courses:", err);
      setError("Failed to load courses. Please try again later.");
      // Demo fallback data
      setCourses([
        {
          id: 1,
          name: "Foundation Course",
          price: "12,999",
          description:
            "Build a strong foundation with comprehensive coverage of all subjects. Perfect for students who want to excel in academics from the start.",
          duration: "1 Year",
          category: "Foundation",
          image: "/uploads/courses/foundation-course.jpg",
        },
        {
          id: 2,
          name: "State Board Preparation",
          price: "10,999",
          description:
            "Complete Maharashtra State Board preparation with expert faculty, regular tests, and detailed study material.",
          duration: "1 Year",
          category: "State Board",
          image: "/uploads/courses/state-board-course.jpg",
        },
        {
          id: 3,
          name: "CBSE Board Preparation",
          price: "11,999",
          description:
            "Excel in CBSE board exams with structured learning, NCERT-based approach, and expert guidance for all subjects.",
          duration: "1 Year",
          category: "CBSE",
          image: "/uploads/courses/cbse-course.jpg",
        },
        {
          id: 4,
          name: "ICSE Board Preparation",
          price: "12,499",
          description:
            "Master ICSE curriculum with in-depth conceptual learning, practice papers, and personalized attention from experienced teachers.",
          duration: "1 Year",
          category: "ICSE",
          image: "/uploads/courses/icse-course.jpg",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-teal-200 px-6 py-3 rounded-full mb-6 shadow-lg"
          >
            <FaBook className="text-teal-500 text-xl" />
            <span className="text-lg font-semibold text-teal-600">
              Explore Courses
            </span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Our{" "}
            <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Courses
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover comprehensive courses designed by expert faculty to help
            you achieve your academic goals and excel in exams.
          </p>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg animate-pulse"
              >
                <div className="w-full h-48 bg-gray-200 rounded-xl mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-cyan-500 text-2xl">⚠️</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Unable to Load Courses
            </h3>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
              onClick={fetchCourses}
              className="bg-teal-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-teal-600 transition-colors"
            >
              Try Again
            </button>
          </motion.div>
        )}

        {/* Courses Grid */}
        {!loading && (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {courses.length > 0 ? (
                courses.map((course) => (
                  <CourseCard key={course.id} {...course} />
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full text-center py-16"
                >
                  <div className="w-32 h-32 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FaBook className="text-4xl text-teal-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    No Courses Found
                  </h3>
                  <p className="text-gray-600">
                    No courses available at the moment. Please check back later.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Results Count */}
        {!loading && courses.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-8 text-gray-600"
          >
            Showing {courses.length} courses
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CourseList;

