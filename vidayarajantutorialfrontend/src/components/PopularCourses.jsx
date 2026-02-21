import { useNavigate } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FaArrowRight,
  FaClock,
  FaUserGraduate,
  FaStar,
  FaChevronRight,
  FaFlask,
  FaAtom,
  FaBookOpen,
  FaChalkboardTeacher,
} from "react-icons/fa";
import {
  HiOutlineAcademicCap,
  HiOutlineSparkles,
  HiOutlineLightningBolt,
} from "react-icons/hi";

const courses = [
  {
    id: 1,
    name: "Foundation",
    subtitle: "Strong Basics for Future Success",
    color: "from-teal-600 via-teal-500 to-cyan-400",
    shadowColor: "shadow-teal-500/20",
    bgAccent: "bg-teal-50",
    textAccent: "text-teal-600",
    borderAccent: "border-teal-100",
    icon: <FaBookOpen className="text-2xl" />,
    duration: "1 Year",
    students: "500+",
    rating: "4.9",
    badge: "Most Popular",
    badgeColor: "from-teal-500 to-cyan-500",
    link: "/courses",
  },
  {
    id: 2,
    name: "State Board",
    subtitle: "Maharashtra State Board Excellence",
    color: "from-blue-600 via-sky-500 to-cyan-400",
    shadowColor: "shadow-blue-500/20",
    bgAccent: "bg-blue-50",
    textAccent: "text-blue-600",
    borderAccent: "border-blue-100",
    icon: <FaChalkboardTeacher className="text-2xl" />,
    duration: "1 Year",
    students: "450+",
    rating: "4.8",
    badge: "Trending",
    badgeColor: "from-blue-500 to-cyan-500",
    link: "/courses",
  },
  {
    id: 3,
    name: "CBSE",
    subtitle: "CBSE Board Exam Preparation",
    color: "from-emerald-600 via-green-500 to-teal-400",
    shadowColor: "shadow-green-500/20",
    bgAccent: "bg-emerald-50",
    textAccent: "text-emerald-600",
    borderAccent: "border-emerald-100",
    icon: <FaAtom className="text-2xl" />,
    duration: "1 Year",
    students: "350+",
    rating: "4.9",
    badge: "New Batch",
    badgeColor: "from-emerald-500 to-teal-500",
    link: "/courses",
  },
  {
    id: 4,
    name: "ICSE",
    subtitle: "ICSE Board Exam Mastery",
    color: "from-violet-600 via-purple-500 to-fuchsia-500",
    shadowColor: "shadow-purple-500/20",
    bgAccent: "bg-purple-50",
    textAccent: "text-purple-600",
    borderAccent: "border-purple-100",
    icon: <FaFlask className="text-2xl" />,
    duration: "1 Year",
    students: "300+",
    rating: "5.0",
    badge: "Premium",
    badgeColor: "from-purple-500 to-pink-500",
    link: "/courses",
  },
];

const stats = [
  { label: "Active Students", value: "1500+", icon: <FaUserGraduate /> },
  { label: "Courses Offered", value: "15+", icon: <HiOutlineAcademicCap /> },
  { label: "Success Rate", value: "95%", icon: <HiOutlineSparkles /> },
];

