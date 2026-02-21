import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaCalendarAlt,
  FaFileAlt,
  FaLightbulb,
  FaTrophy,
  FaChalkboardTeacher,
  FaBookOpen,
  FaUsers,
  FaClock,
  FaRegCalendarCheck,
  FaChartLine,
  FaUserGraduate,
  FaStar,
  FaArrowRight
} from "react-icons/fa";
import ExamCalendar from "./ExamCalendar";
import TimeTableUpdate from "../components/TimeTableUpdate";
const exams = [
  {
    name: "JEE Main & Advanced",
    date: "April 2025",
    daysLeft: "120 days",
    icon: <FaCalendarAlt />,
    color: "from-blue-500 to-cyan-500",
    status: "Upcoming",
    description: "Engineering Entrance Examination"
  },
  {
    name: "NEET 2025",
    date: "May 2025",
    daysLeft: "150 days",
    icon: <FaCalendarAlt />,
    color: "from-green-500 to-emerald-500",
    status: "Upcoming",
    description: "Medical Entrance Examination"
  },
  {
    name: "CBSE Board Exams",
    date: "March 2025",
    daysLeft: "90 days",
    icon: <FaCalendarAlt />,
    color: "from-purple-500 to-pink-500",
    status: "Approaching",
    description: "Class 12 Board Examination"
  },
  {
    name: "ICSE Board Exams",
    date: "March 2025",
    daysLeft: "95 days",
    icon: <FaCalendarAlt />,
    color: "from-teal-500 to-cyan-500",
    status: "Approaching",
    description: "Class 12 Board Examination"
  },
  {
    name: "Vidyarjan Scholarship Test",
    date: "June 2025",
    daysLeft: "180 days",
    icon: <FaCalendarAlt />,
    color: "from-yellow-500 to-amber-500",
    status: "Registration Open",
    description: "Merit-based Scholarship Test"
  },
];

const features = [
  {
    title: "Exam Syllabus & Pattern",
    description: "Get detailed syllabus and pattern for each exam with chapter-wise weightage analysis.",
    icon: <FaFileAlt />,
    color: "bg-blue-100 text-blue-600",
    gradient: "from-blue-50 to-blue-100"
  },
  {
    title: "Mock Tests & Previous Papers",
    description: "Practice with AI-powered mock tests and past 10 years' question papers with detailed solutions.",
    icon: <FaFileAlt />,
    color: "bg-green-100 text-green-600",
    gradient: "from-green-50 to-green-100"
  },
  {
    title: "Exam Tips & Strategies",
    description: "Expert advice, time management strategies, and proven preparation techniques for success.",
    icon: <FaLightbulb />,
    color: "bg-yellow-100 text-yellow-600",
    gradient: "from-yellow-50 to-yellow-100"
  },
  {
    title: "Topper's Insights",
    description: "Learn from the experiences, study routines, and success secrets of previous year toppers.",
    icon: <FaTrophy />,
    color: "bg-purple-100 text-purple-600",
    gradient: "from-purple-50 to-purple-100"
  },
  {
    title: "Live Doubt-Solving Sessions",
    description: "Join expert-led live sessions to clarify doubts instantly with interactive Q&A.",
    icon: <FaChalkboardTeacher />,
    color: "bg-cyan-100 text-cyan-600",
    gradient: "from-cyan-50 to-cyan-100"
  },
  {
    title: "Personalized Study Plans",
    description: "AI-powered tailored study schedules based on your strengths, weaknesses, and exam date.",
    icon: <FaBookOpen />,
    color: "bg-indigo-100 text-indigo-600",
    gradient: "from-indigo-50 to-indigo-100"
  },
  {
    title: "One-on-One Mentorship",
    description: "Get personalized guidance from experienced mentors to stay motivated and on track.",
    icon: <FaUsers />,
    color: "bg-pink-100 text-pink-600",
    gradient: "from-pink-50 to-pink-100"
  },
  {
    title: "Performance Analytics",
    description: "Detailed performance reports with comparative analysis and improvement areas.",
    icon: <FaChartLine />,
    color: "bg-teal-100 text-teal-600",
    gradient: "from-teal-50 to-teal-100"
  },
];

