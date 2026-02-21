import { useEffect, useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  FaTrophy,
  FaStar,
  FaAward,
  FaMedal,
  FaGraduationCap,
  FaChevronRight,
  FaArrowRight,
  FaQuoteLeft,
  FaUserGraduate,
} from "react-icons/fa";
import { HiOutlineSparkles, HiOutlineAcademicCap } from "react-icons/hi";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_BASE_URL;

/* ─── Stats data ─── */
const stats = [
  {
    number: "100+",
    label: "AIR Under 1000",
    icon: <FaStar className="text-lg" />,
    color: "from-amber-500 to-yellow-500",
    shadow: "shadow-amber-500/20",
  },
  {
    number: "50+",
    label: "Above 99%",
    icon: <FaMedal className="text-lg" />,
    color: "from-teal-500 to-cyan-500",
    shadow: "shadow-teal-500/20",
  },
  {
    number: "25+",
    label: "State Rankers",
    icon: <FaAward className="text-lg" />,
    color: "from-blue-500 to-indigo-500",
    shadow: "shadow-blue-500/20",
  },
  {
    number: "10+",
    label: "Perfect Scores",
    icon: <FaGraduationCap className="text-lg" />,
    color: "from-emerald-500 to-green-500",
    shadow: "shadow-emerald-500/20",
  },
];

