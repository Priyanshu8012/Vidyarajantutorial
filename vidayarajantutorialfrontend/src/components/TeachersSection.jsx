import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FaGraduationCap,
  FaBrain,
  FaGlobeAmericas,
  FaChevronRight,
} from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi";

const teachers = [
  {
    name: "Mr. Satij Sir",
    subject: "Physics Faculty",
    experience: "14+ Years",
    institute: "IIS University",
    image: "/assets/Teachers/Satij.jpg",
    color: "from-blue-500 to-indigo-500",
    borderColor: "border-blue-200",
  },
  {
    name: "Mr. K. Sripad Sir",
    subject: "Physics Faculty",
    experience: "24+ Years",
    institute: "Kargil Veteran",
    image: "/assets/Teachers/Shripad.jpg",
    color: "from-teal-500 to-cyan-500",
    borderColor: "border-teal-200",
  },
  {
    name: "Mr. Rohit Sir",
    subject: "Chemistry Faculty",
    experience: "19+ Years",
    institute: "Jamia Hamdard",
    image: "/assets/Teachers/Rohit.jpg",
    color: "from-emerald-500 to-teal-500",
    borderColor: "border-emerald-200",
  },
  {
    name: "Dr. Madhurima Mam",
    subject: "Biology Faculty",
    experience: "8+ Years",
    institute: "IISC Bangalore",
    image: "/assets/Teachers/madhurima.png",
    color: "from-purple-500 to-violet-500",
    borderColor: "border-purple-200",
  },
];

const highlights = [
  {
    icon: <FaGraduationCap className="text-lg" />,
    title: "Top-tier faculties",
    desc: "Years of expertise in competitive exams",
    color: "from-blue-500 to-indigo-500",
    bg: "bg-blue-50",
    text: "text-blue-600",
  },
  {
    icon: <FaBrain className="text-lg" />,
    title: "Inspire understanding",
    desc: "Mentors who go beyond textbooks",
    color: "from-teal-500 to-cyan-500",
    bg: "bg-teal-50",
    text: "text-teal-600",
  },
  {
    icon: <FaGlobeAmericas className="text-lg" />,
    title: "4.5Cr+ teaching hours",
    desc: "In 57+ countries worldwide",
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
    text: "text-emerald-600",
  },
];

const TeacherCard = ({ teacher, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-gray-200/50 hover:-translate-y-2">
        {/* Top gradient */}
        <div className={`h-1.5 bg-gradient-to-r ${teacher.color}`} />

        {/* Image */}
        <div className="relative overflow-hidden h-56 bg-gradient-to-b from-gray-100 to-gray-50">
          <img
            src={teacher.image}
            alt={teacher.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Experience badge */}
          <div className="absolute top-3 right-3">
            <span className={`inline-flex items-center px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-white bg-gradient-to-r ${teacher.color} shadow-lg`}>
              {teacher.experience}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-5 text-center">
          <h3 className="text-base font-extrabold text-gray-900 mb-0.5 group-hover:text-teal-600 transition-colors">
            {teacher.name}
          </h3>
          <p className="text-sm font-semibold text-teal-500 mb-1">{teacher.subject}</p>
          <p className="text-xs text-gray-400 italic">{teacher.institute}</p>
        </div>
      </div>
    </motion.div>
  );
};

const TeachersSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-white via-gray-50/50 to-white">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-60 -right-60 w-[500px] h-[500px] bg-gradient-to-br from-teal-100/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-60 -left-60 w-[500px] h-[500px] bg-gradient-to-br from-blue-100/20 to-transparent rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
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
            className="inline-flex items-center gap-2 bg-teal-50 border border-teal-100 text-teal-600 px-4 py-1.5 rounded-full mb-6"
          >
            <HiOutlineSparkles className="text-sm" />
            <span className="text-xs font-bold uppercase tracking-widest">Expert Faculty</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-5 tracking-tight"
          >
            Greatest{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                Teachers
              </span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                <path d="M2 8C40 2 80 2 100 6C120 10 160 4 198 4" stroke="url(#teacher_line)" strokeWidth="3" strokeLinecap="round" />
                <defs>
                  <linearGradient id="teacher_line" x1="2" y1="6" x2="198" y2="6">
                    <stop stopColor="#f97316" />
                    <stop offset="0.5" stopColor="#ef4444" />
                    <stop offset="1" stopColor="#f97316" />
                  </linearGradient>
                </defs>
              </svg>
            </span>{" "}
            Inspire
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Learn from the best minds in education — our faculty brings decades of experience and passion for teaching.
          </motion.p>
        </div>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex flex-wrap justify-center gap-4 mb-14"
        >
          {highlights.map((h, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 px-5 py-3 shadow-sm"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${h.color} flex items-center justify-center text-white shadow-md`}>
                {h.icon}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">{h.title}</p>
                <p className="text-[11px] text-gray-400">{h.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {teachers.map((teacher, index) => (
            <TeacherCard key={index} teacher={teacher} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeachersSection;
