import React from "react";
import { Link } from "react-router-dom";
import {
  FaImage,
  FaUsers,
  FaStar,
  FaChalkboardTeacher,
  FaQuoteLeft,
  FaBlog,
  FaFileAlt,
  FaArrowRight,
} from "react-icons/fa";
import {
  HiOutlineSparkles,
  HiOutlineCog,
  HiOutlineColorSwatch,
} from "react-icons/hi";
import { motion } from "framer-motion";

const SiteCustomization = () => {
  const sections = [
    {
      title: "Update Banner",
      description: "Customize homepage banner images, text and call-to-action",
      link: "/update-banner",
      icon: <FaImage size={22} />,
      gradient: "from-sky-500 to-blue-600",
      iconBg: "bg-sky-500/10",
      iconColor: "text-sky-400",
      borderHover: "hover:border-sky-500/30",
    },
    {
      title: "Gallery Updates",
      description: "Manage photo gallery and media content",
      link: "/popular-courses",
      icon: <FaStar size={22} />,
      gradient: "from-amber-500 to-yellow-600",
      iconBg: "bg-amber-500/10",
      iconColor: "text-amber-400",
      borderHover: "hover:border-amber-500/30",
    },
    {
      title: "Teacher Update",
      description: "Update teacher profiles and contact information",
      link: "/book-free-demo",
      icon: <FaChalkboardTeacher size={22} />,
      gradient: "from-violet-500 to-purple-600",
      iconBg: "bg-violet-500/10",
      iconColor: "text-violet-400",
      borderHover: "hover:border-violet-500/30",
    },
    {
      title: "Our Students",
      description: "Highlight student achievements and success stories",
      link: "/our-students",
      icon: <FaUsers size={22} />,
      gradient: "from-teal-500 to-emerald-600",
      iconBg: "bg-teal-500/10",
      iconColor: "text-teal-400",
      borderHover: "hover:border-teal-500/30",
    },
    {
      title: "Stories that Inspire",
      description: "Manage motivational and inspirational stories",
      link: "/stories-that-inspire",
      icon: <FaQuoteLeft size={22} />,
      gradient: "from-indigo-500 to-blue-600",
      iconBg: "bg-indigo-500/10",
      iconColor: "text-indigo-400",
      borderHover: "hover:border-indigo-500/30",
    },
    {
      title: "Blog Update",
      description: "Create and manage blog posts and articles",
      link: "/blog-update",
      icon: <FaBlog size={22} />,
      gradient: "from-emerald-500 to-green-600",
      iconBg: "bg-emerald-500/10",
      iconColor: "text-emerald-400",
      borderHover: "hover:border-emerald-500/30",
    },
    {
      title: "Testimonial Update",
      description: "Update student and parent testimonials",
      link: "/testimonial-update",
      icon: <FaQuoteLeft size={22} />,
      gradient: "from-rose-500 to-pink-600",
      iconBg: "bg-rose-500/10",
      iconColor: "text-rose-400",
      borderHover: "hover:border-rose-500/30",
    },
    {
      title: "Teacher Job Forms",
      description: "View and manage teacher job applications",
      link: "/Teacher-job-Forms",
      icon: <FaFileAlt size={22} />,
      gradient: "from-cyan-500 to-teal-600",
      iconBg: "bg-cyan-500/10",
      iconColor: "text-cyan-400",
      borderHover: "hover:border-cyan-500/30",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
            <HiOutlineCog className="text-base" />
            <span>Admin</span>
            <span>/</span>
            <span className="text-teal-400">Site Customization</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/20">
                  <HiOutlineColorSwatch className="text-xl text-white" />
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                  Site Customization
                </h1>
              </div>
              <p className="text-gray-500 text-sm md:text-base max-w-lg">
                Manage and customize all sections of your website from one place.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-gray-800/60 border border-gray-700/50 px-4 py-2 rounded-xl self-start">
              <HiOutlineSparkles className="text-teal-400 text-sm" />
              <span className="text-xs text-gray-400 font-medium">
                {sections.length} Sections Available
              </span>
            </div>
          </div>
        </motion.div>

        {/* Grid Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.06 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {sections.map((section, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
            >
              <Link to={section.link} className="block group">
                <div
                  className={`relative overflow-hidden bg-gray-900/60 border border-gray-800/80 rounded-2xl p-6 transition-all duration-300 ${section.borderHover} hover:bg-gray-900/80`}
                >
                  {/* Hover gradient overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${section.gradient} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500`}
                  />

                  {/* Top row */}
                  <div className="relative z-10 flex items-start justify-between mb-5">
                    <div
                      className={`w-12 h-12 ${section.iconBg} rounded-xl flex items-center justify-center ${section.iconColor} group-hover:scale-110 transition-transform duration-300`}
                    >
                      {section.icon}
                    </div>
                    <motion.div
                      className="w-8 h-8 bg-gray-800/60 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0"
                    >
                      <FaArrowRight className="text-[10px] text-gray-400 group-hover:text-white transition-colors" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="text-base font-bold text-white mb-1.5 group-hover:text-white transition-colors">
                      {section.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                      {section.description}
                    </p>
                  </div>

                  {/* Bottom gradient line */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${section.gradient} opacity-0 group-hover:opacity-60 transition-opacity duration-500`}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 pt-6 border-t border-gray-800/50"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-teal-500 rounded-full" />
              <p className="text-gray-600 text-xs">
                Vidyarjan Tutorial — Admin Customization Panel
              </p>
            </div>
            <p className="text-gray-700 text-xs hidden sm:block">
              All changes reflect instantly on the website
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SiteCustomization;