/* ─── Topper Card ─── */
const TopperCard = ({ topper, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  /* Alternate accent colors for visual variety */
  const accents = [
    { gradient: "from-teal-500 to-cyan-500", light: "bg-teal-50", text: "text-teal-600", border: "border-teal-100" },
    { gradient: "from-blue-500 to-indigo-500", light: "bg-blue-50", text: "text-blue-600", border: "border-blue-100" },
    { gradient: "from-emerald-500 to-teal-500", light: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100" },
    { gradient: "from-purple-500 to-violet-500", light: "bg-purple-50", text: "text-purple-600", border: "border-purple-100" },
    { gradient: "from-amber-500 to-yellow-500", light: "bg-amber-50", text: "text-amber-600", border: "border-amber-100" },
    { gradient: "from-rose-500 to-pink-500", light: "bg-rose-50", text: "text-rose-600", border: "border-rose-100" },
  ];
  const accent = accents[index % accents.length];

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 6) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-gray-200/60 hover:-translate-y-2 h-full flex flex-col">
        {/* Gradient accent line */}
        <div className={`h-1 bg-gradient-to-r ${accent.gradient}`} />

        {/* Image */}
        <div className="relative overflow-hidden h-60 bg-gradient-to-b from-gray-100 to-gray-50 shrink-0">
          <img
            src={topper.image?.startsWith("http") ? topper.image : `${API_URL}${topper.image}`}
            alt={topper.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            onError={(e) => {
              e.target.style.display = "none";
              if (e.target.nextSibling) e.target.nextSibling.style.display = "flex";
            }}
          />
          {/* Fallback */}
          <div
            className="w-full h-full items-center justify-center absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200"
            style={{ display: "none" }}
          >
            <div className="text-center">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${accent.gradient} flex items-center justify-center mx-auto mb-2 shadow-lg`}>
                <FaUserGraduate className="text-2xl text-white" />
              </div>
              <p className="text-gray-400 text-xs font-medium">Student</p>
            </div>
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Rank badge */}
          <div className="absolute top-3 left-3 z-10">
            <div className={`w-10 h-10 bg-gradient-to-br ${accent.gradient} rounded-xl flex items-center justify-center shadow-lg border-2 border-white/40`}>
              <span className="text-white font-extrabold text-xs">#{index + 1}</span>
            </div>
          </div>

          {/* AIR Rank badge */}
          {topper.rank && (
            <div className="absolute top-3 right-3 z-10">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-white/90 backdrop-blur-sm text-gray-800 border border-white/50 shadow-sm">
                <FaTrophy className="text-amber-500 text-[8px]" />
                AIR {topper.rank}
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-5 text-center flex-1 flex flex-col">
          <h3 className="text-base font-extrabold text-gray-900 mb-1.5 group-hover:text-teal-600 transition-colors">
            {topper.name}
          </h3>

          {/* Achievement */}
          <div className={`${accent.light} ${accent.border} border rounded-xl p-2.5 mb-3`}>
            <div className={`flex items-center justify-center gap-1.5 ${accent.text}`}>
              <FaMedal className="text-[10px]" />
              <span className="font-bold text-xs">{topper.achievement}</span>
            </div>
          </div>

          {/* Course & Year */}
          <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mb-2">
            {topper.course && (
              <span className="bg-gray-50 px-2 py-0.5 rounded-md font-medium">{topper.course}</span>
            )}
            {topper.year && (
              <span className="bg-gray-50 px-2 py-0.5 rounded-md font-medium">{topper.year}</span>
            )}
          </div>

          {/* Description */}
          {topper.description && (
            <div className="mt-auto pt-3 border-t border-gray-50">
              <div className="flex items-start gap-2">
                <FaQuoteLeft className="text-gray-200 text-[10px] mt-0.5 shrink-0" />
                <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 text-left">
                  {topper.description}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

/* ─── Main Component ─── */
export default function TopPerformers() {
  const navigate = useNavigate();
  const [toppers, setToppers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  useEffect(() => {
    fetchToppers();
  }, []);

  const fetchToppers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/stories`);
      setToppers(response.data);
    } catch (err) {
      console.error("Error fetching toppers:", err);
      setError("Failed to load top performers.");
    } finally {
      setLoading(false);
    }
  };

  /* ── Error ── */
  if (error) {
    return (
      <section className="py-24 bg-gradient-to-b from-gray-50/50 via-white to-gray-50/30">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl border border-cyan-100 p-10 shadow-lg">
            <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <span className="text-3xl">⚠️</span>
            </div>
            <h3 className="text-xl font-extrabold text-gray-900 mb-2">
              Oops! Something went wrong
            </h3>
            <p className="text-gray-500 text-sm mb-6">{error}</p>
            <motion.button
              onClick={fetchToppers}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-teal-500/20"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Try Again
              <FaChevronRight className="text-[10px]" />
            </motion.button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-white via-teal-50/20 to-white">
      {/* ── Background ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-60 -left-60 w-[600px] h-[600px] bg-gradient-to-br from-amber-100/40 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-60 -right-60 w-[600px] h-[600px] bg-gradient-to-br from-teal-100/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-gradient-to-br from-cyan-100/15 to-transparent rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div ref={sectionRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Hero Header ── */}
        <div className="text-center mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-50 to-teal-50 border border-amber-100 text-amber-600 px-4 py-1.5 rounded-full mb-6"
          >
            <FaTrophy className="text-sm text-amber-500" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Hall of Fame
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-5 tracking-tight"
          >
            Our{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-amber-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                Star Alumni
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
              >
                <path
                  d="M2 8C40 2 80 3 100 6C120 9 160 4 198 5"
                  stroke="url(#alumni_line)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="alumni_line" x1="2" y1="6" x2="198" y2="6">
                    <stop stopColor="#f59e0b" />
                    <stop offset="0.5" stopColor="#f97316" />
                    <stop offset="1" stopColor="#ef4444" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Celebrating the exceptional achievements of our brightest students who
            set new benchmarks of excellence.
          </motion.p>
        </div>

        {/* ── Stats Row ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl border border-gray-100 p-5 text-center shadow-sm hover:shadow-lg transition-all duration-300 group"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mx-auto mb-3 shadow-lg ${stat.shadow} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}
              >
                {stat.icon}
              </div>
              <p className="text-2xl md:text-3xl font-extrabold text-gray-900">
                {stat.number}
              </p>
              <p className="text-xs text-gray-400 font-medium mt-0.5">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Toppers Grid ── */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse"
              >
                <div className="h-1 bg-gray-200" />
                <div className="h-60 bg-gray-100" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-100 rounded-lg w-3/4 mx-auto" />
                  <div className="h-8 bg-gray-50 rounded-xl" />
                  <div className="flex justify-center gap-2">
                    <div className="h-5 w-16 bg-gray-50 rounded-md" />
                    <div className="h-5 w-12 bg-gray-50 rounded-md" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : toppers.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {toppers.map((topper, index) => (
              <TopperCard key={topper.id} topper={topper} index={index} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="bg-white rounded-3xl border border-gray-100 p-12 max-w-md mx-auto shadow-lg">
              <div className="w-20 h-20 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <FaTrophy className="text-3xl text-teal-300" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-2">
                No Top Performers Yet
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Our achievers' success stories are being prepared. Check back soon
                to see our star performers!
              </p>
            </div>
          </motion.div>
        )}

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-teal-500/30 shrink-0">
                <HiOutlineSparkles className="text-2xl" />
              </div>
              <div>
                <p className="text-lg font-extrabold text-white">
                  Be our next success story
                </p>
                <p className="text-sm text-gray-400">
                  Join the legacy of excellence with expert guidance
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <motion.button
                onClick={() => navigate("/courses")}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-7 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-teal-500/25 whitespace-nowrap group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Start Your Journey
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                onClick={() => navigate("/contact")}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white px-6 py-3.5 rounded-xl font-bold text-sm border border-white/10 whitespace-nowrap transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Talk to Us
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* line-clamp utility */}
      <style>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
}