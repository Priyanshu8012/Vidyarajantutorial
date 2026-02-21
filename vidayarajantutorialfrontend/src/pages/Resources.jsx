import { motion } from "framer-motion";
import { Download, PlayCircle, ArrowRight, BookOpen, Video, HelpCircle, Mail } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ExploreOfferings from "../components/ExploreOfferings"
const resources = [
  { 
    title: "JEE Physics Formula Sheet", 
    type: "PDF", 
    link: "/downloads/jee-physics.pdf",
    category: "JEE",
    size: "2.4 MB",
    color: "bg-blue-500"
  },
  { 
    title: "NEET Biology Important Diagrams", 
    type: "PDF", 
    link: "/downloads/neet-biology.pdf",
    category: "NEET",
    size: "3.1 MB",
    color: "bg-green-500"
  },
  { 
    title: "Maths Short Tricks for Exams", 
    type: "PDF", 
    link: "/downloads/maths-tricks.pdf",
    category: "BOTH",
    size: "1.8 MB",
    color: "bg-purple-500"
  },
  { 
    title: "JEE Advanced Mock Test", 
    type: "PDF", 
    link: "/downloads/jee-mock-test.pdf",
    category: "JEE",
    size: "4.2 MB",
    color: "bg-blue-500"
  },
  { 
    title: "NEET Organic Chemistry Cheat Sheet", 
    type: "PDF", 
    link: "/downloads/organic-chemistry.pdf",
    category: "NEET",
    size: "2.7 MB",
    color: "bg-green-500"
  },
];

const videoLectures = [
  { 
    title: "Mastering Calculus - JEE", 
    link: "https://youtu.be/Pv18nm9mo2w?si=qlYubVzLnCIZo1mT",
    duration: "45:12",
    views: "12K",
    thumbnail: "/thumb1.jpg"
  },
  { 
    title: "Organic Chemistry Basics - NEET", 
    link: "https://youtu.be/J4lII06U3P8?si=z43H4XOQ_I9ysUTv",
    duration: "38:45",
    views: "8.5K",
    thumbnail: "/thumb2.jpg"
  },
  { 
    title: "Physics Concepts Simplified", 
    link: "https://youtu.be/2xiXpVlO33s?si=_cDll-edqfJ_X-Bb",
    duration: "52:30",
    views: "15.2K",
    thumbnail: "/thumb3.jpg"
  },
];

const faqs = [
  { question: "How can I download the PDFs?", answer: "Click on the download icon next to each resource." },
  { question: "Are the resources free?", answer: "Yes, all our study materials are completely free for students." },
  { question: "How do I access video lectures?", answer: "Click on the play button to watch them on YouTube." },
  { question: "Do you offer live classes?", answer: "Yes, Vidyarjan offers live classes. Contact us for details." },
];

const Resources = () => {
   const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("ALL");
  const [expandedFaq, setExpandedFaq] = useState(null);

  const filteredResources = activeTab === "ALL" 
    ? resources 
    : resources.filter(resource => resource.category === activeTab);

  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
      
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 h-[400px] flex items-center justify-center overflow-hidden">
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
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-teal-400">
              Vidyarjan
            </span>{" "}
            <span className="text-white">Resources</span>
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl mb-8 text-blue-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Your <span className="font-bold text-yellow-300">ultimate study hub</span> for JEE & NEET preparation
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center mx-auto">
              Explore Resources <ArrowRight size={20} className="ml-2" />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Study Materials Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-4">
            <BookOpen size={20} className="mr-2" />
            <span className="font-semibold">Study Materials</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Download <span className="text-blue-600">Premium</span> Resources
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Carefully curated study materials to boost your JEE & NEET preparation
          </p>
        </motion.div>
<ExploreOfferings/>
        {/* Filter Tabs */}
        {/* <div className="flex justify-center mb-8">
          <div className="bg-white rounded-full p-2 shadow-lg inline-flex">
            {["ALL", "JEE", "NEET"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div> */}

        {/* <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className={`h-2 ${item.color}`}></div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${item.color}`}>
                    {item.category}
                  </span>
                  <span className="text-gray-500 text-sm">{item.size}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <div className="flex justify-between items-center mt-6">
                  <span className="text-gray-500 text-sm">{item.type}</span>
                  <motion.a
                    href={item.link}
                    download
                    className="bg-blue-50 text-blue-600 p-3 rounded-full hover:bg-blue-100 transition-colors group/download"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Download size={20} className="group-hover/download:animate-bounce" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div> */}
      </section>

      {/* Video Lectures Section */}
      <section className="bg-gradient-to-r from-gray-900 to-blue-900 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center bg-cyan-100 text-red-800 px-4 py-2 rounded-full mb-4">
              <Video size={20} className="mr-2" />
              <span className="font-semibold">Video Lectures</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Learn from <span className="text-cyan-400">Expert</span> Educators
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Comprehensive video lectures to master complex concepts
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videoLectures.map((video, index) => (
              <motion.div
                key={index}
                className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="relative overflow-hidden">
                  <div className="w-full h-48 bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                    <div className="text-white text-center">
                      <PlayCircle size={48} className="mx-auto mb-2 opacity-80" />
                      <span className="text-sm">Click to watch</span>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {video.title}
                  </h3>
                  <div className="flex justify-between items-center text-gray-400">
                    <span>👁️ {video.views} views</span>
                    <motion.a
                      href={video.link}
                      target="_blank"
                      className="bg-cyan-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition-colors flex items-center group/watch"
                      whileHover={{ scale: 1.05 }}
                    >
                      Watch <PlayCircle size={16} className="ml-2 group-hover/watch:animate-pulse" />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center bg-purple-100 text-purple-800 px-4 py-2 rounded-full mb-4">
            <HelpCircle size={20} className="mr-2" />
            <span className="font-semibold">FAQs</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked <span className="text-purple-600">Questions</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Get answers to common questions about our resources
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <button
                className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                <motion.div
                  animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ArrowRight size={20} className="text-purple-600" />
                </motion.div>
              </button>
              <motion.div
                initial={false}
                animate={{ 
                  height: expandedFaq === index ? 'auto' : 0,
                  opacity: expandedFaq === index ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 text-gray-600 border-t border-gray-100 pt-4">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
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
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              🚀 Supercharge Your Preparation!
            </h2>
            <p className="text-teal-100 text-xl mb-8 max-w-2xl mx-auto">
              Join thousands of successful students who transformed their JEE & NEET preparation with Vidyarjan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                className="bg-white text-teal-600 px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 flex items-center group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={20} className="mr-2" />
                Subscribe for Free Updates
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </motion.button>
               <button
      onClick={() => navigate("/courses")}
      className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-teal-600 transition-all duration-300"
    >
      View All Courses
    </button>
            </div>
            <p className="text-teal-200 mt-6 text-sm">
              🎁 Free premium resources delivered weekly to your inbox
            </p>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Resources;