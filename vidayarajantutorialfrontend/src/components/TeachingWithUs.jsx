
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const TeachingWithUs = () => {

    const navigate = useNavigate();
  return (
    <div className="bg-gray-100 min-h-screen p-6 md:p-12">
      <motion.div 
        className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl font-bold text-center text-teal-600 mb-6">Teach With Us at Vidyarjan</h1>

        <p className="text-gray-600 text-center mb-8">
          Join our vibrant community of educators and share your knowledge with learners worldwide.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <motion.div 
            className="bg-teal-50 p-4 rounded-xl shadow-sm"
            whileHover={{ scale: 1.05 }}
          >
            <h2 className="text-xl font-semibold text-teal-600">Why Teach With Us?</h2>
            <ul className="list-disc pl-5 mt-3 text-gray-600">
              <li>Flexible teaching schedule</li>
              <li>Global audience reach</li>
              <li>Dedicated support system</li>
              <li>Earn while you inspire others</li>
              <li>Access to comprehensive teaching resources</li>
              <li>Opportunities to collaborate with expert educators</li>
              <li>Innovative teaching methods and tools</li>
              <li>Regular workshops to enhance teaching skills</li>
            </ul>
          </motion.div>

          <motion.div 
            className="bg-teal-50 p-4 rounded-xl shadow-sm"
            whileHover={{ scale: 1.05 }}
          >
            <h2 className="text-xl font-semibold text-teal-600">What You Can Teach?</h2>
            <ul className="list-disc pl-5 mt-3 text-gray-600">
              <li>JEE & NEET Preparation</li>
              <li>Classes 11 & 12 PCM/PCB</li>
              <li>Olympiad Training</li>
              <li>All Subjects for Class 10</li>
              <li>Soft Skills & Communication</li>
              <li>English Language & Writing Skills</li>
              <li>Personality Development Courses</li>
              <li>Career Guidance and Mentorship</li>
            </ul>
          </motion.div>
        </div>

        <motion.div 
          className="mt-8 bg-teal-600 text-white p-6 rounded-xl text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-3">Experience the Best Teaching Environment!</h2>
          <p className="mb-4">Our advanced digital tools, smart classrooms, and continuous support ensure you have the best teaching journey.</p>
          <motion.button 
            className="bg-white text-teal-600 px-6 py-2 rounded-full font-semibold hover:bg-teal-50 transition"
            whileHover={{ scale: 1.1 }}
            onClick={() => navigate('/jobform')}
          >
            Apply Now
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default TeachingWithUs;
