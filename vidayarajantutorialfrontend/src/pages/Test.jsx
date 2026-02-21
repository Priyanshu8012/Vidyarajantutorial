import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  FaStar,
  FaPlay,
  FaQuoteLeft,
  FaTrophy,
  FaGraduationCap,
  FaTimes,
  FaChevronRight,
  FaYoutube,
  FaUserGraduate,
  FaArrowRight,
} from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi";

/* ─── Accent palette for card variety ─── */
const accents = [
  { gradient: "from-teal-500 to-cyan-500", light: "bg-teal-50", text: "text-teal-600", border: "border-teal-100", shadow: "shadow-teal-500/20" },
  { gradient: "from-blue-500 to-indigo-500", light: "bg-blue-50", text: "text-blue-600", border: "border-blue-100", shadow: "shadow-blue-500/20" },
  { gradient: "from-emerald-500 to-teal-500", light: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100", shadow: "shadow-emerald-500/20" },
  { gradient: "from-purple-500 to-violet-500", light: "bg-purple-50", text: "text-purple-600", border: "border-purple-100", shadow: "shadow-purple-500/20" },
  { gradient: "from-amber-500 to-yellow-500", light: "bg-amber-50", text: "text-amber-600", border: "border-amber-100", shadow: "shadow-amber-500/20" },
  { gradient: "from-rose-500 to-pink-500", light: "bg-rose-50", text: "text-rose-600", border: "border-rose-100", shadow: "shadow-rose-500/20" },
];

/* ─── Testimonial Card ─── */
const TestimonialCard = ({
  testimonial,
  videoId,
  thumbnailUrls,
  index,
  onPlayVideo,
}) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });
  const accent = accents[index % accents.length];

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: (index % 6) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group"
    >
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-gray-200/60 hover:-translate-y-2 h-full flex flex-col">
        {/* Accent gradient line */}
        <div className={`h-1 bg-gradient-to-r ${accent.gradient}`} />

        {/* Video Thumbnail */}
        <div className="relative overflow-hidden h-52 shrink-0">
          {videoId ? (
            <>
              <img
                src={thumbnailUrls[0]}
                alt={testimonial.candidateName}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                onError={(e) => {
                  const img = e.target;
                  const currentSrc = img.src;
                  const currentIndex = thumbnailUrls.indexOf(currentSrc);
                  if (currentIndex < thumbnailUrls.length - 1) {
                    img.src = thumbnailUrls[currentIndex + 1];
                  } else {
                    img.style.display = "none";
                    if (e.target.nextSibling)
                      e.target.nextSibling.style.display = "flex";
                  }
                }}
              />
              {/* Fallback */}
              <div
                className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 items-center justify-center absolute inset-0"
                style={{ display: "none" }}
              >
                <div className="text-center">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${accent.gradient} flex items-center justify-center mx-auto mb-2 shadow-lg`}>
                    <FaPlay className="text-white text-lg ml-0.5" />
                  </div>
                  <p className="text-gray-400 font-medium text-xs">
                    Video Available
                  </p>
                </div>
              </div>

              {/* Hover overlay with play button */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 cursor-pointer"
                onClick={onPlayVideo}
              >
                <motion.div
                  className="w-16 h-16 bg-white/95 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-2xl"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaPlay className="text-cyan-500 text-xl ml-1" />
                </motion.div>
              </div>

              {/* YouTube badge */}
              <div className="absolute bottom-3 right-3 z-10">
                <div className="flex items-center gap-1.5 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded-lg">
                  <FaYoutube className="text-cyan-500 text-xs" />
                  <span className="text-white text-[10px] font-bold">
                    WATCH
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center">
              <div className="text-center">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${accent.gradient} flex items-center justify-center mx-auto mb-3 shadow-lg ${accent.shadow}`}>
                  <FaUserGraduate className="text-white text-2xl" />
                </div>
                <p className="text-gray-400 text-xs font-medium">Student</p>
              </div>
            </div>
          )}

          {/* AIR Rank Badge */}
          {testimonial.ranking && (
            <div className="absolute top-3 left-3 z-10">
              <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-teal-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg shadow-amber-500/30">
                <FaTrophy className="text-yellow-200 text-[10px]" />
                {testimonial.ranking.includes("AIR")
                  ? testimonial.ranking
                  : `AIR ${testimonial.ranking}`}
              </span>
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-5 flex-1 flex flex-col">
          {/* Candidate Info */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-base font-extrabold text-gray-900 group-hover:text-teal-600 transition-colors duration-300">
                {testimonial.candidateName}
              </h3>
              <p className={`text-xs font-semibold ${accent.text} mt-0.5`}>
                {testimonial.year} Year Classroom
              </p>
            </div>
            <div className="flex items-center gap-0.5 shrink-0 ml-3">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className="text-amber-400 text-[10px]"
                />
              ))}
            </div>
          </div>

          {/* Quote */}
          <div className="relative flex-1 mb-4">
            <FaQuoteLeft className="text-gray-100 text-lg mb-1.5" />
            <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
              {testimonial.description ||
                "An inspiring journey of success and achievement with Vidyarjan Tutorial."}
            </p>
          </div>

          {/* Watch Video Button */}
          {videoId && (
            <motion.button
              onClick={onPlayVideo}
              className={`mt-auto w-full flex items-center justify-center gap-2 bg-gradient-to-r ${accent.gradient} text-white py-3 rounded-xl font-bold text-sm shadow-lg ${accent.shadow} transition-all duration-300 group/btn`}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaPlay className="text-white/80 text-[10px] group-hover/btn:text-white transition-colors" />
              Watch Success Story
              <FaChevronRight className="text-[10px] text-white/60 group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-all" />
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

/* ─── Main Component ─── */
export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const backendUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    fetch(`${backendUrl}/api/testimonials`)
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setTestimonials(data);
        } else {
          console.error("Invalid data format:", data);
          setError("Invalid data format from API");
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching testimonials:", error);
        setError("Failed to load testimonials");
        setLoading(false);
      });
  }, [backendUrl]);

  const extractVideoId = (youtubeLink) => {
    if (!youtubeLink) return null;
    let videoId = "";
    if (youtubeLink.includes("youtube.com/watch?v=")) {
      videoId = youtubeLink.split("v=")[1];
      const ampersandPosition = videoId.indexOf("&");
      if (ampersandPosition !== -1)
        videoId = videoId.substring(0, ampersandPosition);
    } else if (youtubeLink.includes("youtu.be/")) {
      videoId = youtubeLink.split("youtu.be/")[1];
      const questionMarkPosition = videoId.indexOf("?");
      if (questionMarkPosition !== -1)
        videoId = videoId.substring(0, questionMarkPosition);
    } else if (youtubeLink.includes("youtube.com/embed/")) {
      videoId = youtubeLink.split("embed/")[1];
    }
    return videoId;
  };

  const getThumbnailUrl = (videoId) => {
    if (!videoId) return null;
    return [
      `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
      `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`,
      `https://img.youtube.com/vi/${videoId}/sddefault.jpg`,
    ];
  };

  /* ─── Loading State ─── */
  if (loading) {
    return (
      <section className="py-20 lg:py-28 bg-gradient-to-b from-gray-50/50 via-white to-gray-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="w-32 h-5 bg-gray-200 rounded-full mx-auto mb-4 animate-pulse" />
            <div className="w-64 h-10 bg-gray-200 rounded-xl mx-auto mb-3 animate-pulse" />
            <div className="w-96 h-4 bg-gray-100 rounded-lg mx-auto animate-pulse" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse"
              >
                <div className="h-1 bg-gray-200" />
                <div className="h-52 bg-gray-100" />
                <div className="p-5 space-y-3">
                  <div className="flex justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="w-3/4 h-4 bg-gray-100 rounded-lg" />
                      <div className="w-1/2 h-3 bg-gray-50 rounded-lg" />
                    </div>
                    <div className="w-16 h-4 bg-gray-50 rounded-lg" />
                  </div>
                  <div className="w-full h-14 bg-gray-50 rounded-lg" />
                  <div className="w-full h-10 bg-gray-100 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ─── Error State ─── */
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
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-teal-500/20"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Try Again
              <FaChevronRight className="text-xs" />
            </motion.button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* ─── Page Title Hero ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-24 pb-10 lg:pt-28 lg:pb-12">
        {/* Decorative backgrounds */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-gradient-to-br from-teal-500/15 to-transparent rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-amber-500/5 to-transparent rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/10 text-teal-400 px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm"
          >
            <FaYoutube className="text-sm text-cyan-400" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Video Testimonials
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight"
          >
            Students{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-amber-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Success Stories
              </span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                <path d="M2 8C40 2 80 3 100 6C120 9 160 4 198 5" stroke="url(#hero_line)" strokeWidth="3" strokeLinecap="round" />
                <defs>
                  <linearGradient id="hero_line" x1="2" y1="6" x2="198" y2="6">
                    <stop stopColor="#fbbf24" />
                    <stop offset="0.5" stopColor="#f97316" />
                    <stop offset="1" stopColor="#ef4444" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed mb-5"
          >
            Real stories from real students who transformed their dreams into
            reality with Vidyarjan Tutorial.
          </motion.p>

          {/* Stats pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {[
              { icon: <FaTrophy className="text-amber-400" />, label: "100+ Top Rankers" },
              { icon: <FaStar className="text-yellow-400" />, label: "4.9 Average Rating" },
              { icon: <FaGraduationCap className="text-teal-400" />, label: "5000+ Success Stories" },
            ].map((pill, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm"
              >
                {pill.icon}
                <span className="text-white/80 text-xs font-bold">
                  {pill.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Testimonials Grid Section ─── */}
      <section className="relative py-12 lg:py-16 overflow-hidden bg-gradient-to-b from-white via-gray-50/30 to-white">
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-amber-100/30 to-transparent rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-gradient-to-br from-teal-100/20 to-transparent rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div ref={sectionRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-10 lg:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-50 to-teal-50 border border-amber-100 text-amber-600 px-4 py-1.5 rounded-full mb-4"
            >
              <HiOutlineSparkles className="text-sm" />
              <span className="text-xs font-bold uppercase tracking-widest">
                Our Pride
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 tracking-tight"
            >
              Hear from Our{" "}
              <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                Champions
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed"
            >
              Watch video testimonials from students who cracked their dream
              exams with our guidance.
            </motion.p>
          </div>

          {/* Grid */}
          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {testimonials.map((testimonial, index) => {
                const videoId = extractVideoId(testimonial.youtubeLink);
                const thumbnailUrls = getThumbnailUrl(videoId);
                return (
                  <TestimonialCard
                    key={testimonial.id}
                    testimonial={testimonial}
                    videoId={videoId}
                    thumbnailUrls={thumbnailUrls}
                    index={index}
                    onPlayVideo={() => setSelectedVideo(videoId)}
                  />
                );
              })}
            </div>
          ) : (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="bg-white rounded-3xl border border-gray-100 p-12 max-w-md mx-auto shadow-lg">
                <div className="w-20 h-20 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <FaGraduationCap className="text-teal-400 text-3xl" />
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
                  No Testimonials Yet
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Our success stories are being curated. Check back soon!
                </p>
              </div>
            </motion.div>
          )}

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12"
          >
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-teal-500/30 shrink-0">
                  <FaYoutube className="text-2xl" />
                </div>
                <div>
                  <p className="text-lg font-extrabold text-white">
                    Want to share your story?
                  </p>
                  <p className="text-sm text-gray-400">
                    Your success inspires thousands of future aspirants
                  </p>
                </div>
              </div>
              <motion.button
                onClick={() =>
                  window.open(
                    `https://wa.me/919834301046?text=${encodeURIComponent(
                      "Hi! I want to share my success story with Vidyarjan Tutorial."
                    )}`,
                    "_blank"
                  )
                }
                className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-7 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-teal-500/25 whitespace-nowrap group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Share Your Story
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Video Modal */}
        <AnimatePresence>
          {selectedVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedVideo(null)}
            >
              <motion.div
                initial={{ scale: 0.85, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.85, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="bg-gray-900 rounded-2xl overflow-hidden max-w-4xl w-full shadow-2xl border border-white/10"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
                  <div className="flex items-center gap-2 text-white/60">
                    <FaYoutube className="text-cyan-500 text-lg" />
                    <span className="text-sm font-semibold">
                      Student Success Story
                    </span>
                  </div>
                  <motion.button
                    onClick={() => setSelectedVideo(null)}
                    className="w-8 h-8 bg-white/10 hover:bg-white/20 text-white rounded-lg flex items-center justify-center transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaTimes className="text-sm" />
                  </motion.button>
                </div>

                <div className="relative aspect-video bg-black">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                    title="Student Testimonial"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* line-clamp utility */}
      <style>{`
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
}