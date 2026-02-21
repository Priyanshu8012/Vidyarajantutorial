import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  BookOpen,
  Calculator,
  BarChart3,
  Target,
  FileText,
  MessageCircle,
  Phone,
  Mail,
  ArrowRight,
  Star,
  Clock,
  CheckCircle,
  Award,
  Heart
} from 'lucide-react';

const FreeServices = () => {
  const [hoveredService, setHoveredService] = useState(null);

  const freeServices = [
    {
      id: 1,
      number: "01",
      title: "Career Counseling",
      description: "Expert guidance for choosing the right career path in Science stream",
      icon: Users,
      gradient: "from-purple-500 to-pink-500",
      features: ["Personalized counseling", "Career assessment", "Stream selection", "Future scope analysis"],
      color: "purple"
    },
    {
      id: 2,
      number: "02",
      title: "Study Materials",
      description: "Free access to curated study resources and reference materials",
      icon: BookOpen,
      gradient: "from-blue-500 to-cyan-500",
      features: ["PDF notes", "Practice sheets", "Reference books", "Study guides"],
      color: "blue"
    },
    {
      id: 3,
      number: "03",
      title: "Formula Booklets",
      description: "Comprehensive formula collections for quick revision and reference",
      icon: Calculator,
      gradient: "from-green-500 to-emerald-500",
      features: ["All subjects", "Chapter-wise", "Quick revision", "Exam focused"],
      color: "green"
    },
    {
      id: 4,
      number: "04",
      title: "Performance Analysis",
      description: "Detailed analysis of your test performance and improvement areas",
      icon: BarChart3,
      gradient: "from-teal-500 to-cyan-500",
      features: ["Score analysis", "Weakness identification", "Improvement tips", "Progress tracking"],
      color: "orange"
    },
    {
      id: 5,
      number: "05",
      title: "Goal Setting Sessions",
      description: "Help in setting realistic academic goals and creating study plans",
      icon: Target,
      gradient: "from-indigo-500 to-purple-500",
      features: ["Goal planning", "Study schedule", "Milestone setting", "Progress review"],
      color: "indigo"
    },
    {
      id: 6,
      number: "06",
      title: "Doubt Solving",
      description: "Regular doubt clearing sessions for all subjects",
      icon: MessageCircle,
      gradient: "from-teal-500 to-blue-500",
      features: ["Subject experts", "Quick solutions", "Concept clarity", "Regular sessions"],
      color: "teal"
    }
  ];

  const stats = [
    { icon: Users, value: "5000+", label: "Students Guided" },
    { icon: Award, value: "98%", label: "Satisfaction Rate" },
    { icon: Clock, value: "24/7", label: "Support Available" },
    { icon: Star, value: "100%", label: "Free Services" }
  ];

  const features = [
    {
      icon: CheckCircle,
      title: "Expert Faculty",
      description: "Learn from experienced educators and subject matter experts"
    },
    {
      icon: Heart,
      title: "Student-Centric",
      description: "All services designed keeping student needs in mind"
    },
    {
      icon: Target,
      title: "Result-Oriented",
      description: "Focused on achieving academic excellence and success"
    },
    {
      icon: BookOpen,
      title: "Quality Resources",
      description: "High-quality study materials and resources provided"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30 translate-x-1/3 translate-y-1/3"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full border border-gray-200 shadow-sm mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Heart className="w-5 h-5 text-cyan-500 mr-2" />
              <span className="font-semibold text-gray-700">100% Free Services</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Vidyarjan
              </span>
              <br />
              <span className="text-gray-800">Tutorial</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Empowering students with <span className="font-bold text-blue-600">completely free</span> educational services
              for JEE, NEET, and Board exam preparation
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2">
                Explore Free Services
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Contact Us
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Free Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">Free Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive support system designed to help you achieve academic excellence without any cost
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {freeServices.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
                className="relative group cursor-pointer"
              >
                <div className={`bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-transparent hover:border-${service.color}-200 h-full ${hoveredService === service.id ? 'transform -translate-y-2' : ''
                  }`}>

                  {/* Service Header */}
                  <div className={`bg-gradient-to-r ${service.gradient} p-6 relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-12 translate-x-12"></div>
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-4xl font-bold text-white/20">{service.number}</div>
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                          <service.icon className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {service.title}
                      </h3>
                      <p className="text-white/90 text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="p-6">
                    <ul className="space-y-3">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-gray-600">
                          <CheckCircle className={`w-4 h-4 text-${service.color}-500 mr-3 flex-shrink-0`} />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Free Badge */}
                  <div className="absolute top-4 right-4">
                    <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      FREE
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose <span className="text-blue-600">Vidyarjan?</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-blue-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of successful students who transformed their academic journey with Vidyarjan's free services
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-5 h-5" />
                Get Free Consultation
              </motion.button>

              <div className="flex items-center gap-4 text-white">
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  <span className="font-semibold">+91 98343 01046</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  <span className="font-semibold">vidyarjanacademy1@gmail.com</span>
                </div>
              </div>
            </div>

            <motion.p
              className="text-green-400 mt-6 font-semibold flex items-center justify-center gap-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Heart className="w-4 h-4" fill="currentColor" />
              All services are completely free - No hidden charges!
            </motion.p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FreeServices;