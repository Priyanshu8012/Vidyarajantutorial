import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaGraduationCap, FaUsers, FaChartLine, FaAward, FaLightbulb, FaHeart, FaStar, FaQuoteLeft, FaArrowRight } from "react-icons/fa";

const AboutUs = () => {
  const navigate = useNavigate();

  const coreValues = [
    { 
      title: "Quality Education", 
      desc: "Structured learning with expert faculty and proven results.", 
      icon: <FaGraduationCap />,
      color: "from-blue-500 to-cyan-500"
    },
    { 
      title: "Student-Centered Approach", 
      desc: "Personalized mentorship to cater to every student's needs.", 
      icon: <FaUsers />,
      color: "from-green-500 to-emerald-500"
    },
    { 
      title: "Excellence in Results", 
      desc: "A strong track record of top ranks in JEE, NEET, and more.", 
      icon: <FaAward />,
      color: "from-purple-500 to-pink-500"
    },
    { 
      title: "Small Batch Learning", 
      desc: "Personalized learning in small batches for better focus and guidance.", 
      icon: <FaUsers />,
      color: "from-teal-500 to-cyan-500"
    },
    { 
      title: "Expert Faculty", 
      desc: "Learn from highly skilled and experienced educators for top results.", 
      icon: <FaLightbulb />,
      color: "from-yellow-500 to-amber-500"
    },
    { 
      title: "Assured Success", 
      desc: "Proven strategies to ensure academic success and top performance.", 
      icon: <FaChartLine />,
      color: "from-indigo-500 to-blue-500"
    },
  ];

  const whyChooseUs = [
    { 
      title: "Experienced Faculty", 
      desc: "7+ years of experience in subject-specific coaching with proven results.", 
      icon: <FaGraduationCap />,
      stats: "7+ Years"
    },
    { 
      title: "Comprehensive Study Materials", 
      desc: "Well-structured notes, quizzes, and mock tests updated regularly.", 
      icon: <FaAward />,
      stats: "1000+ Resources"
    },
    { 
      title: "Proven Track Record", 
      desc: "Thousands of successful students achieving their dream colleges every year.", 
      icon: <FaChartLine />,
      stats: "95% Success"
    },
    { 
      title: "Flexible Learning", 
      desc: "Access live sessions and recorded lectures anytime for flexible learning.", 
      icon: <FaUsers />,
      stats: "24/7 Access"
    },
    { 
      title: "Personal Counselling", 
      desc: "One-on-one guidance to support academic and career growth.", 
      icon: <FaHeart />,
      stats: "1-on-1 Support"
    },
    { 
      title: "Doubt Resolution", 
      desc: "Dedicated sessions to clarify doubts and strengthen understanding.", 
      icon: <FaLightbulb />,
      stats: "Instant Help"
    },
  ];

  const faculty = [
    { name: "Mr. Satij Sir", subject: "Physics", img: "/assets/Teachers/Satij.jpg", experience: "8+ years", specialization: "JEE Advanced" },
    { name: "Mr. K. Sripad Sir", subject: "Physics", img: "/assets/Teachers/Shripad.jpg", experience: "6+ years", specialization: "NEET" },
    { name: "Mr. Rohit Sir", subject: "Chemistry", img: "/assets/Teachers/Rohit.jpg", experience: "7+ years", specialization: "Organic Chemistry" },
    { name: "Mr. Satish Sir", subject: "Maths", img: "/assets/Teachers/Satish.jpg", experience: "9+ years", specialization: "IIT-JEE" },
    { name: "Dr. Madhurima Mam", subject: "Biology", img: "/assets/Teachers/madhurima.png", experience: "8+ years", specialization: "NEET Biology" },
  ];

  const stats = [
    { number: "1000+", label: "Students Trained", icon: <FaUsers /> },
    { number: "95%", label: "Success Rate", icon: <FaAward /> },
    { number: "50+", label: "Top Rankers", icon: <FaStar /> },
    { number: "7+", label: "Years Experience", icon: <FaChartLine /> },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-cyan-400 rounded-full opacity-30 animate-bounce"></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-green-400 rounded-full opacity-25 animate-ping"></div>
        </div>
        
        <motion.div 
          className="relative z-10 text-center text-white px-6 max-w-4xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Welcome to <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-teal-400">Vidyarjan</span>
          </motion.h1>
          <motion.div
            className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <FaQuoteLeft className="text-yellow-400 text-2xl mb-4 mx-auto" />
            <p className="text-xl md:text-2xl italic font-semibold text-black mb-4">
              "Shaping Bright Minds, Building Strong Futures"
            </p>
            <p className="text-blue-700 text-lg">
              Empowering the next generation of innovators and leaders through quality education
            </p>
          </motion.div>
        </motion.div>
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

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Empowering Students, <span className="text-teal-500">Transforming Futures</span>
          </h2>
          <p className="mt-6 text-xl text-gray-600 leading-relaxed">
            At <span className="text-teal-500 font-semibold">Vidyarjan Tutorial</span>, we believe in providing 
            <span className="font-semibold text-gray-800"> high-quality education</span> that helps students excel in 
            <span className="font-semibold text-gray-800"> JEE, NEET, and other competitive exams</span>. Our expert faculty, 
            structured curriculum, and student-focused approach ensure 
            <span className="font-semibold text-gray-800"> unparalleled academic success</span>.
          </p>
        </motion.div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-4">
              <FaHeart className="mr-2" />
              <span className="font-semibold">Our Values</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core <span className="text-blue-600">Values</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do at Vidyarjan
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((item, index) => (
              <motion.div
                key={index}
                className={`bg-gradient-to-br ${item.color} rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-6 text-white group`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="text-4xl mb-4 opacity-80 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-white text-opacity-90 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center bg-teal-100 text-teal-800 px-4 py-2 rounded-full mb-4">
              <FaStar className="mr-2" />
              <span className="font-semibold">Why Choose Us</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why <span className="text-teal-500">Vidyarjan?</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover what makes us the preferred choice for competitive exam preparation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 p-6 border-l-4 border-teal-500 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-xl">{item.icon}</span>
                  </div>
                  <span className="bg-teal-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {item.stats}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center bg-purple-100 text-purple-800 px-4 py-2 rounded-full mb-4">
              <FaGraduationCap className="mr-2" />
              <span className="font-semibold">Our Team</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our <span className="text-purple-600">Expert Faculty</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Learn from the best minds in the industry with years of teaching experience
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {faculty.map((teacher, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 text-center group border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="relative mx-auto w-32 h-32 mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-20 group-hover:opacity-30 transition-opacity"></div>
                  <img 
                    src={teacher.img} 
                    alt={teacher.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg mx-auto bg-gray-200"
                  />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mt-4">{teacher.name}</h3>
                <p className="text-teal-600 font-semibold">{teacher.subject}</p>
                <p className="text-sm text-gray-500 mt-2">{teacher.experience} Experience</p>
                <p className="text-xs text-gray-400 mt-1">{teacher.specialization}</p>
                <div className="mt-4 flex justify-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} className="text-yellow-400 text-sm" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="bg-gradient-to-r from-teal-500 to-cyan-500 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Ace Your Exams?
            </h2>
            <p className="text-teal-100 text-xl mb-8 max-w-2xl mx-auto">
              Join <span className="font-semibold text-white">Vidyarjan Tutorial</span> today and start your journey towards excellence with India's best faculty!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button 
                onClick={() => navigate('/enroll-now')}
                className="bg-white text-teal-600 px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Enroll Now
                <FaArrowRight className="ml-2" />
              </motion.button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-teal-600 transition-all duration-300">
                Book Free Demo
              </button>
            </div>
            <p className="text-teal-200 mt-6 text-sm">
              🎁 Limited time offer: Get free study materials with enrollment
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;