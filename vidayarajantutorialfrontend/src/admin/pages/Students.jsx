import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaSearch, FaFileExcel, FaBook, FaCalendarAlt, FaStickyNote } from "react-icons/fa";
import axios from "axios";
import * as XLSX from "xlsx";

// Fetch the API URL from the environment variable
const API_URL = import.meta.env.VITE_BASE_URL;

const EnrollmentDetailsPage = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedEnrollment, setSelectedEnrollment] = useState(null);

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/enrollments`);
        setEnrollments(response.data);
      } catch (error) {
        console.error("Error fetching enrollment data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEnrollments();
  }, []);

  const filteredEnrollments = enrollments.filter((enrollment) =>
    enrollment.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    enrollment.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    enrollment.course?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const downloadExcel = () => {
    const dataToExport = filteredEnrollments.map(enrollment => ({
      "Full Name": enrollment.fullName,
      "Email": enrollment.email,
      "Phone": enrollment.phone,
      "Course": enrollment.course,
      "Enrollment Date": new Date(enrollment.enrollmentDate).toLocaleDateString(),
      "Status": enrollment.status,
      "Notes": enrollment.notes,
      "Applied On": new Date(enrollment.createdAt).toLocaleDateString()
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Enrollments");
    XLSX.writeFile(workbook, "Enrollment_Details.xlsx");
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: "bg-yellow-500", text: "" },
      confirmed: { color: "bg-green-500", text: "Confirmed" },
      rejected: { color: "bg-cyan-500", text: "Rejected" }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`px-3 py-1 rounded-full text-white text-sm font-semibold ${config.color}`}>
        {config.text}
      </span>
    );
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this enrollment?")) return;

    try {
      await axios.delete(`${API_URL}/api/enrollments/${id}`);
      setEnrollments(enrollments.filter(enrollment => enrollment.id !== id));
      setSelectedEnrollment(null);
    } catch (error) {
      console.error("Error deleting enrollment:", error);
      alert("Failed to delete enrollment");
    }
  };

  if (loading) {
    return (
      <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800">
        <div className="text-white text-2xl">Loading enrollments...</div>
      </div>
    );
  }

  return (
    <div className="w-screen min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 p-6">
      <motion.div
        className="w-full max-w-7xl bg-white/10 backdrop-blur-lg shadow-2xl rounded-3xl p-8 border border-white/20 text-white"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-teal-400 drop-shadow-lg">
              🎓 Enrollment Details
            </h1>
            <p className="text-gray-300 mt-2">
              {enrollments.length} total enrollment{enrollments.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={downloadExcel}
            className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl shadow-md hover:bg-green-600 transition-all font-semibold"
          >
            <FaFileExcel /> Download Excel
          </button>
        </div>

        {/* Search Bar */}
        <div className="flex items-center justify-center mb-6 relative">
          <input
            type="text"
            placeholder="🔍 Search by name, email, or course..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-lg p-4 rounded-xl text-lg bg-gray-800 text-white border border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500 shadow-lg pl-12"
          />
          <FaSearch className="absolute left-3 text-teal-400 text-xl" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Enrollments List */}
          <div className="xl:col-span-2">
            <div className="bg-gray-900/80 rounded-xl border border-gray-700 shadow-lg overflow-hidden">
              <div className="p-4 bg-gray-800 border-b border-gray-700">
                <h2 className="text-xl font-semibold text-white">Enrollments List</h2>
              </div>
              
              {filteredEnrollments.length > 0 ? (
                <div className="max-h-[600px] overflow-y-auto">
                  {filteredEnrollments.map((enrollment, index) => (
                    <motion.div
                      key={enrollment.id}
                      className={`p-4 border-b border-gray-700 hover:bg-gray-800 transition-all duration-200 cursor-pointer ${
                        selectedEnrollment?.id === enrollment.id ? 'bg-gray-800 border-l-4 border-l-teal-500' : ''
                      }`}
                      onClick={() => setSelectedEnrollment(enrollment)}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className="bg-teal-500 bg-opacity-20 p-2 rounded-lg">
                            <span className="text-teal-400 text-lg">👤</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-white text-lg">{enrollment.fullName}</h3>
                            <p className="text-gray-400 text-sm">{enrollment.email}</p>
                          </div>
                        </div>
                        {getStatusBadge(enrollment.status)}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                        <div className="flex items-center gap-2 text-gray-300">
                          <FaBook className="text-teal-400" />
                          {enrollment.course}
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                          <FaCalendarAlt className="text-teal-400" />
                          {new Date(enrollment.enrollmentDate).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                          <span>📞</span>
                          {enrollment.phone}
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                          <span>📅</span>
                          Applied: {new Date(enrollment.createdAt).toLocaleDateString()}
                        </div>
                      </div>

                      {enrollment.notes && (
                        <div className="flex items-start gap-2 text-sm text-gray-400 mb-3">
                          <FaStickyNote className="text-teal-400 mt-1 flex-shrink-0" />
                          <p className="line-clamp-2">{enrollment.notes}</p>
                        </div>
                      )}

                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs">
                          ID: {enrollment.id}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(enrollment.id);
                          }}
                          className="bg-cyan-500 bg-opacity-20 text-cyan-400 px-3 py-1 rounded-lg text-xs hover:bg-cyan-600 hover:text-white transition-all duration-200"
                        >
                          Delete
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📭</div>
                  <p className="text-gray-400 text-lg">No enrollments found</p>
                  {searchQuery && (
                    <p className="text-gray-500 text-sm mt-2">
                      No results for "{searchQuery}"
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Enrollment Details Sidebar */}
          <div className="xl:col-span-1">
            <div className="bg-gray-900/80 rounded-xl border border-gray-700 shadow-lg sticky top-6">
              <div className="p-4 bg-gray-800 border-b border-gray-700">
                <h2 className="text-xl font-semibold text-white">Enrollment Details</h2>
              </div>
              
              {selectedEnrollment ? (
                <div className="p-6">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-teal-500 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl">
                      🎓
                    </div>
                    <h3 className="text-xl font-bold text-white">{selectedEnrollment.fullName}</h3>
                    <p className="text-teal-400">{selectedEnrollment.course}</p>
                    <div className="mt-2">
                      {getStatusBadge(selectedEnrollment.status)}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <DetailItem icon="📧" label="Email" value={selectedEnrollment.email} />
                    <DetailItem icon="📞" label="Phone" value={selectedEnrollment.phone} />
                    <DetailItem icon="📚" label="Course" value={selectedEnrollment.course} />
                    <DetailItem icon="📅" label="Enrollment Date" 
                      value={new Date(selectedEnrollment.enrollmentDate).toLocaleDateString()} />
                    <DetailItem icon="⏰" label="Applied On" 
                      value={new Date(selectedEnrollment.createdAt).toLocaleString()} />
                    
                    {selectedEnrollment.notes && (
                      <div>
                        <label className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                          <FaStickyNote />
                          Notes
                        </label>
                        <div className="bg-gray-800 rounded-xl p-4 text-gray-300 text-sm border border-gray-700">
                          {selectedEnrollment.notes}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3 mt-6 pt-6 border-t border-gray-700">
                    <button
                      onClick={() => handleDelete(selectedEnrollment.id)}
                      className="flex-1 bg-cyan-500 bg-opacity-20 text-cyan-400 py-3 rounded-xl font-semibold hover:bg-cyan-600 hover:text-white transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <span>🗑️</span>
                      Delete
                    </button>
                    <button className="flex-1 bg-teal-500 text-white py-3 rounded-xl font-semibold hover:bg-teal-600 transition-all duration-200 flex items-center justify-center gap-2">
                      <span>✏️</span>
                      Edit
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">👆</div>
                  <p className="text-gray-400 text-lg">Select an enrollment</p>
                  <p className="text-gray-500 text-sm mt-2">
                    Click on an enrollment to view details
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Helper component for detail items
const DetailItem = ({ icon, label, value }) => (
  <div>
    <label className="flex items-center gap-2 text-gray-400 text-sm mb-1">
      <span>{icon}</span>
      {label}
    </label>
    <div className="text-white font-medium bg-gray-800 rounded-xl px-4 py-2 border border-gray-700">
      {value}
    </div>
  </div>
);

export default EnrollmentDetailsPage;