import { useNavigate } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  FaArrowRight,
  FaBook,
  FaGlobe,
  FaGraduationCap,
  FaSchool,
  FaUsers,
  FaStar,
  FaCheckCircle,
  FaChevronRight,
} from "react-icons/fa";
import {
  HiOutlineSparkles,
  HiOutlineAcademicCap,
  HiOutlineLightningBolt,
} from "react-icons/hi";

const categories = [
  {
    title: "Foundation",
    subtitle: "Classes 6–10",
    description:
      "Build a rock-solid academic base with conceptual clarity in Science, Maths & English — the perfect launchpad for any board.",
    levels: ["Class 6-7", "Class 8", "Class 9-10"],
    icon: <FaGraduationCap className="text-3xl" />,
    color: "from-teal-500 via-cyan-500 to-emerald-500",
    lightColor: "from-teal-50 to-cyan-50",
    shadowColor: "shadow-teal-500/20",
    borderColor: "border-teal-100",
    badgeBg: "bg-teal-50",
    badgeText: "text-teal-600",
    accentBg: "bg-teal-500",
    students: "600+",
    rating: "4.9",
    features: ["Concept Building", "Olympiad Prep", "Doubt Sessions"],
    badge: "Most Popular",
  },
  {
    title: "CBSE",
    subtitle: "NCERT Curriculum",
    description:
      "Complete CBSE board preparation aligned with NCERT syllabus covering all subjects with chapter-wise mastery.",
    levels: ["Class 6-8", "Class 9-10", "Class 11-12"],
    icon: <FaBook className="text-3xl" />,
    color: "from-blue-600 via-indigo-500 to-violet-500",
    lightColor: "from-blue-50 to-indigo-50",
    shadowColor: "shadow-blue-500/20",
    borderColor: "border-blue-100",
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-600",
    accentBg: "bg-blue-500",
    students: "500+",
    rating: "4.8",
    features: ["NCERT Based", "Board Focused", "Sample Papers"],
    badge: "Top Rated",
  },
  {
    title: "ICSE",
    subtitle: "CISCE Board",
    description:
      "Comprehensive ICSE coaching with emphasis on analytical skills, English proficiency & application-based learning.",
    levels: ["Class 6-8", "Class 9-10", "ISC 11-12"],
    icon: <FaGlobe className="text-3xl" />,
    color: "from-violet-500 via-purple-500 to-fuchsia-500",
    lightColor: "from-violet-50 to-purple-50",
    shadowColor: "shadow-violet-500/20",
    borderColor: "border-violet-100",
    badgeBg: "bg-violet-50",
    badgeText: "text-violet-600",
    accentBg: "bg-violet-500",
    students: "350+",
    rating: "4.9",
    features: ["Analytical Focus", "English Strong", "Lab Practicals"],
    badge: "Premium",
  },
  {
    title: "State Board",
    subtitle: "SSC / HSC",
    description:
      "Ace your SSC & HSC exams with expert coaching in Marathi & English medium — tailored to the state curriculum.",
    levels: ["Class 6-8", "SSC (9-10)", "HSC (11-12)"],
    icon: <FaSchool className="text-3xl" />,
    color: "from-amber-500 via-orange-500 to-rose-500",
    lightColor: "from-amber-50 to-orange-50",
    shadowColor: "shadow-amber-500/20",
    borderColor: "border-amber-100",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-600",
    accentBg: "bg-amber-500",
    students: "450+",
    rating: "4.8",
    features: ["Bilingual", "Board Toppers", "Revision Notes"],
    badge: "New Batch",
  },
];

