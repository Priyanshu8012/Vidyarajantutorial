import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaAtom,
  FaHeartbeat,
  FaLightbulb,
  FaBookOpen,
  FaLaptopCode
} from "react-icons/fa";
import { motion } from "framer-motion";

const resources = [
  { label: "Previous Year Papers", icon: <FaAtom size={40} className="text-blue-400" />, path: "/our-offerings/resources/iit-jee" },
  { label: "Important Questions", icon: <FaHeartbeat size={40} className="text-pink-400" />, path: "/our-offerings/resources/neet" },
  { label: "NCRT Solutions", icon: <FaLightbulb size={40} className="text-yellow-400" />, path: "/our-offerings/resources/foundation" },
  { label: "Sample Paper", icon: <FaBookOpen size={40} className="text-green-400" />, path: "/our-offerings/resources/board" },
  { label: "NCERT Books", icon: <FaLaptopCode size={40} className="text-purple-400" />, path: "/our-offerings/resources/mht-cet" },
  { label: "Revision Notes", icon: <FaLaptopCode size={40} className="text-purple-400" />, path: "/our-offerings/resources/revisonnotes" },
 // { label: "General Knowledge", icon: <FaLightbulb size={40} className="text-yellow-400" />, path: "/our-offerings/resources/generalknowledge" },
];

const ResourcesUpdate = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white p-6 pt-28">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-teal-400 mb-2 drop-shadow-lg tracking-wide">
          Vidyarjan Tutorial
        </h1>
        <p className="text-xl text-gray-300 font-medium">Resources Update</p>
        <div className="mt-4 w-32 h-1 mx-auto bg-teal-400 rounded-full"></div>
      </div>

      {/* Resource Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {resources.map(({ label, icon, path }) => (
          <motion.div
            key={label}
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate(path)}
            className="cursor-pointer group bg-[#1B263B] border border-gray-700 hover:border-teal-400 transition-all duration-300 rounded-2xl shadow-xl p-8 flex flex-col items-center justify-center"
          >
            {icon}
            <p className="mt-4 text-2xl font-semibold group-hover:text-teal-400 transition">
              {label}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ResourcesUpdate;
