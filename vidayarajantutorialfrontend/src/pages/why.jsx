import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FaBookOpen,
  FaChartBar,
  FaChalkboardTeacher,
  FaUserTie,
  FaFlask,
  FaUsers,
  FaCheckCircle,
} from "react-icons/fa";
import { HiOutlineLightningBolt } from "react-icons/hi";

const features = [
  {
    icon: <FaBookOpen className="text-xl" />,
    title: "Time Tested",
    subtitle: "Learning Pedagogy",
    description: "Proven teaching methods refined over decades for maximum student success.",
    color: "from-blue-500 to-indigo-500",
    bg: "bg-blue-50",
    borderColor: "border-blue-100",
    text: "text-blue-600",
  },
  {
    icon: <FaChartBar className="text-xl" />,
    title: "Highest",
    subtitle: "Success Rate",
    description: "Industry-leading pass rates that consistently outperform national averages.",
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
    borderColor: "border-emerald-100",
    text: "text-emerald-600",
  },
  {
    icon: <FaChalkboardTeacher className="text-xl" />,
    title: "Learn from",
    subtitle: "Best Teachers",
    description: "Expert faculty from top institutions with decades of teaching experience.",
    color: "from-teal-500 to-cyan-500",
    bg: "bg-teal-50",
    borderColor: "border-teal-100",
    text: "text-teal-600",
  },
  {
    icon: <FaUserTie className="text-xl" />,
    title: "Personal",
    subtitle: "Mentorship",
    description: "One-on-one guidance to identify strengths and overcome weaknesses.",
    color: "from-purple-500 to-violet-500",
    bg: "bg-purple-50",
    borderColor: "border-purple-100",
    text: "text-purple-600",
  },
  {
    icon: <FaFlask className="text-xl" />,
    title: "Scientifically Designed",
    subtitle: "Study Material",
    description: "Curriculum crafted with research-backed approaches for optimal learning.",
    color: "from-rose-500 to-pink-500",
    bg: "bg-rose-50",
    borderColor: "border-rose-100",
    text: "text-rose-600",
  },
  {
    icon: <FaUsers className="text-xl" />,
    title: "Highly Competitive",
    subtitle: "Peer Group",
    description: "Study alongside ambitious, motivated peers who push you to excel.",
    color: "from-amber-500 to-yellow-500",
    bg: "bg-amber-50",
    borderColor: "border-amber-100",
    text: "text-amber-600",
  },
];

const FeatureCard = ({ feature, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div
        className={`bg-white rounded-2xl border ${feature.borderColor} p-6 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 h-full`}
      >
        {/* Icon */}
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white shadow-lg mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}
        >
          {feature.icon}
        </div>

        {/* Content */}
        <h3 className="text-lg font-extrabold text-gray-900 mb-0.5">
          {feature.title}
        </h3>
        <p className={`text-sm font-bold ${feature.text} mb-3`}>
          {feature.subtitle}
        </p>
        <p className="text-sm text-gray-400 leading-relaxed">
          {feature.description}
        </p>

        {/* Checkmark */}
        <div className="flex items-center gap-1.5 mt-4">
          <FaCheckCircle className={`text-xs ${feature.text}`} />
          <span className="text-xs font-semibold text-gray-500">
            Proven & Trusted
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default function WhyChooseUs() {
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
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* Left: Title */}
          <div className="lg:w-[380px] lg:sticky lg:top-32 shrink-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-teal-50 border border-teal-100 text-teal-600 px-4 py-1.5 rounded-full mb-6"
            >
              <HiOutlineLightningBolt className="text-sm" />
              <span className="text-xs font-bold uppercase tracking-widest">
                Why Us
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-5 tracking-tight leading-tight"
            >
              Why Choose{" "}
              <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                Vidyarjan
              </span>{" "}
              Tutorial?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-500 text-base leading-relaxed mb-6"
            >
              We offer a comprehensive learning ecosystem designed
              to bring out the best in every student.
            </motion.p>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex gap-6"
            >
              <div>
                <p className="text-3xl font-extrabold text-gray-900">95%</p>
                <p className="text-xs text-gray-400 font-medium">Success Rate</p>
              </div>
              <div className="w-px bg-gray-200" />
              <div>
                <p className="text-3xl font-extrabold text-gray-900">15+</p>
                <p className="text-xs text-gray-400 font-medium">Years Legacy</p>
              </div>
              <div className="w-px bg-gray-200" />
              <div>
                <p className="text-3xl font-extrabold text-gray-900">1500+</p>
                <p className="text-xs text-gray-400 font-medium">Students</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Features Grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
