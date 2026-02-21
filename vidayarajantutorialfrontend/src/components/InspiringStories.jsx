import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaTrophy,
  FaMedal,
  FaStar,
  FaGraduationCap,
  FaArrowRight,
  FaFire,
  FaChevronRight,
} from "react-icons/fa";
import {
  HiOutlineSparkles,
  HiOutlineLightningBolt,
  HiOutlineAcademicCap,
} from "react-icons/hi";

const API_BASE_URL = import.meta.env.VITE_BASE_URL;

const InspiringStories = () => {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const navigate = useNavigate();

  const categories = [
    { name: "All", icon: <HiOutlineSparkles className="text-sm" /> },
    { name: "IIT JEE", icon: <span>🚀</span> },
    { name: "NEET", icon: <span>⚕️</span> },
    { name: "10th Board", icon: <span>📚</span> },
    { name: "12th Board", icon: <span>🎓</span> },
  ];

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/api/students`);
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        const data = await response.json();
        if (Array.isArray(data)) {
          const updatedStudents = data.map((student) => ({
            ...student,
            photo: student.photo
              ? `${API_BASE_URL}${student.photo}`
              : "/api/placeholder/100/100",
          }));
          setStudents(updatedStudents);
          setFilteredStudents(updatedStudents);
        } else {
          throw new Error("Invalid data format from server.");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  useEffect(() => {
    setFilteredStudents(
      selectedCategory === "All"
        ? students
        : students.filter((s) => s.course === selectedCategory)
    );
  }, [selectedCategory, students]);

  const getCategoryCounts = (name) => {
    if (name === "All") return students.length;
    return students.filter((s) => s.course === name).length;
  };

  if (error) {
    return (
      <section className="py-20 bg-gradient-to-b from-gray-50/50 via-white to-gray-50/30">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl border border-cyan-100 p-10 shadow-lg">
            <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <span className="text-3xl">⚠️</span>
            </div>
            <h3 className="text-xl font-extrabold text-gray-900 mb-2">Connection Error</h3>
            <p className="text-gray-500 text-sm mb-6">{error}</p>
            <motion.button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Try Again
            </motion.button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-gradient-to-br from-teal-500/8 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-purple-500/5 to-transparent rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div ref={sectionRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 lg:mb-18">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 text-teal-400 px-4 py-1.5 rounded-full mb-6"
          >
            <FaTrophy className="text-sm text-amber-400" />
            <span className="text-xs font-bold uppercase tracking-widest">Success Stories</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight"
          >
            Inspiring{" "}
            <span className="bg-gradient-to-r from-teal-400 via-amber-400 to-teal-400 bg-clip-text text-transparent">
              Achievements
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Celebrating students who turned dreams into reality through dedication and expert guidance.
          </motion.p>
        </div>

        {/* Results Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="bg-gradient-to-r from-amber-500/10 to-teal-500/10 backdrop-blur-sm border border-amber-500/20 rounded-2xl p-6 mb-10 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-amber-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold mb-3">
            <FaFire className="text-[10px]" />
            OUTSTANDING 2024 RESULTS
          </div>
          <h3 className="text-xl md:text-2xl font-extrabold text-white">
            Every <span className="text-teal-400">Second</span> Student Scored{" "}
            <span className="text-amber-400">Above 90%</span>
          </h3>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 ${selectedCategory === cat.name
                  ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg shadow-teal-500/25"
                  : "bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10 hover:text-white"
                }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat.icon}
              {cat.name}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${selectedCategory === cat.name ? "bg-white/20" : "bg-white/10"
                }`}>
                {getCategoryCounts(cat.name)}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Students Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {loading
              ? [...Array(8)].map((_, i) => (
                <div
                  key={`skeleton-${i}`}
                  className="bg-white/5 rounded-2xl p-5 border border-white/10 animate-pulse"
                >
                  <div className="w-16 h-16 bg-white/10 rounded-2xl mx-auto mb-4" />
                  <div className="h-4 bg-white/10 rounded-lg mb-2 w-3/4 mx-auto" />
                  <div className="h-8 bg-white/10 rounded-lg mb-3" />
                  <div className="h-3 bg-white/5 rounded-lg w-1/2 mx-auto" />
                </div>
              ))
              : filteredStudents.length > 0
                ? filteredStudents.map((student, index) => (
                  <StudentCard key={student.id} student={student} index={index} />
                ))
                : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="col-span-full text-center py-16"
                  >
                    <div className="w-20 h-20 bg-teal-500/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                      <FaGraduationCap className="text-3xl text-teal-400/50" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-300 mb-2">No Students Found</h3>
                    <p className="text-gray-500 text-sm">
                      No students found for {selectedCategory} category.
                    </p>
                  </motion.div>
                )}
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 px-8 py-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white shadow-lg">
                <FaArrowRight />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-white">Ready to write your story?</p>
                <p className="text-xs text-gray-500">Join thousands of successful students</p>
              </div>
            </div>
            <motion.button
              onClick={() => navigate("/courses")}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-teal-500/25 whitespace-nowrap"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Start Your Journey
              <FaChevronRight className="text-xs" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const StudentCard = ({ student, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      layout
      className="group"
    >
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-center transition-all duration-500 hover:bg-white/10 hover:border-teal-500/30 hover:-translate-y-2 hover:shadow-xl hover:shadow-teal-500/5">
        {/* Photo */}
        <div className="relative flex justify-center mb-4">
          <div className="relative">
            <img
              src={student.photo}
              alt={student.name}
              className="w-18 h-18 rounded-2xl object-cover border-2 border-teal-500/50 shadow-lg group-hover:border-teal-400 transition-colors duration-300"
              style={{ width: "72px", height: "72px" }}
              onError={(e) => {
                e.target.style.display = "none";
                if (e.target.nextSibling) e.target.nextSibling.style.display = "flex";
              }}
            />
            <div
              className="w-[72px] h-[72px] rounded-2xl border-2 border-teal-500/50 bg-gradient-to-br from-teal-500 to-cyan-500 hidden items-center justify-center"
            >
              <FaGraduationCap className="text-xl text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center shadow-md">
              <FaStar className="text-[8px] text-gray-900" />
            </div>
          </div>
        </div>

        {/* Name */}
        <h3 className="text-sm font-extrabold text-white mb-2 leading-tight">
          {student.name}
        </h3>

        {/* Achievement */}
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-2.5 mb-3">
          <div className="flex items-center justify-center gap-1.5 text-amber-300">
            <FaMedal className="text-[10px]" />
            <span className="font-bold text-xs">{student.achievement}</span>
          </div>
        </div>

        {/* Course */}
        <p className="text-gray-500 text-xs font-medium">{student.course}</p>
      </div>
    </motion.div>
  );
};

export default InspiringStories;