import { useState, useEffect, useRef } from "react";
import {
  FaBars,
  FaTimes,
  FaShoppingCart,
  FaPhoneAlt,
  FaChevronDown,
  FaGraduationCap,
  FaLaptop,
  FaChalkboardTeacher,
  FaArrowRight,
} from "react-icons/fa";
import {
  HiOutlineBookOpen,
  HiOutlineAcademicCap,
  HiOutlineNewspaper,
  HiOutlineUserGroup,
  HiOutlineInformationCircle,
  HiOutlinePhone,
} from "react-icons/hi";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [courseDropdown, setCourseDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState("");
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Track scroll for glassmorphism effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Set active item based on current route
  useEffect(() => {
    setActiveItem(location.pathname);
  }, [location.pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setCourseDropdown(false);
  }, [location]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (path) => {
    navigate(path);
    setMenuOpen(false);
    setCourseDropdown(false);
  };

  const navItems = [
    {
      name: "Courses",
      path: "/courses",
      hasDropdown: true,
      icon: <HiOutlineBookOpen className="text-lg" />,
    },
    {
      name: "Free Content",
      path: "/resources",
      icon: <HiOutlineAcademicCap className="text-lg" />,
    },
    {
      name: "Exams",
      path: "/exams",
      icon: <HiOutlineNewspaper className="text-lg" />,
    },
    {
      name: "Teachers",
      path: "/teachers",
      icon: <HiOutlineUserGroup className="text-lg" />,
    },
    {
      name: "About Us",
      path: "/about-us",
      icon: <HiOutlineInformationCircle className="text-lg" />,
    },
    {
      name: "Contact",
      path: "/contact-us",
      icon: <HiOutlinePhone className="text-lg" />,
    },
    {
      name: "Publications",
      path: "/Our-publications",
      icon: <HiOutlineBookOpen className="text-lg" />,
    },
  ];

  const courseOptions = [
    {
      title: "Online Courses",
      description: "Learn from anywhere, anytime",
      icon: <FaLaptop className="text-xl" />,
      action: () => window.open("https://commz.courses.store/", "_blank"),
      color: "from-blue-500 to-cyan-400",
    },
    {
      title: "Offline Courses",
      description: "In-person classroom training",
      icon: <FaChalkboardTeacher className="text-xl" />,
      action: () => handleNavClick("/courses"),
      color: "from-teal-500 to-cyan-400",
    },
  ];

  // Stagger animation for mobile menu items
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.1 },
    },
    exit: {
      opacity: 0,
      transition: { staggerChildren: 0.03, staggerDirection: -1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
            ? "bg-white/80 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] border-b border-white/20"
            : "bg-white/60 backdrop-blur-xl border-b border-transparent"
          }`}
      >
        {/* Top accent line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500" />

        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 py-3">
          {/* Logo */}
          <motion.div
            className="flex items-center cursor-pointer z-10"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 no-underline"
            >
              <div className="relative">
                <div className="w-11 h-11 bg-gradient-to-br from-teal-500 via-cyan-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/25 rotate-3 hover:rotate-0 transition-transform duration-300">
                  <FaGraduationCap className="text-white text-xl -rotate-3 hover:rotate-0 transition-transform duration-300" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-gray-900 via-teal-700 to-cyan-600 bg-clip-text text-transparent leading-tight">
                  Vidyarjan
                </span>
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.2em] leading-tight">
                  Tutorial
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item, index) => {
              const isActive =
                activeItem === item.path ||
                (item.hasDropdown && activeItem.startsWith("/courses"));

              return (
                <div key={index} className="relative">
                  {item.hasDropdown ? (
                    <div
                      onMouseEnter={() => setCourseDropdown(true)}
                      onMouseLeave={() => setCourseDropdown(false)}
                      ref={dropdownRef}
                    >
                      <motion.button
                        className={`relative px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-300 flex items-center gap-1.5 group ${isActive
                            ? "text-teal-600 bg-teal-50/80"
                            : "text-gray-600 hover:text-gray-900 hover:bg-gray-50/80"
                          }`}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        {item.name}
                        <FaChevronDown
                          size={10}
                          className={`transition-transform duration-300 ${courseDropdown ? "rotate-180 text-teal-500" : "text-gray-400 group-hover:text-gray-600"
                            }`}
                        />
                        {isActive && (
                          <motion.div
                            layoutId="activeTab"
                            className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full"
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          />
                        )}
                      </motion.button>

                      {/* Mega Dropdown */}
                      <AnimatePresence>
                        {courseDropdown && (
                          <motion.div
                            initial={{ opacity: 0, y: 12, scale: 0.95 }}
                            animate={{ opacity: 1, y: 4, scale: 1 }}
                            exit={{ opacity: 0, y: 12, scale: 0.95 }}
                            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                            className="absolute left-1/2 -translate-x-1/2 mt-2 w-80 bg-white/95 backdrop-blur-2xl rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100/80 overflow-hidden z-50"
                          >
                            {/* Dropdown header */}
                            <div className="px-5 pt-4 pb-3 border-b border-gray-100">
                              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                                Explore Courses
                              </p>
                            </div>

                            <div className="p-3 space-y-1.5">
                              {courseOptions.map((option, i) => (
                                <motion.button
                                  key={i}
                                  onClick={option.action}
                                  className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50/80 transition-all duration-200 group/item text-left"
                                  whileHover={{ x: 4 }}
                                  whileTap={{ scale: 0.98 }}
                                >
                                  <div
                                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${option.color} flex items-center justify-center text-white shadow-lg shrink-0`}
                                  >
                                    {option.icon}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-gray-800 group-hover/item:text-teal-600 transition-colors">
                                      {option.title}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-0.5">
                                      {option.description}
                                    </p>
                                  </div>
                                  <FaArrowRight className="text-gray-300 text-xs group-hover/item:text-teal-400 group-hover/item:translate-x-1 transition-all" />
                                </motion.button>
                              ))}
                            </div>

                            {/* Dropdown footer */}
                            <div className="px-5 py-3 bg-gradient-to-r from-teal-50 to-cyan-50 border-t border-teal-100/50">
                              <button
                                onClick={() => handleNavClick("/courses")}
                                className="text-xs font-semibold text-teal-600 hover:text-teal-700 transition-colors flex items-center gap-1.5"
                              >
                                View all courses
                                <FaArrowRight className="text-[10px]" />
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <motion.button
                      onClick={() => handleNavClick(item.path)}
                      className={`relative px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-300 group ${isActive
                          ? "text-teal-600 bg-teal-50/80"
                          : "text-gray-600 hover:text-gray-900 hover:bg-gray-50/80"
                        }`}
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {item.name}
                      {isActive && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full"
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      )}
                    </motion.button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Section - Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Phone pill */}
            <motion.a
              href="tel:+919834301046"
              className="flex items-center gap-2 text-gray-500 bg-gray-50/80 hover:bg-gray-100/80 px-4 py-2 rounded-full border border-gray-200/60 transition-all duration-300 no-underline"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="relative">
                <FaPhoneAlt className="text-teal-500 text-xs" />
                <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              </div>
              <span className="text-xs font-semibold text-gray-600">
                +91 9834301046
              </span>
            </motion.a>

            {/* Store button */}
            <motion.button
              onClick={() =>
                window.open("https://commz.courses.store/", "_blank")
              }
              className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaShoppingCart size={14} />
              <span>Store</span>
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3 z-10">
            <motion.button
              onClick={() =>
                window.open("https://commz.courses.store/", "_blank")
              }
              className="relative text-gray-600 p-2.5 bg-gray-50/80 rounded-xl border border-gray-200/60"
              whileTap={{ scale: 0.9 }}
            >
              <FaShoppingCart size={16} />
            </motion.button>

            <motion.button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/25"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait">
                {menuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <FaTimes size={16} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <FaBars size={16} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content from hiding behind fixed navbar */}
      <div className="h-[60px]" />

      {/* Mobile Menu - Full Screen Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMenuOpen(false)}
            />

            {/* Slide-in Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white/95 backdrop-blur-2xl z-50 lg:hidden shadow-[-20px_0_60px_rgba(0,0,0,0.1)] flex flex-col"
            >
              {/* Mobile menu header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-md">
                    <FaGraduationCap className="text-white text-sm" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Vidyarjan</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest -mt-0.5">
                      Tutorial
                    </p>
                  </div>
                </div>
                <motion.button
                  onClick={() => setMenuOpen(false)}
                  className="w-9 h-9 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center transition-colors"
                  whileTap={{ scale: 0.9 }}
                >
                  <FaTimes className="text-gray-500 text-sm" />
                </motion.button>
              </div>

              {/* Menu items */}
              <motion.div
                className="flex-1 overflow-y-auto px-4 py-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <div className="space-y-1">
                  {navItems.map((item, index) => {
                    const isActive = activeItem === item.path;

                    return (
                      <motion.div key={index} variants={itemVariants}>
                        {item.hasDropdown ? (
                          <div>
                            <button
                              onClick={() => setCourseDropdown(!courseDropdown)}
                              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 ${isActive
                                  ? "bg-teal-50 text-teal-600"
                                  : "text-gray-700 hover:bg-gray-50"
                                }`}
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-gray-400">{item.icon}</span>
                                <span className="font-semibold text-sm">
                                  {item.name}
                                </span>
                              </div>
                              <FaChevronDown
                                size={12}
                                className={`text-gray-400 transition-transform duration-300 ${courseDropdown ? "rotate-180" : ""
                                  }`}
                              />
                            </button>

                            <AnimatePresence>
                              {courseDropdown && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.25 }}
                                  className="overflow-hidden"
                                >
                                  <div className="ml-4 pl-4 border-l-2 border-teal-200 space-y-1 py-1">
                                    {courseOptions.map((option, i) => (
                                      <motion.button
                                        key={i}
                                        onClick={option.action}
                                        className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-gray-600 hover:bg-teal-50 hover:text-teal-600 transition-all duration-200"
                                        whileTap={{ scale: 0.98 }}
                                      >
                                        <div
                                          className={`w-8 h-8 rounded-lg bg-gradient-to-br ${option.color} flex items-center justify-center text-white text-sm shadow-sm`}
                                        >
                                          {option.icon}
                                        </div>
                                        <div className="text-left">
                                          <p className="text-sm font-semibold">
                                            {option.title}
                                          </p>
                                          <p className="text-[10px] text-gray-400">
                                            {option.description}
                                          </p>
                                        </div>
                                      </motion.button>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleNavClick(item.path)}
                            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${isActive
                                ? "bg-teal-50 text-teal-600"
                                : "text-gray-700 hover:bg-gray-50"
                              }`}
                          >
                            <span className={isActive ? "text-teal-400" : "text-gray-400"}>
                              {item.icon}
                            </span>
                            <span className="font-semibold text-sm">
                              {item.name}
                            </span>
                            {isActive && (
                              <div className="ml-auto w-1.5 h-1.5 bg-teal-500 rounded-full" />
                            )}
                          </button>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Mobile menu footer */}
              <div className="px-5 py-5 border-t border-gray-100 space-y-3">
                {/* Phone */}
                <a
                  href="tel:+919834301046"
                  className="flex items-center gap-3 text-gray-600 no-underline"
                >
                  <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                    <FaPhoneAlt className="text-green-500 text-sm" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">
                      Call us now
                    </p>
                    <p className="text-sm font-bold text-gray-700">
                      +91 9834301046
                    </p>
                  </div>
                </a>

                {/* CTA Button */}
                <motion.button
                  onClick={() =>
                    window.open("https://commz.courses.store/", "_blank")
                  }
                  className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-teal-500/25 flex items-center justify-center gap-2"
                  whileTap={{ scale: 0.97 }}
                >
                  <FaShoppingCart size={14} />
                  Visit Our Store
                  <FaArrowRight size={12} />
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
