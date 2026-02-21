import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaChalkboardTeacher, FaGraduationCap, FaAward } from "react-icons/fa";
import Counselors from "../components/Counselors";

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const backendUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    fetch(`${backendUrl}/api/profiles`)
      .then((response) => response.json())
      .then((data) => {
        console.log("API Response:", data);
        setTeachers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching teacher profiles:", error);
        setError("Failed to load teacher profiles.");
        setLoading(false);
      });
  }, [backendUrl]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-50 to-white">
        <p className="text-lg text-teal-600 font-medium animate-pulse">
          Loading teacher profiles...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-50 to-white">
        <p className="text-lg text-cyan-500 font-semibold">{error}</p>
      </div>
    );
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-teal-50 via-white to-teal-100 py-20 px-6">
      {/* Decorative Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,165,0,0.15),transparent_60%)]"></div>

      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16 relative z-10"
      >
        <h1 className="text-5xl font-bold text-teal-700 mb-3 flex justify-center items-center gap-3">
          <FaChalkboardTeacher className="text-teal-500" /> Meet Our Expert Teachers
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Our experienced faculty members are dedicated to helping students
          achieve academic excellence with personalized guidance.
        </p>
      </motion.div>

      {/* Teachers Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 max-w-7xl mx-auto relative z-10">
        {teachers.map((teacher, index) => (
          <motion.div
            key={teacher.id}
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
                  teacher.photo
                    ? `${backendUrl}${teacher.photo}`
                    : "/assets/placeholder.png"
                }
                alt={teacher.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "/assets/placeholder.png";
                }}
              />
            </div>

            {/* Info */}
            <h2 className="mt-4 text-2xl font-semibold text-gray-900">
              {teacher.name}
            </h2>
            <p className="text-teal-600 font-medium text-sm uppercase tracking-wide">
              {teacher.post}
            </p>

            {/* Education */}
            <div className="mt-3 flex items-center justify-center gap-2 text-gray-700 text-sm">
              <FaGraduationCap className="text-teal-500" />
              <span>{teacher.education}</span>
            </div>

            {/* Experience Badge */}
            <div className="mt-3 flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-xs px-4 py-1.5 rounded-full shadow-md">
              <FaAward />
              <span>{teacher.experience} Years Experience</span>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
          </motion.div>
        ))}
      </div>
      <div>
        <Counselors/>
      </div>
    </section>
  );
};

export default Teachers;
