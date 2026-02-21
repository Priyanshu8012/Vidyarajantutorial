import CountUp from "react-countup";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaDownload, FaStar, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import { HiOutlineHeart } from "react-icons/hi";

const stats = [
  {
    icon: <FaDownload className="text-lg" />,
    value: 10,
    suffix: "k+",
    label: "Downloads",
    color: "from-blue-500 to-indigo-500",
    bg: "bg-blue-50",
    borderColor: "border-blue-100",
    text: "text-blue-600",
  },
  {
    icon: <FaStar className="text-lg" />,
    value: 5,
    suffix: "+",
    label: "App Rating",
    color: "from-amber-500 to-yellow-500",
    bg: "bg-amber-50",
    borderColor: "border-amber-100",
    text: "text-amber-600",
  },
  {
    icon: <FaMapMarkerAlt className="text-lg" />,
    value: 3,
    suffix: "+",
    label: "Cities Worldwide",
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
    borderColor: "border-emerald-100",
    text: "text-emerald-600",
  },
  {
    icon: <FaClock className="text-lg" />,
    value: 71,
    suffix: " mins",
    label: "Time Spent Daily",
    color: "from-teal-500 to-cyan-500",
    bg: "bg-teal-50",
    borderColor: "border-teal-100",
    text: "text-teal-600",
  },
];

const StatsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section className="relative py-20 lg:py-24 overflow-hidden bg-gradient-to-b from-gray-50/50 via-white to-gray-50/30">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[400px] h-[400px] bg-gradient-to-br from-teal-100/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-40 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-blue-100/15 to-transparent rounded-full blur-3xl" />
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
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-100 text-cyan-500 px-4 py-1.5 rounded-full mb-6"
          >
            <HiOutlineHeart className="text-sm" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Loved by All
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-5 tracking-tight"
          >
            Students & Parents{" "}
            <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
              Love Us
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed"
          >
            Numbers that speak for our commitment to academic excellence.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            >
              <div className={`bg-white rounded-2xl border ${stat.borderColor} p-6 lg:p-8 text-center transition-all duration-500 hover:shadow-xl hover:-translate-y-2 group`}>
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mx-auto mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                  {stat.icon}
                </div>

                {/* Number */}
                <h3 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-1">
                  {isInView && (
                    <CountUp start={0} end={stat.value} duration={2.5} separator="," />
                  )}
                  {stat.suffix}
                </h3>

                {/* Label */}
                <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
