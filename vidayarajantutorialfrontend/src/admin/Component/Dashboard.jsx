import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
    FaSignOutAlt,
    FaHome,
    FaUserGraduate,
    FaBook,
    FaChartLine,
    FaCogs,
    FaChalkboardTeacher,
    FaBullhorn,
    FaEdit,
    FaEnvelope,
    FaMoneyBillWave,
    FaFolderOpen,
    FaChevronRight,
    FaBars,
    FaTimes,

    FaArrowRight,
} from "react-icons/fa";
import {
    HiOutlineSparkles,
    HiOutlineTrendingUp,
} from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const Dashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [currentTime, setCurrentTime] = useState(new Date());


    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    const getGreeting = () => {
        const hour = currentTime.getHours();
        if (hour < 12) return "Good Morning";
        if (hour < 17) return "Good Afternoon";
        return "Good Evening";
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    const mainMenuItems = [
        { label: "Home", icon: <FaHome />, path: "/daaasshboard5296" },
        { label: "Students", icon: <FaUserGraduate />, path: "/users" },
        { label: "Courses & Modules", icon: <FaBook />, path: "/courses-update" },
        { label: "Resources Update", icon: <FaFolderOpen />, path: "/resources-update" },
        { label: "Support", icon: <FaEnvelope />, path: "/messages" },
        { label: "Analytics & Insights", icon: <FaChartLine />, path: "/reports" },
        { label: "Payment", icon: <FaMoneyBillWave />, path: "/payment" }
    ];

    const quickAccessItems = [
        {
            label: "Exam Updates",
            icon: <FaBook size={28} />,
            path: "/Exam-update",
            description: "Manage all Exams and content",
            gradient: "from-sky-500 to-blue-600",
            iconBg: "bg-sky-400/20",
            iconColor: "text-sky-300",
            shadow: "shadow-sky-500/10",
        },
        {
            label: "Live Classes",
            icon: <FaChalkboardTeacher size={28} />,
            path: "/live-classes",
            description: "Schedule and manage live sessions",
            gradient: "from-teal-500 to-emerald-600",
            iconBg: "bg-teal-400/20",
            iconColor: "text-teal-300",
            shadow: "shadow-teal-500/10",
        },
        {
            label: "Meet Our Counselors",
            icon: <FaChartLine size={28} />,
            path: "/study-material-update",
            description: "Upload and organize Our Counselors",
            gradient: "from-amber-500 to-orange-600",
            iconBg: "bg-amber-400/20",
            iconColor: "text-amber-300",
            shadow: "shadow-amber-500/10",
        },
        {
            label: "Our Publications",
            icon: <FaCogs size={28} />,
            path: "/assignmentss",
            description: "Create and evaluate publications",
            gradient: "from-fuchsia-500 to-purple-600",
            iconBg: "bg-fuchsia-400/20",
            iconColor: "text-fuchsia-300",
            shadow: "shadow-fuchsia-500/10",
        },
        {
            label: "Time-Table Updates",
            icon: <FaBullhorn size={28} />,
            path: "/announcements",
            description: "Broadcast important updates",
            gradient: "from-rose-500 to-pink-600",
            iconBg: "bg-rose-400/20",
            iconColor: "text-rose-300",
            shadow: "shadow-rose-500/10",
        },
        {
            label: "Customization",
            icon: <FaEdit size={28} />,
            path: "/site-customization",
            description: "Customize site appearance",
            gradient: "from-lime-500 to-green-600",
            iconBg: "bg-lime-400/20",
            iconColor: "text-lime-300",
            shadow: "shadow-lime-500/10",
        }
    ];

    // const statCards = [
    //     {
    //         label: "Total Students",
    //         value: stats.students.toLocaleString(),
    //         change: "+12%",
    //         icon: "👨‍🎓",
    //         gradient: "from-blue-500 to-cyan-500",
    //         bgGlow: "bg-blue-500/5",
    //     },
    //     {
    //         label: "Active Courses",
    //         value: stats.courses,
    //         change: "+5%",
    //         icon: "📚",
    //         gradient: "from-emerald-500 to-teal-500",
    //         bgGlow: "bg-emerald-500/5",
    //     },
    //     {
    //         label: "New Messages",
    //         value: stats.messages,
    //         change: "+23%",
    //         icon: "✉️",
    //         gradient: "from-violet-500 to-purple-500",
    //         bgGlow: "bg-violet-500/5",
    //     },
    //     {
    //         label: "Revenue",
    //         value: `₹${stats.revenue.toLocaleString()}`,
    //         change: "+18%",
    //         icon: "💰",
    //         gradient: "from-amber-500 to-orange-500",
    //         bgGlow: "bg-amber-500/5",
    //     }
    // ];

    return (
        <div className="flex h-screen w-screen bg-gray-950 text-white overflow-hidden">
            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="md:hidden fixed top-4 left-4 z-50 p-2.5 bg-gray-800 border border-gray-700 rounded-xl shadow-lg"
            >
                {isSidebarOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
            </button>

            {/* Sidebar */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.div
                        initial={{ x: -300, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -300, opacity: 0 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="w-72 bg-gray-900/95 backdrop-blur-2xl flex flex-col h-full fixed left-0 top-0 bottom-0 z-40 border-r border-gray-800/80"
                    >
                        {/* Sidebar glow */}
                        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-teal-500/20 via-transparent to-teal-500/20" />

                        {/* Logo */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="px-6 pt-6 pb-4"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/20">
                                    <span className="text-white font-extrabold text-lg">V</span>
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white tracking-wide">
                                        Vidyarjan
                                    </h2>
                                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] -mt-0.5">
                                        Tutorial Admin
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Admin Profile */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mx-4 mb-4 p-3.5 bg-gray-800/50 rounded-xl border border-gray-700/50"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full flex items-center justify-center font-bold text-white text-sm shadow-md shadow-teal-500/10">
                                    A
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-white">Admin</p>
                                    <p className="text-xs text-gray-500 truncate">vidyarjantutorial@gmail.com</p>
                                </div>
                                <div className="w-2 h-2 bg-emerald-400 rounded-full shadow-sm shadow-emerald-400/50" />
                            </div>
                        </motion.div>

                        {/* Divider */}
                        <div className="mx-6 mb-2">
                            <p className="text-[10px] text-gray-600 uppercase tracking-widest font-semibold">Navigation</p>
                        </div>

                        {/* Navigation Menu */}
                        <nav className="flex flex-col gap-0.5 flex-1 px-3 overflow-y-auto">
                            {mainMenuItems.map((item, index) => (
                                <motion.button
                                    key={item.label}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.05 * index }}
                                    onClick={() => navigate(item.path)}
                                    className={`flex items-center justify-between py-2.5 px-3.5 rounded-xl transition-all duration-200 text-sm group ${location.pathname === item.path
                                        ? "bg-teal-500/10 text-teal-400 border border-teal-500/20"
                                        : "text-gray-400 hover:bg-gray-800/60 hover:text-white"
                                        }`}
                                >
                                    <span className="flex items-center gap-3">
                                        <span className={`text-base ${location.pathname === item.path ? "text-teal-400" : "text-gray-500 group-hover:text-gray-300"}`}>
                                            {item.icon}
                                        </span>
                                        <span className="font-medium">{item.label}</span>
                                    </span>
                                    {location.pathname === item.path && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="w-1.5 h-1.5 bg-teal-400 rounded-full shadow-sm shadow-teal-400/50"
                                        />
                                    )}
                                </motion.button>
                            ))}
                        </nav>

                        {/* Logout Button */}
                        <div className="p-4">
                            <motion.button
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                onClick={handleLogout}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full flex items-center justify-center gap-2.5 py-3 bg-gray-800/60 hover:bg-red-500/10 border border-gray-700/50 hover:border-red-500/20 rounded-xl text-gray-400 hover:text-red-400 transition-all duration-300 text-sm font-medium"
                            >
                                <FaSignOutAlt className="text-sm" /> Sign Out
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'md:ml-72' : 'ml-0'} w-full`}>
                {/* Top Header Bar */}
                <div className="px-6 lg:px-8 py-5 border-b border-gray-800/80 bg-gray-950/80 backdrop-blur-xl sticky top-0 z-30">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="flex items-center gap-2 mb-0.5">
                                <p className="text-sm text-gray-500">{getGreeting()},</p>
                                <motion.span
                                    animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                                    transition={{ duration: 2.5, delay: 0.5 }}
                                    className="text-lg"
                                >
                                    👋
                                </motion.span>
                            </div>
                            <h1 className="text-xl font-bold text-white">Dashboard Overview</h1>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="hidden sm:flex items-center gap-2 bg-gray-800/60 border border-gray-700/50 px-4 py-2 rounded-xl">
                                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                                <span className="text-xs text-gray-400 font-medium">
                                    {currentTime.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-auto">
                    <div className="px-6 lg:px-8 py-6 space-y-6">


                        {/* Section header */}
                        <div className="flex items-center justify-between pt-2">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 px-3 py-1 rounded-full">
                                    <HiOutlineSparkles className="text-xs text-teal-400" />
                                    <span className="text-[10px] text-teal-400 font-bold uppercase tracking-wider">Quick Access</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-1 text-gray-600 text-xs">
                                <HiOutlineTrendingUp className="text-sm" />
                                <span>{quickAccessItems.length} shortcuts</span>
                            </div>
                        </div>

                        {/* Quick Access Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {quickAccessItems.map((item, index) => (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 + 0.08 * index, duration: 0.5 }}
                                    whileHover={{ y: -4, scale: 1.01 }}
                                    onClick={() => navigate(item.path)}
                                    className="cursor-pointer group relative overflow-hidden bg-gray-900/60 border border-gray-800/80 rounded-2xl p-6 hover:border-gray-700/60 transition-all duration-300"
                                >
                                    {/* Hover gradient overlay */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500`} />

                                    {/* Top row */}
                                    <div className="relative z-10 flex items-start justify-between mb-4">
                                        <div className={`w-14 h-14 ${item.iconBg} rounded-2xl flex items-center justify-center ${item.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                                            {item.icon}
                                        </div>
                                        <motion.div
                                            className="w-8 h-8 bg-gray-800/60 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                                            whileHover={{ scale: 1.1 }}
                                        >
                                            <FaArrowRight className="text-xs text-gray-400 group-hover:text-white" />
                                        </motion.div>
                                    </div>

                                    {/* Text */}
                                    <div className="relative z-10">
                                        <h3 className="text-base font-bold text-white mb-1 group-hover:text-white transition-colors">
                                            {item.label}
                                        </h3>
                                        <p className="text-xs text-gray-500 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>

                                    {/* Bottom gradient line */}
                                    <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Footer */}
                    <motion.footer
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="px-6 lg:px-8 py-6 border-t border-gray-800/50"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-teal-500 rounded-full" />
                                <p className="text-gray-600 text-xs">
                                    © {new Date().getFullYear()} Vidyarjan Tutorial — Admin Dashboard
                                </p>
                            </div>
                            <p className="text-gray-700 text-xs hidden sm:block">
                                Crafted with ❤️ for better education
                            </p>
                        </div>
                    </motion.footer>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;