const stats = [
  { number: "95%+", label: "Success Rate", icon: <FaTrophy /> },
  { number: "10K+", label: "Students Trained", icon: <FaUserGraduate /> },
  { number: "50+", label: "Expert Mentors", icon: <FaChalkboardTeacher /> },
  { number: "1000+", label: "Study Hours", icon: <FaClock /> },
];

export default function ExamsPage() {
  const [activeFeature, setActiveFeature] = useState(0);
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-cyan-400 rounded-full opacity-30 animate-bounce"></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-green-400 rounded-full opacity-25 animate-ping"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <motion.h1
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-teal-400">
              Achieve Excellence,
            </span>
            <br />
            <span className="text-white">Conquer Exams!</span>
          </motion.h1>

          <motion.p
            className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Your comprehensive preparation hub for JEE, NEET, and Board Exams with
            personalized guidance and proven strategies
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center">
              Start Free Trial <FaArrowRight className="ml-2" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300">
              View Study Plans
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-3xl text-blue-600 mb-2 flex justify-center">
                  {stat.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{stat.number}</h3>
                <p className="text-gray-600 font-semibold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Exams Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* <div className="inline-flex items-center bg-cyan-100 text-red-800 px-4 py-2 rounded-full mb-4">
              <FaRegCalendarCheck className="mr-2" />
              <span className="font-semibold">Upcoming Exams</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mark Your <span className="text-cyan-600">Calendar</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Stay updated with important exam dates and plan your preparation accordingly
            </p> */}
          </motion.div>
          <ExamCalendar />
       
          {/* <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exams.map((exam, index) => (
              <motion.div
                key={index}
                className={`bg-gradient-to-br ${exam.color} rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="p-6 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl opacity-80 group-hover:scale-110 transition-transform">
                      {exam.icon}
                    </span>
                    <span className="bg-black bg-opacity-20 px-3 py-1 rounded-full text-sm font-semibold">
                      {exam.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-2">{exam.name}</h3>
                  <p className="text-white text-opacity-90 text-sm mb-4">{exam.description}</p>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <FaClock className="mr-2 opacity-80" />
                      <span>{exam.date}</span>
                    </div>
                    <div className="bg-black bg-opacity-20 px-2 py-1 rounded">
                      {exam.daysLeft}
                    </div>
                  </div>
                </div>

                <div className="bg-white bg-opacity-10 p-4">
                  <button className="w-full bg-white text-gray-800 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center group/btn">
                    View Details
                    <FaArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div> */}
        </div>
      </section>


      {/* Features Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-100">
           <TimeTableUpdate/>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-4">
              <FaStar className="mr-2" />
              <span className="font-semibold">Our Features</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How We Help You <span className="text-blue-600">Succeed</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive support system designed to maximize your exam performance
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className={`bg-gradient-to-br ${feature.gradient} rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 p-6 border-l-4 border-blue-500 group cursor-pointer`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                onHoverStart={() => setActiveFeature(index)}
              >
                <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <span className="text-xl">{feature.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>

                <div className="mt-4 flex items-center text-blue-600 font-semibold text-sm group-hover:translate-x-2 transition-transform">
                  Learn More <FaArrowRight className="ml-2" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-teal-500 to-cyan-500">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your Success Journey?
            </h2>
            <p className="text-teal-100 text-xl mb-8 max-w-2xl mx-auto">
              Join thousands of successful students who transformed their exam preparation with Vidyarjan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* Enroll Now Button */}
              <button
                onClick={() => navigate("/enroll-now")}
                className="bg-white text-teal-600 px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
              >
                <FaUserGraduate className="mr-2" />
                Enroll Now
                <FaArrowRight className="ml-2" />
              </button>

              {/* Book Free Demo Button */}
              <button
                onClick={() => navigate("/enroll-now")}
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-teal-600 transition-all duration-300"
              >
                Book Free Demo
              </button>
            </div>
            <p className="text-teal-200 mt-6 text-sm">
              🎁 Free trial includes access to all study materials and 2 live classes
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}