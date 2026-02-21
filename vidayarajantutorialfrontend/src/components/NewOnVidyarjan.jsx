import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, EffectCards } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FaStar,
  FaClock,
  FaBook,
  FaRocket,
  FaFire,
  FaUsers,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaWhatsapp,
  FaTag,
  FaPlayCircle,
} from "react-icons/fa";
import {
  HiOutlineSparkles,
  HiOutlineLightningBolt,
  HiOutlineTrendingUp,
} from "react-icons/hi";
import { useNavigate } from "react-router-dom";

export default function NewOnVidyarjan() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const courses = [
    {
      image: "/assets/new/6.jpg",
      title: "Foundation Excellence",
      subtitle: "Classes 6–10 | Comprehensive Prep",
      duration: "12 Months",
      level: "Beginner",
      rating: 4.9,
      students: "4.1k+",
      tag: "Most Popular",
      tagIcon: <FaFire className="text-[10px]" />,
      tagColor: "from-teal-500 to-emerald-600",
      accentColor: "border-teal-200",
      highlights: ["Maths", "Science", "English"],
      link: "#",
    },
    {
      image: "/assets/new/7.jpg",
      title: "State Board Success",
      subtitle: "Class 7 | Maharashtra State Board",
      duration: "12 Months",
      level: "Intermediate",
      rating: 4.8,
      students: "3.2k+",
      tag: "Bestseller",
      tagIcon: <HiOutlineTrendingUp className="text-xs" />,
      tagColor: "from-blue-500 to-indigo-600",
      accentColor: "border-blue-200",
      highlights: ["HSC/SSC", "Local Language", "Revision"],
      link: "#",
    },
    {
      image: "/assets/new/8.jpg",
      title: "Advanced Foundation",
      subtitle: "Class 8 | Multi-Board Support",
      duration: "12 Months",
      level: "Intermediate",
      rating: 4.9,
      students: "2.8k+",
      tag: "Top Rated",
      tagIcon: <FaStar className="text-[10px]" />,
      tagColor: "from-amber-500 to-orange-600",
      accentColor: "border-amber-200",
      highlights: ["Logic", "Science", "Aptitude"],
      link: "#",
    },
    {
      image: "/assets/new/9.jpg",
      title: "Pre-Board Mastery",
      subtitle: "Class 9 | Intensive Coaching",
      duration: "12 Months",
      level: "Advanced",
      rating: 4.7,
      students: "2.1k+",
      tag: "Featured",
      tagIcon: <FaRocket className="text-[10px]" />,
      tagColor: "from-purple-500 to-pink-600",
      accentColor: "border-purple-200",
      highlights: ["Full Syllabus", "Test Series"],
      link: "#",
    },
    {
      image: "/assets/new/CBSE7,8,9.jpg",
      title: "CBSE Core Program",
      subtitle: "Classes 7, 8, 9 | NCERT Excellence",
      duration: "12 Months",
      level: "All Levels",
      rating: 4.8,
      students: "3.5k+",
      tag: "NCERT Focus",
      tagIcon: <FaBook className="text-[10px]" />,
      tagColor: "from-cyan-500 to-blue-600",
      accentColor: "border-cyan-200",
      highlights: ["Science", "Maths", "Social"],
      link: "#",
    },
    {
      image: "/assets/new/Cbse,icse 8.jpg",
      title: "Hybrid Board Prep",
      subtitle: "Class 8 | CBSE & ICSE Integrated",
      duration: "12 Months",
      level: "Intermediate",
      rating: 4.9,
      students: "1.9k+",
      tag: "Customized",
      tagIcon: <HiOutlineSparkles className="text-xs" />,
      tagColor: "from-indigo-500 to-violet-600",
      accentColor: "border-indigo-200",
      highlights: ["Dual Boards", "Conceptual"],
      link: "#",
    },
    {
      image: "/assets/new/PCMB8,9,10.jpg",
      title: "Science & Math Pro",
      subtitle: "Classes 8–10 | PCMB Foundation",
      duration: "12 Months",
      level: "Intermediate",
      rating: 5.0,
      students: "2.4k+",
      tag: "Premium",
      tagIcon: <FaFire className="text-[10px]" />,
      tagColor: "from-rose-500 to-red-600",
      accentColor: "border-rose-200",
      highlights: ["Physics", "Chemistry", "Biology"],
      link: "#",
    },
    {
      image: "/assets/new/cbseicse7.jpg",
      title: "Junior Excellence",
      subtitle: "Class 7 | CBSE & ICSE Foundation",
      duration: "12 Months",
      level: "Beginner",
      rating: 4.8,
      students: "1.5k+",
      tag: "Early Start",
      tagIcon: <HiOutlineLightningBolt className="text-xs" />,
      tagColor: "from-emerald-500 to-teal-600",
      accentColor: "border-emerald-200",
      highlights: ["Base Concepts", "Interactive"],
      link: "#",
    },
    {
      image: "/assets/new/icse10.jpg",
      title: "ICSE Board Prep",
      subtitle: "Class 10 | CISCE Curriculum",
      duration: "12 Months",
      level: "Advanced",
      rating: 4.9,
      students: "3.1k+",
      tag: "ICSE Focus",
      tagIcon: <FaBook className="text-[10px]" />,
      tagColor: "from-violet-500 to-purple-600",
      accentColor: "border-violet-200",
      highlights: ["Analytical", "English", "Maths"],
      link: "#",
    },
  ];

  return (
    <section className="relative w-full py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-gray-50/30 via-white to-gray-50/50">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-teal-100/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-100/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-gradient-to-br from-amber-100/15 to-transparent rounded-full blur-3xl" />

        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
            backgroundSize: "36px 36px",
          }}
        />
      </div>

      <div ref={sectionRef} className="max-w-7xl mx-auto relative z-10 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 lg:mb-18">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 text-teal-600 px-4 py-1.5 rounded-full mb-6"
          >
            <FaFire className="text-sm text-teal-500" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Trending Now
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-5 tracking-tight"
          >
            What's{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                New
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 100 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 8C20 2 40 2 50 6C60 10 80 4 98 4"
                  stroke="url(#new_underline)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="new_underline" x1="2" y1="6" x2="98" y2="6">
                    <stop stopColor="#f97316" />
                    <stop offset="0.5" stopColor="#ef4444" />
                    <stop offset="1" stopColor="#f97316" />
                  </linearGradient>
                </defs>
              </svg>
            </span>{" "}
            on Vidyarjan
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Discover our latest courses with cutting-edge curriculum and expert
            guidance designed to accelerate your success.
          </motion.p>
        </div>

        {/* Course Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative"
        >
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 24 },
            }}
            navigation={{
              nextEl: ".new-swiper-next",
              prevEl: ".new-swiper-prev",
            }}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            className="!pb-4"
          >
            {courses.map((course, index) => (
              <SwiperSlide key={index}>
                <CourseCard {...course} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <motion.button
              className="new-swiper-prev w-12 h-12 rounded-xl bg-white border border-gray-200 shadow-md hover:shadow-lg flex items-center justify-center text-gray-500 hover:text-teal-500 hover:border-teal-200 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaChevronLeft className="text-sm" />
            </motion.button>
            <motion.button
              className="new-swiper-next w-12 h-12 rounded-xl bg-white border border-gray-200 shadow-md hover:shadow-lg flex items-center justify-center text-gray-500 hover:text-teal-500 hover:border-teal-200 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaChevronRight className="text-sm" />
            </motion.button>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 lg:mt-20"
        >
          <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl overflow-hidden p-8 md:p-12">
            {/* CTA background */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-teal-500/10 to-transparent rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-2xl" />
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
                  backgroundSize: "24px 24px",
                }}
              />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-teal-300 px-3 py-1 rounded-full mb-3 border border-white/10">
                  <FaRocket className="text-xs" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Start Learning
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
                  Ready to begin your journey?
                </h3>
                <p className="text-gray-400 text-sm md:text-base max-w-md">
                  Explore all courses and find the perfect program that matches
                  your goals and ambitions.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <motion.button
                  onClick={() => navigate("/courses")}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all duration-300 whitespace-nowrap"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <FaPlayCircle className="text-sm" />
                  Explore All Courses
                </motion.button>
                <motion.a
                  href="https://wa.me/9595849800"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500/20 hover:bg-green-500/30 backdrop-blur-sm text-green-300 px-8 py-3.5 rounded-xl font-bold text-sm border border-green-500/20 transition-all duration-300 whitespace-nowrap no-underline"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <FaWhatsapp className="text-base" />
                  Chat with us
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const CourseCard = ({
  image,
  title,
  subtitle,
  duration,
  level,
  rating,
  students,
  tag,
  tagIcon,
  tagColor,
  accentColor,
  highlights,
  index,
}) => {
  return (
    <motion.div
      className={`bg-white rounded-2xl overflow-hidden group cursor-pointer border ${accentColor} transition-all duration-500 hover:shadow-2xl hover:shadow-gray-200/50 hover:-translate-y-2`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[4/5] bg-gray-50">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Tag Badge */}
        <div className="absolute top-3 left-3 z-10">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-white bg-gradient-to-r ${tagColor} shadow-lg backdrop-blur-sm`}
          >
            {tagIcon}
            {tag}
          </span>
        </div>


        {/* Image overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Hover play icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl">
            <FaPlayCircle className="text-teal-500 text-xl ml-0.5" />
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5">
        {/* Subject highlights */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {highlights.map((h, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-md bg-gray-50 text-[10px] font-semibold text-gray-500 border border-gray-100"
            >
              {h}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="text-base font-extrabold text-gray-900 mb-0.5 line-clamp-1 group-hover:text-teal-600 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-xs text-gray-400 font-medium mb-4">{subtitle}</p>

        {/* Meta row */}
        <div className="flex items-center gap-3 text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <FaClock className="text-[10px] text-gray-400" />
            <span className="text-xs font-semibold">{duration}</span>
          </div>
          <div className="w-px h-3 bg-gray-200" />
          <div className="flex items-center gap-1">
            <FaBook className="text-[10px] text-gray-400" />
            <span className="text-xs font-semibold">{level}</span>
          </div>
        </div>

        {/* Rating & Students */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg border border-amber-100">
              <FaStar className="text-amber-400 text-[10px]" />
              <span className="text-xs font-bold text-gray-700">{rating}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-400">
              <FaUsers className="text-[10px]" />
              <span className="text-[11px] font-medium">{students}</span>
            </div>
          </div>
        </div>


        {/* CTA Button */}
        <motion.a
          href="https://wa.me/9595849800"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all duration-300 no-underline group/btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FaWhatsapp className="text-base group-hover/btn:animate-bounce" />
          Enroll Now
          <FaArrowRight className="text-xs opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-0 transition-all duration-300" />
        </motion.a>
      </div>
    </motion.div>
  );
};