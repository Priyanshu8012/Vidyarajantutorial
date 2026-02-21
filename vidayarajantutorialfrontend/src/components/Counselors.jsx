import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaUserTie, FaGraduationCap, FaAward } from "react-icons/fa";

const API_BASE_URL = "http://localhost:5000/api"; // ✅ Your backend base URL

const Counselors = () => {
  const [counselors, setCounselors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch counselors from backend
  const fetchCounselors = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${API_BASE_URL}/counselors`);
      if (!response.ok) {
        throw new Error("Failed to fetch counselors");
      }

      const data = await response.json();
      setCounselors(data);
    } catch (err) {
      console.error("Error fetching counselors:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCounselors();
  }, []);

  // Loading state
  if (loading) {
    return (
      <section className="relative min-h-screen bg-gradient-to-b from-teal-50 via-white to-teal-100 py-20 px-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading counselors...</p>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-teal-50">
        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <p className="text-cyan-500 font-semibold">⚠️ {error}</p>
          <button
            onClick={fetchCounselors}
            className="mt-4 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-teal-50 via-white to-teal-100 py-20 px-6">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,165,0,0.15),transparent_60%)]"></div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16 relative z-10"
      >
        <h1 className="text-5xl font-bold text-teal-700 mb-3 flex justify-center items-center gap-3">
          <FaUserTie className="text-teal-500" /> Meet Our Counselors
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Our experienced counselors guide students with academic and career
          advice, ensuring their success through motivation and mentorship.
        </p>
      </motion.div>

      {/* Counselors Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 max-w-7xl mx-auto relative z-10">
        {counselors.map((counselor, index) => (
          <motion.div
            key={counselor.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -8 }}
            className="relative bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-6 flex flex-col items-center text-center border border-teal-100 hover:shadow-2xl transition-all duration-300"
          >
            {/* Profile Image */}
            <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-teal-500 shadow-md">
              <img
                src={
                  counselor.photo
                    ? `http://localhost:5000${counselor.photo}`
                    : "/assets/placeholder.png"
                }
                alt={counselor.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "/assets/placeholder.png";
                }}
              />
            </div>

            {/* Info */}
            <h2 className="mt-4 text-2xl font-semibold text-gray-900">
              {counselor.name}
            </h2>
            <p className="text-teal-600 font-medium text-sm uppercase tracking-wide">
              {counselor.designation}
            </p>

            {/* Qualification */}
            <div className="mt-3 flex items-center justify-center gap-2 text-gray-700 text-sm">
              <FaGraduationCap className="text-teal-500" />
              <span>{counselor.qualification}</span>
            </div>

            {/* Experience Badge */}
            <div className="mt-3 flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-xs px-4 py-1.5 rounded-full shadow-md">
              <FaAward />
              <span>{counselor.experience} Years Experience</span>
            </div>

            {/* Contact Info */}
            {(counselor.email || counselor.phone) && (
              <div className="mt-3 text-xs text-gray-600 space-y-1">
                {counselor.email && <div>{counselor.email}</div>}
                {counselor.phone && <div>{counselor.phone}</div>}
              </div>
            )}

            {/* Glow Hover Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {counselors.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 max-w-2xl mx-auto">
            <FaUserTie className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              No Counselors Available
            </h3>
            <p className="text-gray-600">
              Currently, there are no counselors available. Please check back
              soon.
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Counselors;
