import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTimes,
  FaPaperPlane,
  FaRobot,
  FaUser,
  FaWhatsapp,
} from "react-icons/fa";
import { HiOutlineChat, HiOutlineSparkles } from "react-icons/hi";

const ChatbotToggle = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Welcome to Vidyarjan Tutorial! 👋 We offer Foundation, CBSE, ICSE & State Board courses. How can I help you today?",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const getBotReply = (msg) => {
    // Foundation queries
    if (msg.includes("foundation")) {
      if (msg.includes("syllabus") || msg.includes("subject")) {
        return "📘 Foundation Syllabus: Covers Science (Physics, Chemistry, Biology), Mathematics, English & Social Studies for Classes 6-10. Strong focus on concept clarity and logical thinking.";
      } else if (msg.includes("fee") || msg.includes("cost")) {
        return null;
      } else if (msg.includes("batch") || msg.includes("timing")) {
        return "🕐 Foundation batches available: Morning (7-9 AM), After-school (4-6 PM), and Weekend (10 AM-1 PM). Contact us for your preferred slot!";
      } else {
        return "🌱 Our Foundation program (Classes 6-10) builds strong basics in all subjects. Includes regular tests, doubt clearing sessions, parent-teacher meetings, and Olympiad preparation. Want to know more?";
      }
    }
    // CBSE queries
    else if (msg.includes("cbse")) {
      if (msg.includes("syllabus") || msg.includes("subject")) {
        return "📗 CBSE Course: Complete NCERT-based curriculum for Classes 6-12 covering Maths, Science, English, SST & Hindi. Board exam focused preparation with NCERT solutions.";
      } else if (msg.includes("fee") || msg.includes("cost")) {
        return null;
      } else if (msg.includes("board") || msg.includes("exam") || msg.includes("10") || msg.includes("12")) {
        return " Our CBSE board exam preparation includes chapter-wise tests, sample papers, previous year papers, revision notes, and intensive doubt sessions to score 90%+.";
      } else {
        return "📚 Vidyarjan Tutorial's CBSE program follows the latest NCERT syllabus with experienced teachers, regular assessments, and personalized attention. Want details about a specific class?";
      }
    }
    // ICSE queries
    else if (msg.includes("icse") || msg.includes("isc")) {
      if (msg.includes("syllabus") || msg.includes("subject")) {
        return "📘 ICSE Course: Comprehensive coverage of English, Maths, Physics, Chemistry, Biology, History, Geography & Computer Applications as per CISCE board guidelines.";
      } else if (msg.includes("fee") || msg.includes("cost")) {
        return null;
      } else if (msg.includes("differ") || msg.includes("vs") || msg.includes("compare")) {
        return " ICSE vs CBSE: ICSE focuses more on English literature, detailed analysis & practical application. We customize our approach based on board requirements for each student.";
      } else {
        return "📖 Our ICSE program covers all subjects with a focus on analytical skills, English proficiency, and application-based learning. Includes lab practicals, projects & regular revisions. Interested?";
      }
    }
    // State Board queries
    else if (msg.includes("state board") || msg.includes("state") || msg.includes("ssc") || msg.includes("hsc")) {
      if (msg.includes("syllabus") || msg.includes("subject")) {
        return " State Board Course: Covers Marathi/Hindi medium & English medium for all subjects — Maths, Science, Social Science, Languages as per the state curriculum.";
      } else if (msg.includes("fee") || msg.includes("cost")) {
        return null;
      } else if (msg.includes("10") || msg.includes("ssc") || msg.includes("board exam")) {
        return "🎯 SSC Board Exam Prep: Chapter-wise revision, mock tests, previous year paper solving, and formula sheets to help students score top marks in board exams!";
      } else if (msg.includes("12") || msg.includes("hsc")) {
        return "🎓 HSC Board Prep: In-depth subject coaching for Science/Commerce/Arts with focus on board exam patterns, practicals, and project guidance.";
      } else {
        return "📚 Our State Board program covers SSC & HSC with experienced teachers, Marathi & English medium options, regular tests, and personalized coaching. Which class are you looking for?";
      }
    }
    // Course / general course queries
    else if (msg.includes("course") || msg.includes("program") || msg.includes("class")) {
      return "📚 We offer 4 main programs:\n\n🌱 **Foundation** (Classes 6-10) — Strong basics\n📗 **CBSE** — NCERT curriculum\n📘 **ICSE** — CISCE board\n📖 **State Board** — SSC/HSC\n\nWhich course are you interested in?";
    }
    // Greetings
    else if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey") || msg.includes("namaste")) {
      return "Hello! 👋 Welcome to Vidyarjan Tutorial! We offer Foundation, CBSE, ICSE & State Board courses. What would you like to know?";
    }
    // Fee / Payment → redirect to WhatsApp (return null triggers WhatsApp redirect)
    else if (msg.includes("fee") || msg.includes("payment") || msg.includes("cost") || msg.includes("price")) {
      return null;
    }
    // Admission
    else if (msg.includes("admission") || msg.includes("apply") || msg.includes("join") || msg.includes("enroll") || msg.includes("register")) {
      return "✅ Admissions are open for all courses! Process:\n\n1️⃣ Free demo class\n2️⃣ Counseling session\n3️⃣ Scholarship test (optional)\n4️⃣ Fee payment\n5️⃣ Classes begin!\n\nWant to book a free demo?";
    }
    // Faculty / Teachers
    else if (msg.includes("faculty") || msg.includes("teacher") || msg.includes("staff") || msg.includes("sir") || msg.includes("mam")) {
      return "👨‍🏫 Our faculty includes highly qualified & experienced educators specializing in CBSE, ICSE & State Board syllabi. Regular teacher training ensures top-quality teaching methods.";
    }
    // Batch / Timing
    else if (msg.includes("batch") || msg.includes("timing") || msg.includes("schedule") || msg.includes("time")) {
      return "🕐 Batch options:\n\n🌅 Morning — 7:00 - 9:00 AM\n🌇 After-school — 4:00 - 6:00 PM\n🌙 Evening — 6:00 - 8:00 PM\n📅 Weekend — 10:00 AM - 1:00 PM\n\nContact us for available slots in your preferred course!";
    }
    // Contact / Location
    else if (msg.includes("contact") || msg.includes("address") || msg.includes("location") || msg.includes("where")) {
      return "📍 Vidyarjan Tutorial has centers across the city. For branch locations and contact numbers, please reach out on WhatsApp or call us directly!";
    }
    // Scholarship / Discount
    else if (msg.includes("scholarship") || msg.includes("discount") || msg.includes("offer")) {
      return "🏆 We offer merit-based scholarships through entrance tests! Also available: early bird discounts, sibling discounts & special rates for economically weaker sections.";
    }
    // Demo class
    else if (msg.includes("demo") || msg.includes("trial") || msg.includes("free class")) {
      return "🎯 Yes! We offer FREE demo classes for all courses. You can attend a live class before enrolling. Contact us on WhatsApp to book your demo session!";
    }
    // Results
    else if (msg.includes("result") || msg.includes("topper") || msg.includes("rank") || msg.includes("score")) {
      return "🏅 Our students consistently achieve outstanding results! 95%+ pass rate across all boards with many students scoring 90%+ in board exams. Visit our website for detailed results!";
    }
    // Study material
    else if (msg.includes("material") || msg.includes("book") || msg.includes("notes")) {
      return "📝 We provide comprehensive study material including printed notes, practice worksheets, sample papers, previous year papers & online resources — all included in the course fee!";
    }
    // Thank you
    else if (msg.includes("thank") || msg.includes("thanks") || msg.includes("dhanyavad")) {
      return "🙏 You're welcome! Feel free to ask anything else about our courses. We're happy to help. Have a great day!";
    }
    // Fallback — redirect to WhatsApp
    else {
      return null;
    }
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMessage]);

    const msg = input.toLowerCase();
    const reply = getBotReply(msg);

    if (!reply) {
      const phoneNumber = "+919834301046";
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
        "Vidyarjan Tutorial Query: " + input
      )}`;
      window.open(url, "_blank");
      setInput("");
      return;
    }

    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: prev.length + 1, text: reply, sender: "bot" },
      ]);
    }, 800);
  };

  const openWhatsApp = () => {
    const phoneNumber = "+919834301046";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      "Hello! I'm interested in Vidyarjan Tutorial courses (Foundation/CBSE/ICSE/State Board). Please share details."
    )}`;
    window.open(url, "_blank");
  };

  const quickReplies = [
    "Foundation",
    "CBSE",
    "ICSE",
    "State Board",
    "Fee Structure",
    "Admission",
  ];

  const handleQuickReply = (qr) => {
    const userMessage = {
      id: messages.length + 1,
      text: qr,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Fee Structure → redirect to WhatsApp
    if (qr.toLowerCase().includes("fee")) {
      const phoneNumber = "+919834301046";
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
        "Hello! I'd like to know the Fee Structure for Vidyarjan Tutorial courses (Foundation/CBSE/ICSE/State Board). Please share details."
      )}`;
      setTimeout(() => window.open(url, "_blank"), 400);
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          { id: prev.length + 1, text: "💰 Redirecting you to WhatsApp for detailed fee information... Our counselor will share the complete fee structure with you!", sender: "bot" },
        ]);
      }, 800);
      return;
    }

    const msg = qr.toLowerCase();
    const reply = getBotReply(msg) || "Please contact us on WhatsApp for more details!";

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: prev.length + 1, text: reply, sender: "bot" },
      ]);
    }, 800);
  };

  return (
    <div className="relative">
      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] sm:w-[400px] h-[520px] rounded-2xl shadow-2xl shadow-black/40 flex flex-col overflow-hidden border border-gray-800/80"
            style={{
              background: "linear-gradient(180deg, #0f172a 0%, #111827 100%)",
            }}
          >
            {/* Header */}
            <div className="relative px-5 py-4 flex items-center justify-between shrink-0 border-b border-gray-800/80">
              {/* Header bg glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-transparent to-cyan-500/5" />

              <div className="relative flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/20">
                  <FaRobot className="text-white text-lg" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm tracking-wide">
                    Vidyarjan Tutorial
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shadow-sm shadow-emerald-400/50" />
                    <span className="text-gray-500 text-[10px] font-medium">
                      Online now
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative flex items-center gap-1.5">
                <motion.button
                  onClick={openWhatsApp}
                  className="w-8 h-8 bg-gray-800/60 hover:bg-emerald-500/10 border border-gray-700/50 hover:border-emerald-500/30 rounded-lg flex items-center justify-center text-gray-500 hover:text-emerald-400 transition-all duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="Chat on WhatsApp"
                >
                  <FaWhatsapp className="text-sm" />
                </motion.button>
                <motion.button
                  onClick={() => setOpen(false)}
                  className="w-8 h-8 bg-gray-800/60 hover:bg-red-500/10 border border-gray-700/50 hover:border-red-500/30 rounded-lg flex items-center justify-center text-gray-500 hover:text-red-400 transition-all duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaTimes className="text-xs" />
                </motion.button>
              </div>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-3"
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "#374151 transparent",
              }}
            >
              {messages.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i === messages.length - 1 ? 0.1 : 0,
                    duration: 0.3,
                  }}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                >
                  <div
                    className={`flex items-end gap-2 max-w-[85%] ${msg.sender === "user" ? "flex-row-reverse" : ""
                      }`}
                  >
                    {/* Avatar */}
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${msg.sender === "user"
                        ? "bg-gradient-to-br from-teal-500 to-cyan-500 shadow-sm shadow-teal-500/20"
                        : "bg-gray-800 border border-gray-700/50"
                        }`}
                    >
                      {msg.sender === "user" ? (
                        <FaUser className="text-white text-[8px]" />
                      ) : (
                        <FaRobot className="text-teal-400 text-[8px]" />
                      )}
                    </div>
                    {/* Bubble */}
                    <div
                      className={`px-3.5 py-2.5 text-[13px] leading-relaxed ${msg.sender === "user"
                        ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-2xl rounded-br-md shadow-md shadow-teal-500/10"
                        : "bg-gray-800/80 text-gray-300 rounded-2xl rounded-bl-md border border-gray-700/50"
                        }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-end gap-2"
                >
                  <div className="w-6 h-6 rounded-lg bg-gray-800 border border-gray-700/50 flex items-center justify-center">
                    <FaRobot className="text-teal-400 text-[8px]" />
                  </div>
                  <div className="bg-gray-800/80 border border-gray-700/50 rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1.5">
                      <span
                        className="w-1.5 h-1.5 bg-teal-400/60 rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-teal-400/60 rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-teal-400/60 rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length <= 2 && (
              <div className="px-4 py-2.5 border-t border-gray-800/80 flex gap-2 overflow-x-auto shrink-0">
                {quickReplies.map((qr) => (
                  <motion.button
                    key={qr}
                    onClick={() => handleQuickReply(qr)}
                    className="text-[11px] font-semibold text-teal-400 bg-teal-500/10 border border-teal-500/20 px-3.5 py-1.5 rounded-full whitespace-nowrap hover:bg-teal-500/20 hover:border-teal-500/30 transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {qr}
                  </motion.button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="px-4 py-3 border-t border-gray-800/80 shrink-0">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Foundation, CBSE, ICSE..."
                  className="flex-1 bg-gray-800/60 border border-gray-700/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500/30 transition-all"
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
                <motion.button
                  onClick={sendMessage}
                  className="w-10 h-10 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-teal-500/20 shrink-0 hover:shadow-teal-500/30 transition-shadow"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaPaperPlane className="text-xs" />
                </motion.button>
              </div>
              <div className="flex items-center justify-center gap-1.5 mt-2">
                <HiOutlineSparkles className="text-[8px] text-gray-600" />
                <span className="text-[9px] text-gray-600 font-medium">
                  Powered by Vidyarjan Tutorial
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="relative group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-500 ${open
            ? "bg-gray-800 border border-gray-700/50 shadow-gray-800/30"
            : "bg-gradient-to-br from-teal-500 to-cyan-500 shadow-teal-500/30 hover:shadow-2xl hover:shadow-teal-500/40"
            }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <FaTimes className="text-white text-lg" />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <HiOutlineChat className="text-white text-2xl" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Notification dot when closed */}
        {!open && (
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-white flex items-center justify-center animate-pulse shadow-sm shadow-emerald-400/50" />
        )}

        {/* Tooltip */}
        {!open && (
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <div className="bg-gray-900 text-white text-[11px] font-semibold px-3 py-2 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl border border-gray-800/80">
              💬 Ask us anything
              <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[6px] border-l-gray-900" />
            </div>
          </div>
        )}
      </motion.button>
    </div>
  );
};

export default ChatbotToggle;