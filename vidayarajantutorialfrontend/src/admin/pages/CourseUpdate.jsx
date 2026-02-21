import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaTrash, FaEdit, FaUpload, FaRupeeSign, FaBook, FaSave } from "react-icons/fa";
import axios from "axios";

const API_URL = import.meta.env.VITE_BASE_URL;

const CourseUpdate = () => {
  const [course, setCourse] = useState({
    name: "",
    price: "",
    description: "",
    duration: "",
    category: "",
    image: null,
  });

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const categories = [
 "All",
  "JEE",
  "NEET",
  "NDA",
  "Foundation",
  "MHT-CET",
  "Crash Cources",
  "Test Series",
  ];

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/courses`);
      setCourses(response.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }
      setCourse({ ...course, image: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("name", course.name);
    formData.append("price", course.price);
    formData.append("description", course.description);
    formData.append("duration", course.duration);
    formData.append("category", course.category);
    if (course.image) {
      formData.append("image", course.image);
    }

    try {
      if (editingId) {
        // Update existing course
        await axios.put(`${API_URL}/api/courses/${editingId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        // Add new course
        await axios.post(`${API_URL}/api/courses`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      resetForm();
      fetchCourses();
    } catch (error) {
      console.error("Error saving course:", error.response?.data || error.message);
      alert("Failed to save course. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (course) => {
    setCourse({
      name: course.name,
      price: course.price,
      description: course.description,
      duration: course.duration,
      category: course.category,
      image: null,
    });
    setEditingId(course.id);
    setPreview(course.image ? `${API_URL}${course.image}` : null);
    setIsAdding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      await axios.delete(`${API_URL}/api/courses/${id}`);
      fetchCourses();
    } catch (error) {
      console.error("Error deleting course:", error);
      alert("Failed to delete course.");
    }
  };

  const resetForm = () => {
    setCourse({
      name: "",
      price: "",
      description: "",
      duration: "",
      category: "",
      image: null,
    });
    setEditingId(null);
    setPreview(null);
    setIsAdding(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white py-12 px-4">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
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
            <FaBook className="text-teal-400 text-xl" />
            <span className="text-lg font-semibold text-teal-300">Course Management</span>
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Manage <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">Courses</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Add, edit, and manage all your educational courses in one place with our comprehensive course management system.
          </p>
        </motion.div>

        {/* Add/Edit Course Section */}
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
                className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-red-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-teal-500/25 hover:shadow-teal-500/40 transition-all duration-300 flex items-center gap-3 mx-auto"
              >
                <FaPlus className="text-xl" />
                Add New Course
              </motion.button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl max-w-4xl mx-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-teal-300">
                  {editingId ? 'Edit Course' : 'Add New Course'}
                </h2>
                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Course Image Upload */}
                <div className="flex flex-col items-center mb-6">
                  <div className="relative">
                    {preview ? (
                      <motion.img
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        src={preview}
                        alt="Preview"
                        className="w-32 h-32 rounded-2xl object-cover border-4 border-teal-400 shadow-lg"
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-2xl border-4 border-dashed border-teal-400/50 flex items-center justify-center bg-white/5">
                        <FaUpload className="text-4xl text-teal-400/50" />
                      </div>
                    )}
                  </div>
                  <label className="cursor-pointer mt-4 inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 transition-all px-6 py-3 rounded-xl text-white font-semibold shadow-lg">
                    <FaUpload />
                    <span>{preview ? "Change Image" : "Upload Course Image"}</span>
                    <input 
                      ref={fileInputRef}
                      type="file" 
                      onChange={handleImageChange} 
                      className="hidden" 
                      accept="image/*"
                    />
                  </label>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Course Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={course.name}
                      onChange={handleChange}
                      className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300 placeholder-gray-400"
                      placeholder="Enter course name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Price (₹) *</label>
                    <div className="relative">
                      <FaRupeeSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="number"
                        name="price"
                        value={course.price}
                        onChange={handleChange}
                        className="w-full p-4 pl-10 rounded-xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300 placeholder-gray-400"
                        placeholder="Enter course price"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Duration *</label>
                    <input
                      type="text"
                      name="duration"
                      value={course.duration}
                      onChange={handleChange}
                      className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300 placeholder-gray-400"
                      placeholder="e.g., 6 months, 1 year"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Category *</label>
                    <select
                      name="category"
                      value={course.category}
                      onChange={handleChange}
                      className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300"
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Description *</label>
                  <textarea
                    name="description"
                    value={course.description}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300 placeholder-gray-400 resize-none"
                    placeholder="Describe the course content, benefits, and learning outcomes..."
                    rows="4"
                    required
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 py-4 px-6 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold transition-all duration-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className={`flex-1 py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                      loading
                        ? "bg-gray-600 cursor-not-allowed"
                        : "bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-red-700 shadow-lg hover:shadow-teal-500/25"
                    }`}
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        {editingId ? 'Updating...' : 'Adding...'}
                      </>
                    ) : (
                      <>
                        <FaSave />
                        {editingId ? 'Update Course' : 'Add Course'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </motion.div>

        {/* Courses List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {courses.map((courseItem) => (
              <motion.div
                key={courseItem.id}
                variants={itemVariants}
                layout
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-2xl hover:shadow-teal-500/10 transition-all duration-500 overflow-hidden"
              >
                {/* Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex gap-2 z-10">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleEdit(courseItem)}
                    className="w-8 h-8 bg-blue-500/90 hover:bg-blue-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <FaEdit className="text-xs" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDelete(courseItem.id)}
                    className="w-8 h-8 bg-cyan-500/90 hover:bg-cyan-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <FaTrash className="text-xs" />
                  </motion.button>
                </div>

                {/* Course Image */}
                <div className="relative z-10 mb-4">
                  <div className="w-full h-48 rounded-xl overflow-hidden bg-white/5">
                    <img
                      src={courseItem.image ? `${API_URL}${courseItem.image}` : '/api/placeholder/300/200'}
                      alt={courseItem.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="w-full h-full bg-gradient-to-br from-teal-400 to-cyan-500 hidden items-center justify-center">
                      <FaBook className="text-4xl text-white/50" />
                    </div>
                  </div>
                </div>

                {/* Course Info */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-white leading-tight">
                      {courseItem.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 text-teal-300 font-semibold mb-3">
                    <FaRupeeSign className="text-sm" />
                    <span>{courseItem.price}</span>
                  </div>

                  <div className="space-y-2 text-sm text-gray-300 mb-4">
                    <div className="flex items-center justify-between">
                      <span>Duration:</span>
                      <span className="font-semibold">{courseItem.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Category:</span>
                      <span className="font-semibold text-teal-300">{courseItem.category}</span>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                    {courseItem.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {courses.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-teal-500/10 to-cyan-500/10 rounded-3xl flex items-center justify-center border border-teal-400/20">
              <FaBook className="text-6xl text-teal-400/50" />
            </div>
            <h3 className="text-3xl font-bold text-gray-300 mb-4">No Courses Added Yet</h3>
            <p className="text-gray-400 text-lg max-w-md mx-auto">
              Start by adding your first course to showcase your educational programs.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CourseUpdate;