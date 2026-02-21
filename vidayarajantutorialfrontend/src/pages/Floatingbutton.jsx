import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaPhone, FaEnvelope, FaTimes, FaPlus } from "react-icons/fa";
import { HiOutlineChat } from "react-icons/hi";
import ChatbotToggle from "./ChatbotToggle";

const FloatingButtons = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const whatsappData = {
    phone: "919834301046",
    message:
      "Hello! I'm interested in Vidyarjan Tutorial courses. Can you provide more information?",
  };

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${whatsappData.phone}?text=${encodeURIComponent(
      whatsappData.message
    )}`;
    window.open(url, "_blank");
  };

  const actions = [
    {
      label: "Call Us",
      icon: <FaPhone className="text-sm" />,
      color: "from-blue-500 to-indigo-500",
      shadow: "shadow-blue-500/30",
      onClick: () => window.open(`tel:${whatsappData.phone}`),
    },
    {
      label: "Email Us",
      icon: <FaEnvelope className="text-sm" />,
      color: "from-rose-500 to-pink-500",
      shadow: "shadow-rose-500/30",
      onClick: () => window.open("mailto:info@vidyarjan.com"),
    },
  ];

  return (
    <>
      {/* Floating Buttons Stack */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {/* Expandable Action Buttons */}
        <AnimatePresence>
          {isExpanded && (
            <>
              {actions.map((action, i) => (
                <motion.button
                  key={action.label}
                  initial={{ opacity: 0, scale: 0.3, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.3, y: 20 }}
                  transition={{
                    delay: i * 0.08,
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                  }}
                  onClick={action.onClick}
                  className={`flex items-center gap-3 pl-4 pr-2 py-2 rounded-full bg-gradient-to-r ${action.color} text-white shadow-lg ${action.shadow} hover:shadow-xl transition-shadow duration-300 group`}
                >
                  <span className="text-xs font-bold whitespace-nowrap">
                    {action.label}
                  </span>
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    {action.icon}
                  </div>
                </motion.button>
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Toggle Expand Button */}
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.45, type: "spring", stiffness: 300 }}
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-11 h-11 bg-gray-900 hover:bg-gray-800 rounded-full flex items-center justify-center shadow-lg shadow-gray-900/30 transition-all duration-300 hover:scale-110"
        >
          <motion.div
            animate={{ rotate: isExpanded ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            <FaPlus className="text-white text-sm" />
          </motion.div>
        </motion.button>

        {/* WhatsApp Button — Above Chatbot */}
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
          onClick={handleWhatsAppClick}
          className="relative group"
        >
          {/* Pulse ring */}
          <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />

          <div className="relative w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 group-hover:shadow-xl group-hover:shadow-green-500/40 transition-all duration-300 group-hover:scale-110">
            <FaWhatsapp className="text-white text-2xl" />
          </div>

          {/* Notification dot */}
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-cyan-500 rounded-full border-2 border-white flex items-center justify-center">
            <span className="text-[8px] font-bold text-white">1</span>
          </span>

          {/* Tooltip */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <div className="bg-gray-900 text-white text-xs font-bold px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
              Chat on WhatsApp
              <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[6px] border-l-gray-900" />
            </div>
          </div>
        </motion.button>

        {/* Chatbot — Bottom of stack */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 300 }}
        >
          <ChatbotToggle />
        </motion.div>
      </div>

      {/* Custom ping animation */}
      <style>{`
        @keyframes ping {
          75%, 100% {
            transform: scale(1.8);
            opacity: 0;
          }
        }
        .animate-ping {
          animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </>
  );
};

export default FloatingButtons;
