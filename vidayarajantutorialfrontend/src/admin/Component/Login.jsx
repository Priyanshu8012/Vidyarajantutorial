import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  FaUserShield,
  FaEnvelope,
  FaLock,
  FaUser,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";
import {
  HiOutlineSparkles,
  HiOutlineAcademicCap,
  HiOutlineShieldCheck,
  HiOutlineCube,
} from "react-icons/hi";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const url = isLogin
        ? `${import.meta.env.VITE_BASE_URL}/login`
        : `${import.meta.env.VITE_BASE_URL}/register`;

      const data = isLogin
        ? { email: formData.email, password: formData.password }
        : formData;

      const response = await axios.post(url, data);

      if (isLogin) {
        localStorage.setItem("token", response.data.token);
        setMessage("Login successful... Redirecting");
        setTimeout(() => (window.location.href = "/daaasshboard5296"), 1200);
      } else {
        setMessage("Admin registered successfully! Please login.");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: <HiOutlineAcademicCap className="text-2xl" />,
      title: "Course Management",
      desc: "Add, edit & organize courses",
    },
    {
      icon: <HiOutlineShieldCheck className="text-2xl" />,
      title: "Secure Access",
      desc: "Role-based admin controls",
    },
    {
      icon: <HiOutlineCube className="text-2xl" />,
      title: "Content Control",
      desc: "Manage all website content",
    },
  ];

  return (
    <div className="relative flex h-screen w-screen overflow-hidden bg-gray-950">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Dynamic gradient that follows mouse */}
        <div
          className="absolute w-[800px] h-[800px] rounded-full opacity-20 blur-[120px] transition-all duration-[3000ms] ease-out"
          style={{
            background:
              "radial-gradient(circle, #1AA79A 0%, #0891b2 50%, transparent 70%)",
            left: `${mousePosition.x - 20}%`,
            top: `${mousePosition.y - 20}%`,
          }}
        />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-teal-500/10 to-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-teal-600/10 to-emerald-500/5 rounded-full blur-3xl" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-teal-400/30 rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              top: `${10 + i * 12}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Left Side – Premium Brand Panel */}
      <motion.div
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex flex-1 flex-col justify-between relative overflow-hidden"
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600/90 via-teal-700/80 to-gray-950/95 z-10" />

        {/* Decorative shapes */}
        <div className="absolute top-20 right-20 w-40 h-40 border border-white/10 rounded-3xl rotate-12 z-10" />
        <div className="absolute bottom-32 left-16 w-24 h-24 border border-teal-300/20 rounded-2xl -rotate-12 z-10" />
        <div className="absolute top-1/2 right-10 w-16 h-16 bg-teal-400/10 rounded-xl rotate-45 z-10" />

        {/* Content */}
        <div className="relative z-20 flex flex-col justify-center h-full px-12 xl:px-16">
          {/* Logo area */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                <FaUserShield className="text-2xl text-teal-200" />
              </div>
              <div>
                <h2 className="text-white font-bold text-xl tracking-wide">
                  Vidyarjan
                </h2>
                <p className="text-teal-200/70 text-xs uppercase tracking-[0.2em]">
                  Tutorial
                </p>
              </div>
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-1.5 rounded-full mb-6">
              <HiOutlineSparkles className="text-teal-200 text-sm" />
              <span className="text-teal-100 text-xs font-semibold uppercase tracking-wider">
                Admin Portal
              </span>
            </div>

            <h1 className="text-4xl xl:text-5xl font-extrabold text-white leading-tight mb-4">
              Manage Your
              <br />
              <span className="bg-gradient-to-r from-teal-200 via-cyan-200 to-emerald-200 bg-clip-text text-transparent">
                Academy Platform
              </span>
            </h1>

            <p className="text-teal-100/60 text-lg leading-relaxed max-w-md">
              A powerful dashboard to manage courses, students, content, and
              everything that powers Vidyarjan Tutorial.
            </p>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-12 space-y-3"
          >
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 + i * 0.15 }}
                className="flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-5 py-4 hover:bg-white/10 transition-colors duration-300 group cursor-default"
              >
                <div className="w-10 h-10 bg-teal-400/10 rounded-xl flex items-center justify-center text-teal-200 group-hover:bg-teal-400/20 transition-colors">
                  {feature.icon}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">
                    {feature.title}
                  </p>
                  <p className="text-teal-200/50 text-xs">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="relative z-20 px-12 pb-8">
          <div className="flex items-center gap-3 text-teal-200/30 text-xs">
            <div className="w-2 h-2 bg-teal-400/40 rounded-full animate-pulse" />
            <span>Vidyarjan Tutorial &copy; {new Date().getFullYear()}</span>
          </div>
        </div>
      </motion.div>

      {/* Right Side – Auth Form */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-1 justify-center items-center relative p-6 md:p-10"
      >
        <div className="relative z-10 w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-11 h-11 bg-teal-500/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-teal-500/20">
              <FaUserShield className="text-xl text-teal-400" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">Vidyarjan</h2>
              <p className="text-teal-400/60 text-[10px] uppercase tracking-[0.2em]">
                Tutorial Admin
              </p>
            </div>
          </div>

          {/* Auth card */}
          <motion.div
            layout
            className="bg-gray-900/60 backdrop-blur-2xl border border-gray-800/80 rounded-3xl p-8 md:p-10 shadow-2xl shadow-black/20"
          >
            {/* Header */}
            <motion.div layout="position" className="text-center mb-8">
              <motion.div
                key={isLogin ? "login-icon" : "signup-icon"}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-16 h-16 mx-auto mb-5 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-teal-500/20 rotate-3"
              >
                <FaUserShield className="text-2xl text-white" />
              </motion.div>

              <h2 className="text-2xl font-extrabold text-white mb-1 tracking-tight">
                {isLogin ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="text-gray-500 text-sm">
                {isLogin
                  ? "Sign in to access the admin dashboard"
                  : "Set up your admin credentials"}
              </p>
            </motion.div>

            {/* Messages */}
            <AnimatePresence mode="wait">
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-3 rounded-xl mb-5 text-sm font-medium"
                >
                  <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                  {message}
                </motion.div>
              )}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl mb-5 text-sm font-medium"
                >
                  <FaExclamationCircle className="text-red-400 flex-shrink-0" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence>
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div
                      className={`relative group rounded-xl transition-all duration-300 ${focusedField === "fullName"
                          ? "ring-2 ring-teal-500/50"
                          : ""
                        }`}
                    >
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-teal-400 transition-colors">
                        <FaUser className="text-sm" />
                      </div>
                      <input
                        type="text"
                        name="fullName"
                        placeholder="Full Name"
                        value={formData.fullName}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("fullName")}
                        onBlur={() => setFocusedField(null)}
                        required
                        className="w-full bg-gray-800/50 border border-gray-700/50 text-white placeholder-gray-500 pl-11 pr-4 py-3.5 rounded-xl outline-none focus:bg-gray-800/80 transition-all duration-300 text-sm"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email */}
              <div
                className={`relative group rounded-xl transition-all duration-300 ${focusedField === "email" ? "ring-2 ring-teal-500/50" : ""
                  }`}
              >
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-teal-400 transition-colors">
                  <FaEnvelope className="text-sm" />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Admin Email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  required
                  className="w-full bg-gray-800/50 border border-gray-700/50 text-white placeholder-gray-500 pl-11 pr-4 py-3.5 rounded-xl outline-none focus:bg-gray-800/80 transition-all duration-300 text-sm"
                />
              </div>

              {/* Password */}
              <div
                className={`relative group rounded-xl transition-all duration-300 ${focusedField === "password" ? "ring-2 ring-teal-500/50" : ""
                  }`}
              >
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-teal-400 transition-colors">
                  <FaLock className="text-sm" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  required
                  className="w-full bg-gray-800/50 border border-gray-700/50 text-white placeholder-gray-500 pl-11 pr-12 py-3.5 rounded-xl outline-none focus:bg-gray-800/80 transition-all duration-300 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-teal-400 transition-colors"
                >
                  {showPassword ? (
                    <FaEyeSlash className="text-sm" />
                  ) : (
                    <FaEye className="text-sm" />
                  )}
                </button>
              </div>

              {/* Submit button */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className={`w-full relative overflow-hidden bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white py-3.5 rounded-xl text-sm font-bold shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all duration-300 flex items-center justify-center gap-2 group mt-2 ${loading ? "opacity-60 cursor-not-allowed" : ""
                  }`}
              >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-700" />

                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Processing...</span>
                  </div>
                ) : (
                  <>
                    <span>{isLogin ? "Sign In" : "Create Account"}</span>
                    <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-gray-800" />
              <span className="text-gray-600 text-xs uppercase tracking-wider">
                or
              </span>
              <div className="flex-1 h-px bg-gray-800" />
            </div>

            {/* Toggle auth mode */}
            <div className="text-center">
              <p className="text-gray-500 text-sm">
                {isLogin ? "Don't have an account?" : "Already an admin?"}{" "}
                <button
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setMessage("");
                    setError("");
                  }}
                  className="text-teal-400 font-semibold hover:text-teal-300 transition-colors"
                >
                  {isLogin ? "Create Account" : "Sign In"}
                </button>
              </p>
            </div>
          </motion.div>

          {/* Bottom text */}
          <p className="text-center text-gray-700 text-xs mt-6">
            Protected by enterprise-grade security 🔒
          </p>
        </div>
      </motion.div>
    </div>
  );
}