const CategoryCard = ({ category, index }) => {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-60px" });
  const [hoveredLevel, setHoveredLevel] = useState(null);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group"
    >
      <div
        className={`relative bg-white rounded-3xl border ${category.borderColor} overflow-hidden transition-all duration-500 hover:shadow-2xl ${category.shadowColor} hover:-translate-y-3`}
      >
        {/* Top gradient header */}
        <div className={`relative h-40 bg-gradient-to-br ${category.color} p-6 overflow-hidden`}>
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                backgroundSize: "20px 20px",
              }}
            />
          </div>

          {/* Floating circles decoration */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full blur-sm" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full" />

          {/* Badge */}
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md text-white border border-white/20">
              <HiOutlineLightningBolt className="text-xs" />
              {category.badge}
            </span>
          </div>

          {/* Icon & Title */}
          <div className="relative z-10 flex flex-col h-full justify-end">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white mb-3 border border-white/20 group-hover:scale-110 transition-transform duration-500">
              {category.icon}
            </div>
            <h3 className="text-2xl font-extrabold text-white tracking-tight">
              {category.title}
            </h3>
            <p className="text-white/70 text-sm font-medium">
              {category.subtitle}
            </p>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6">
          {/* Description */}
          <p className="text-gray-500 text-sm leading-relaxed mb-5">
            {category.description}
          </p>

          {/* Stats row */}
          <div className="flex items-center gap-5 mb-5">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-lg ${category.badgeBg} flex items-center justify-center`}>
                <FaUsers className={`text-xs ${category.badgeText}`} />
              </div>
              <div>
                <p className="text-sm font-extrabold text-gray-900">{category.students}</p>
                <p className="text-[10px] text-gray-400">Students</p>
              </div>
            </div>
            <div className="w-px h-8 bg-gray-100" />
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-lg ${category.badgeBg} flex items-center justify-center`}>
                <FaStar className="text-xs text-amber-500" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-gray-900">{category.rating}</p>
                <p className="text-[10px] text-gray-400">Rating</p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-2 mb-6">
            {category.features.map((feature, i) => (
              <span
                key={i}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg ${category.badgeBg} text-[11px] font-semibold ${category.badgeText}`}
              >
                <FaCheckCircle className="text-[8px]" />
                {feature}
              </span>
            ))}
          </div>

          {/* Level selection */}
          <div className={`border-t ${category.borderColor} pt-5`}>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
              Select Your Level
            </p>
            <div className="flex flex-wrap gap-2 mb-5">
              {category.levels.map((level, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => navigate("/courses")}
                  onMouseEnter={() => setHoveredLevel(`${index}-${idx}`)}
                  onMouseLeave={() => setHoveredLevel(null)}
                  className={`relative px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 border overflow-hidden ${hoveredLevel === `${index}-${idx}`
                    ? `bg-gradient-to-r ${category.color} text-white border-transparent shadow-lg ${category.shadowColor}`
                    : `bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-300`
                    }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {level}
                </motion.button>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <motion.button
            onClick={() => navigate("/courses")}
            className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r ${category.color} text-white py-3.5 rounded-xl font-bold text-sm shadow-lg ${category.shadowColor} hover:shadow-xl transition-all duration-300`}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore {category.title} Courses
            <FaChevronRight className="text-xs group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        {/* Hover shine */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 pointer-events-none" />
      </div>
    </motion.div>
  );
};

const ExamCategories = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const navigate = useNavigate();

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-white via-gray-50/50 to-white">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-60 -left-60 w-[500px] h-[500px] bg-gradient-to-br from-teal-100/40 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-60 -right-60 w-[500px] h-[500px] bg-gradient-to-br from-blue-100/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-gradient-to-br from-purple-100/20 to-transparent rounded-full blur-3xl" />

        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div ref={sectionRef} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 text-teal-600 px-4 py-1.5 rounded-full mb-6"
          >
            <HiOutlineAcademicCap className="text-sm" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Our Courses
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-5 tracking-tight"
          >
            Choose Your{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                Learning Path
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 8C40 2 80 2 100 6C120 10 160 4 198 4"
                  stroke="url(#underline_grad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient
                    id="underline_grad"
                    x1="2"
                    y1="6"
                    x2="198"
                    y2="6"
                  >
                    <stop stopColor="#1AA79A" />
                    <stop offset="0.5" stopColor="#06b6d4" />
                    <stop offset="1" stopColor="#1AA79A" />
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
            Vidyarjan Tutorial offers{" "}
            <span className="font-bold text-gray-700">4 specialized board programs</span>.
            Pick the right one for your child and start their journey today.
          </motion.p>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6">
          {categories.map((category, index) => (
            <CategoryCard key={index} category={category} index={index} />
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 lg:mt-20 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white rounded-2xl border border-gray-100 shadow-lg shadow-gray-200/50 px-8 py-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-teal-500/25">
                <HiOutlineSparkles className="text-xl" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-gray-900">
                  Need guidance choosing?
                </p>
                <p className="text-xs text-gray-400">
                  Our counselors are here to help you pick the right path
                </p>
              </div>
            </div>
            <motion.button
              onClick={() => navigate("/contact-us")}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition-all duration-300 whitespace-nowrap"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              Get Free Counseling
              <FaArrowRight className="text-xs" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExamCategories;
