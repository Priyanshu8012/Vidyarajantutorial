import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaCheck, FaExclamationTriangle } from "react-icons/fa";
import axios from "axios";

const API_URL = import.meta.env.VITE_BASE_URL;

const ContactUs = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    message: "",
    subject: "General Enquiry"
  });

  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const formRef = useRef(null);

  const subjects = [
    "General Enquiry",
    "Course Information",
    "Admission Process",
    "Fee Structure",
    "Technical Support",
    "Feedback",
    "Complaint",
    "Career Opportunity"
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("loading");

    try {
      const response = await axios.post(`${API_URL}/api/messages`, formData);

      if (response.status === 201) {
        setStatus("success");
        setFormData({
          first_name: "",
          last_name: "",
          email: "",
          phone: "",
          message: "",
          subject: "General Enquiry"
        });

        // Reset form
        if (formRef.current) {
          formRef.current.reset();
        }
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  // Animation variants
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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float animation-delay-2000"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-teal-200 px-6 py-3 rounded-full mb-6 shadow-lg"
          >
            <FaEnvelope className="text-teal-500 text-xl" />
            <span className="text-lg font-semibold text-teal-600">Get In Touch</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Contact <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">Us</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're here to help! Reach out to us with your questions, feedback, or inquiries about our programs and services.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-1 space-y-6"
          >
            {/* Grievance Redressal Card */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-teal-500 to-cyan-500 text-white p-6 rounded-2xl shadow-2xl border border-teal-400"
            >
              <h2 className="text-2xl font-bold mb-4">Vidyarjan Tutorial</h2>
              <p className="mb-4 leading-relaxed">
                Please fill the form to share your queries, feedback, or any concerns you may have about Vidyarjan or our programs.
              </p>
              <div className="space-y-2 text-teal-100">
                <p className="flex items-center gap-2">
                  <FaEnvelope className="text-teal-200" />
                  <a href="mailto:vidyarjantutorial@gmail.com" className="font-semibold underline hover:text-white transition-colors">
                    vidyarjantutorial@gmail.com
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <FaPhone className="text-teal-200" />
                  <span className="font-semibold">+91 9834301046</span>
                </p>
              </div>
            </motion.div>

            {/* Address Card */}
            <motion.div
              variants={itemVariants}
              className="bg-white/80 backdrop-blur-lg border border-gray-200 p-6 rounded-2xl shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <FaMapMarkerAlt className="text-blue-500 text-xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Our Location</h3>
              </div>

              <div className="space-y-3 text-gray-600">
                <p className="font-semibold text-gray-800">Vidyarjan Tutorial</p>
                <p className="leading-relaxed">
                  A Wing, 3rd Floor, Tilak Bhavan, Kesariwada,<br />
                  Near ABC Chowk, Narayan Peth, Pune
                </p>
                <div className="space-y-2 pt-2 border-t border-gray-200">
                  <p className="flex items-center gap-2">
                    <FaPhone className="text-green-500" />
                    <span className="font-semibold">Toll Free: +91 9595849800</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <FaEnvelope className="text-teal-500" />
                    <a href="mailto:vidyarjanacademy1@gmail.com" className="font-semibold text-teal-600 hover:text-teal-700 transition-colors">
                      vidyarjanacademy1@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Quick Contact Card */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white p-6 rounded-2xl shadow-2xl border border-blue-400"
            >
              <h3 className="text-xl font-bold mb-4">Quick Connect</h3>
              <div className="space-y-3">
                <button
                  onClick={() => window.location.href = 'tel:+919834301046'}
                  className="w-full bg-white/20 hover:bg-white/30 text-white py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
                >
                  <FaPhone />
                  Call Now
                </button>
                <button
                  onClick={() => window.open('https://wa.me/919834301046', '_blank')}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <FaPaperPlane />
                  WhatsApp
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-2"
          >
            <motion.div
              variants={itemVariants}
              className="bg-white/80 backdrop-blur-lg border border-gray-200 p-8 rounded-2xl shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                  <FaPaperPlane className="text-teal-500 text-xl" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Send us a Message</h2>
                  <p className="text-gray-600">We'll get back to you within 24 hours</p>
                </div>
              </div>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaUser className="inline mr-2 text-gray-400" />
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="first_name"
                      value={formData.first_name}
                      onChange={handleChange}
                      className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all duration-300 placeholder-gray-400"
                      placeholder="Enter your first name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaUser className="inline mr-2 text-gray-400" />
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="last_name"
                      value={formData.last_name}
                      onChange={handleChange}
                      className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all duration-300 placeholder-gray-400"
                      placeholder="Enter your last name"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaEnvelope className="inline mr-2 text-gray-400" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all duration-300 placeholder-gray-400"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaPhone className="inline mr-2 text-gray-400" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all duration-300 placeholder-gray-400"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all duration-300"
                    required
                  >
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all duration-300 placeholder-gray-400 resize-none"
                    placeholder="Tell us about your inquiry..."
                    rows="5"
                    required
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${loading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 shadow-lg hover:shadow-teal-500/25"
                    } text-white`}
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>

              {/* Status Messages */}
              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3"
                  >
                    <FaCheck className="text-green-500 text-xl" />
                    <div>
                      <p className="text-green-800 font-semibold">Message sent successfully!</p>
                      <p className="text-green-600 text-sm">We'll get back to you soon.</p>
                    </div>
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-6 p-4 bg-cyan-50 border border-red-200 rounded-xl flex items-center gap-3"
                  >
                    <FaExclamationTriangle className="text-cyan-500 text-xl" />
                    <div>
                      <p className="text-red-800 font-semibold">Error sending message</p>
                      <p className="text-cyan-600 text-sm">Please try again or contact us directly.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Google Map Section */}
            <motion.div
              variants={itemVariants}
              className="mt-8 bg-white/80 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
                    <FaMapMarkerAlt className="text-cyan-500 text-lg" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Find Us Here</h3>
                    <p className="text-gray-600">Visit our academy in person</p>
                  </div>
                </div>
              </div>

              <div className="h-80 w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.355306627888!2d73.8469816!3d18.5160466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c19155fe8fcb%3A0xd4c5ec0be5b21900!2sVidyarjan%20Tutorial%20(%207%2F8%2F9%2F10th-SSC%20%2F%20CBSE%20%2F%20ICSE%20)!5e0!3m2!1sen!2sin!4v1698765432100!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Vidyarjan Tutorial Location"
                  className="w-full h-full"
                ></iframe>
              </div>

              <div className="p-4 bg-gray-50 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="text-sm text-gray-600">
                    <p className="font-semibold">Vidyarjan Tutorial</p>
                    <p>A Wing, 3rd Floor, Tilak Bhavan, Kesariwada, Pune</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.open('https://www.google.com/maps/place/Vidyarjan+Tutorial/@18.5160466,73.8495565,17z', '_blank')}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2"
                  >
                    <FaMapMarkerAlt />
                    Open in Maps
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default ContactUs;