import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  FaCalendarAlt,
  FaClock,
  FaArrowRight,
  FaBook,
  FaUserGraduate,
  FaTrophy,
  FaEdit,
  FaTrash,
  FaPlus,
  FaSearch,
  FaFilter,
  FaSort,
  FaEye,
  FaRegCalendarCheck,
  FaSpinner
} from "react-icons/fa";

// const API_BASE_URL = "http://localhost:5000/api";
const API_BASE_URL = `${import.meta.env.VITE_BASE_URL || 'http://localhost:5000'}/api`;
const iconMap = {
  FaBook: FaBook,
  FaUserGraduate: FaUserGraduate,
  FaTrophy: FaTrophy,
  FaCalendarAlt: FaCalendarAlt
};

const categories = ["All", "Engineering", "Medical", "Board", "Scholarship"];
const statuses = ["All", "Upcoming", "Approaching", "Registration Open", "Completed"];
const priorities = ["All", "High", "Medium", "Low"];

export default function ExamDashboard() {
  const [exams, setExams] = useState([]);
  const [editingExam, setEditingExam] = useState(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    category: "All",
    status: "All",
    priority: "All"
  });
  const [sortBy, setSortBy] = useState("date");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [stats, setStats] = useState({
    totalExams: 0,
    upcomingExams: 0,
    highPriorityExams: 0,
    uniqueCategories: 0
  });

  // Form state for adding/editing
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    description: "",
    category: "Engineering",
    status: "Upcoming",
    priority: "Medium",
    students: "",
    registrationDeadline: "",
    syllabus: "",
    fee: "",
    website: ""
  });

  // Fetch exams from backend
  const fetchExams = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();

      if (searchTerm) params.append('search', searchTerm);
      if (filters.category !== 'All') params.append('category', filters.category);
      if (filters.status !== 'All') params.append('status', filters.status);
      if (filters.priority !== 'All') params.append('priority', filters.priority);
      if (sortBy) params.append('sortBy', sortBy);

      const response = await fetch(`${API_BASE_URL}/exams?${params}`);
      if (!response.ok) throw new Error('Failed to fetch exams');

      const data = await response.json();
      setExams(data);
    } catch (error) {
      console.error('Error fetching exams:', error);
      alert('Failed to load exams. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch stats from backend
  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/exams/stats`);
      if (!response.ok) throw new Error('Failed to fetch stats');

      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  // Load data on component mount and when filters change
  useEffect(() => {
    fetchExams();
    fetchStats();
  }, [searchTerm, filters, sortBy]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Add new exam
  const handleAddExam = async () => {
    try {
      setSubmitting(true);
      const response = await fetch(`${API_BASE_URL}/exams`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to add exam');

      const { exam } = await response.json();
      setExams(prev => [...prev, exam]);
      setIsAddingNew(false);
      resetForm();
      fetchStats(); // Refresh stats
      alert('Exam added successfully!');
    } catch (error) {
      console.error('Error adding exam:', error);
      alert('Failed to add exam. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Update existing exam
  const handleUpdateExam = async () => {
    try {
      setSubmitting(true);
      const response = await fetch(`${API_BASE_URL}/exams/${editingExam.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to update exam');

      const { exam } = await response.json();
      setExams(prev => prev.map(e => e.id === exam.id ? exam : e));
      setEditingExam(null);
      resetForm();
      alert('Exam updated successfully!');
    } catch (error) {
      console.error('Error updating exam:', error);
      alert('Failed to update exam. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Delete exam
  const handleDeleteExam = async (id) => {
    if (!window.confirm("Are you sure you want to delete this exam?")) return;

    try {
      const response = await fetch(`${API_BASE_URL}/exams/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete exam');

      setExams(prev => prev.filter(exam => exam.id !== id));
      fetchStats(); // Refresh stats
      alert('Exam deleted successfully!');
    } catch (error) {
      console.error('Error deleting exam:', error);
      alert('Failed to delete exam. Please try again.');
    }
  };

  // Edit exam
  const handleEditExam = (exam) => {
    setEditingExam(exam);
    setFormData({
      name: exam.name,
      date: exam.date.split('T')[0], // Format date for input
      description: exam.description,
      category: exam.category,
      status: exam.status,
      priority: exam.priority,
      students: exam.students,
      registrationDeadline: exam.registrationDeadline.split('T')[0],
      syllabus: exam.syllabus,
      fee: exam.fee,
      website: exam.website
    });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      date: "",
      description: "",
      category: "Engineering",
      status: "Upcoming",
      priority: "Medium",
      students: "",
      registrationDeadline: "",
      syllabus: "",
      fee: "",
      website: ""
    });
  };

  // Get random gradient for new exams (frontend only since backend handles it)
  const getRandomGradient = () => {
    const gradients = [
      "from-blue-500 to-cyan-500",
      "from-green-500 to-emerald-500",
      "from-purple-500 to-pink-500",
      "from-teal-500 to-cyan-500",
      "from-yellow-500 to-amber-500",
      "from-indigo-500 to-purple-500",
      "from-teal-500 to-blue-500",
      "from-cyan-500 to-pink-500"
    ];
    return gradients[Math.floor(Math.random() * gradients.length)];
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High": return "bg-cyan-500";
      case "Medium": return "bg-yellow-500";
      case "Low": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Upcoming": return "bg-blue-100 text-blue-800";
      case "Approaching": return "bg-teal-100 text-teal-800";
      case "Registration Open": return "bg-green-100 text-green-800";
      case "Completed": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading && exams.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <FaSpinner className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading exams...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-4">
            <FaRegCalendarCheck className="mr-2" />
            <span className="font-semibold">Exam Management Dashboard</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Manage <span className="text-blue-600">Examinations</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Add, edit, and manage all upcoming examinations in one place
          </p>
        </div>

        {/* Controls Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
            {/* Search */}
            <div className="flex-1 w-full">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search exams..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              <select
                value={filters.category}
                onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              <select
                value={filters.status}
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>

              <select
                value={filters.priority}
                onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {priorities.map(priority => (
                  <option key={priority} value={priority}>{priority}</option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="date">Sort by Date</option>
                <option value="name">Sort by Name</option>
                <option value="priority">Sort by Priority</option>
                <option value="students">Sort by Students</option>
              </select>
            </div>

            {/* Add New Button */}
            <button
              onClick={() => setIsAddingNew(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <FaPlus className="w-4 h-4" />
              Add New Exam
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.totalExams}</div>
            <div className="text-gray-600">Total Exams</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="text-2xl font-bold text-green-600">
              {stats.upcomingExams}
            </div>
            <div className="text-gray-600">Upcoming</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="text-2xl font-bold text-teal-600">
              {stats.highPriorityExams}
            </div>
            <div className="text-gray-600">High Priority</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {stats.uniqueCategories}
            </div>
            <div className="text-gray-600">Categories</div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-8">
            <FaSpinner className="w-6 h-6 animate-spin text-blue-600 mx-auto mb-2" />
            <p className="text-gray-600">Updating exams...</p>
          </div>
        )}

        {/* Exam Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {exams.map((exam, index) => {
            const IconComponent = iconMap[exam.icon] || FaBook;
            return (
              <motion.div
                key={exam.id}
                className={`bg-gradient-to-br ${exam.color} rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                {/* Priority Indicator and Actions */}
                <div className="flex justify-between items-start p-6 pb-4">
                  <div className={`w-3 h-3 rounded-full ${getPriorityColor(exam.priority)}`}></div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditExam(exam)}
                      className="bg-black bg-opacity-20 p-1 rounded hover:bg-opacity-30 transition-colors"
                    >
                      <FaEdit className="w-3 h-3 text-white" />
                    </button>
                    <button
                      onClick={() => handleDeleteExam(exam.id)}
                      className="bg-black bg-opacity-20 p-1 rounded hover:bg-opacity-30 transition-colors"
                    >
                      <FaTrash className="w-3 h-3 text-white" />
                    </button>
                  </div>
                </div>

                <div className="p-6 pt-0 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl opacity-80 group-hover:scale-110 transition-transform">
                      <IconComponent />
                    </span>
                    <div className="text-right">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(exam.status)}`}>
                        {exam.status}
                      </span>
                      <div className="text-sm opacity-80 mt-1">{exam.priority} Priority</div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-2">{exam.name}</h3>
                  <p className="text-white text-opacity-90 text-sm mb-4">{exam.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center">
                        <FaClock className="mr-2 opacity-80" />
                        <span>{formatDate(exam.date)}</span>
                      </div>
                      <div className="bg-black bg-opacity-20 px-2 py-1 rounded text-xs">
                        {exam.daysLeft} days left
                      </div>
                    </div>
                    <div className="text-sm opacity-80">
                      {exam.students} • {exam.category}
                    </div>
                  </div>
                </div>

                <div className="bg-white bg-opacity-10 p-4">
                  <button
                    onClick={() => window.open(exam.website, '_blank')}
                    className="w-full bg-white text-gray-800 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center group/btn"
                  >
                    View Details
                    <FaArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Empty State */}
        {exams.length === 0 && !loading && (
          <div className="text-center py-12">
            <FaBook className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No exams found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
            <button
              onClick={() => setIsAddingNew(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Add Your First Exam
            </button>
          </div>
        )}

        {/* Add/Edit Modal */}
        {(isAddingNew || editingExam) && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">
                  {isAddingNew ? "Add New Exam" : "Edit Exam"}
                </h2>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Exam Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Exam Date *</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="3"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Engineering">Engineering</option>
                      <option value="Medical">Medical</option>
                      <option value="Board">Board</option>
                      <option value="Scholarship">Scholarship</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status *</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Upcoming">Upcoming</option>
                      <option value="Approaching">Approaching</option>
                      <option value="Registration Open">Registration Open</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Priority *</label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Students Registered *</label>
                    <input
                      type="text"
                      name="students"
                      value={formData.students}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Registration Deadline *</label>
                    <input
                      type="date"
                      name="registrationDeadline"
                      value={formData.registrationDeadline}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Syllabus *</label>
                  <textarea
                    name="syllabus"
                    value={formData.syllabus}
                    onChange={handleInputChange}
                    rows="2"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Exam Fee *</label>
                    <input
                      type="text"
                      name="fee"
                      value={formData.fee}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Website *</label>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 flex gap-3">
                <button
                  onClick={isAddingNew ? handleAddExam : handleUpdateExam}
                  disabled={submitting}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {submitting ? (
                    <>
                      <FaSpinner className="w-4 h-4 animate-spin mr-2" />
                      {isAddingNew ? "Adding..." : "Updating..."}
                    </>
                  ) : (
                    isAddingNew ? "Add Exam" : "Update Exam"
                  )}
                </button>
                <button
                  onClick={() => {
                    setIsAddingNew(false);
                    setEditingExam(null);
                    resetForm();
                  }}
                  disabled={submitting}
                  className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:border-gray-400 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}