const CourseCard = ({ course, index, onClick }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div
        className={`relative bg-white rounded-3xl border ${course.borderAccent} overflow-hidden transition-all duration-500 hover:shadow-2xl ${course.shadowColor} hover:-translate-y-2`}
      >
        {/* Top gradient bar */}
        <div className={`h-1.5 w-full bg-gradient-to-r ${course.color}`} />

        {/* Badge */}
        <div className="absolute top-5 right-4 z-10">
          <span
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white bg-gradient-to-r ${course.badgeColor} shadow-lg`}
          >
            <HiOutlineLightningBolt className="text-xs" />
            {course.badge}
          </span>
        </div>

        <div className="p-6 pb-5">
          {/* Icon */}
          <div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center text-white shadow-lg ${course.shadowColor} mb-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}
          >
            {course.icon}
          </div>

          {/* Title */}
          <h3 className="text-xl font-extrabold text-gray-900 mb-1 group-hover:text-gray-800 transition-colors">
            {course.name}
          </h3>
          <p className="text-sm text-gray-400 font-medium mb-5">
            {course.subtitle}
          </p>

          {/* Stats row */}
          <div className="flex items-center gap-4 mb-5">
            <div className="flex items-center gap-1.5 text-gray-500">
              <FaClock className="text-xs text-gray-400" />
              <span className="text-xs font-semibold">{course.duration}</span>
            </div>
            <div className="w-px h-3 bg-gray-200" />
            <div className="flex items-center gap-1.5 text-gray-500">
              <FaUserGraduate className="text-xs text-gray-400" />
              <span className="text-xs font-semibold">{course.students}</span>
            </div>
            <div className="w-px h-3 bg-gray-200" />
            <div className="flex items-center gap-1.5">
              <FaStar className="text-xs text-amber-400" />
              <span className="text-xs font-bold text-gray-700">
                {course.rating}
              </span>
            </div>
          </div>

          {/* CTA */}
          <div
            className={`flex items-center justify-between pt-4 border-t ${course.borderAccent}`}
          >
            <span
              className={`text-sm font-bold ${course.textAccent} group-hover:underline underline-offset-2`}
            >
              Explore Course
            </span>
            <div
              className={`w-9 h-9 rounded-xl ${course.bgAccent} flex items-center justify-center transition-all duration-300 group-hover:bg-gradient-to-br group-hover:${course.color} group-hover:shadow-lg`}
            >
              <FaArrowRight
                className={`text-xs ${course.textAccent} transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5`}
              />
            </div>
          </div>
        </div>

        {/* Hover shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 pointer-events-none" />
      </div>
    </motion.div>
  );
};

const PopularCourses = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-gray-50/50 via-white to-gray-50/30">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-teal-200/30 to-red-200/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-purple-200/20 to-blue-200/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-teal-100/10 to-transparent rounded-full blur-3xl" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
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
            className="inline-flex items-center gap-2 bg-teal-50 border border-teal-100 text-teal-600 px-4 py-1.5 rounded-full mb-6"
          >
            <HiOutlineSparkles className="text-sm" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Popular Programs
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-5 tracking-tight"
          >
            Explore Our{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                Popular Courses
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 8C50 2 100 2 150 6C200 10 250 4 298 4"
                  stroke="url(#paint0_linear)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear"
                    x1="2"
                    y1="6"
                    x2="298"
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
            Carefully designed programs to help you crack competitive exams
            with confidence and achieve your dream career.
          </motion.p>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex flex-wrap justify-center gap-6 md:gap-10 mb-14"
        >
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-500">
                {stat.icon}
              </div>
              <div>
                <p className="text-xl font-extrabold text-gray-900">
                  {stat.value}
                </p>
                <p className="text-xs text-gray-400 font-medium">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {courses.map((course, index) => (
            <CourseCard
              key={course.id}
              course={course}
              index={index}
              onClick={() => navigate(course.link)}
            />
          ))}
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 lg:mt-20"
        >
          <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl overflow-hidden p-8 md:p-12">
            {/* CTA Background decorations */}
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
                <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
                  Can't find the right course?
                </h3>
                <p className="text-gray-400 text-sm md:text-base max-w-md">
                  Browse our complete catalog with 15+ courses designed for every competitive exam.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <motion.button
                  onClick={() => navigate("/courses")}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all duration-300 whitespace-nowrap"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  View All Courses
                  <FaChevronRight className="text-xs" />
                </motion.button>
                <motion.button
                  onClick={() => navigate("/contact-us")}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 backdrop-blur-sm text-white px-8 py-3.5 rounded-xl font-bold text-sm border border-white/10 transition-all duration-300 whitespace-nowrap"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Talk to Expert
                  <FaArrowRight className="text-xs" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularCourses;