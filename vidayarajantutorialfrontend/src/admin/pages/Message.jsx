import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Mail, User, Phone, MessageSquare, Calendar, Search, FileText } from "lucide-react";

const MessagesPage = () => {
  const [messages, setMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch messages
  const fetchMessages = () => {
    fetch(`${import.meta.env.VITE_BASE_URL}/api/messages`)
      .then((response) => response.json())
      .then((data) => {
        setMessages(data);
        setFilteredMessages(data);
      })
      .catch((error) => console.error("Error fetching messages:", error));
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Search and filter functionality
  useEffect(() => {
    const filtered = messages.filter(msg =>
      msg.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.message?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMessages(filtered);
  }, [searchTerm, messages]);

  // Safe date formatting function
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    
    try {
      const date = new Date(dateString);
      // Check if date is valid
      if (isNaN(date.getTime())) {
        return "Invalid Date";
      }
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      console.error('Date formatting error:', error);
      return "Date Error";
    }
  };

  // Safe time formatting function
  const formatTime = (dateString) => {
    if (!dateString) return "N/A";
    
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return "Invalid Time";
      }
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch (error) {
      console.error('Time formatting error:', error);
      return "Time Error";
    }
  };

  // Full datetime formatting for modal
  const formatDateTime = (dateString) => {
    if (!dateString) return "N/A";
    
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return "Invalid Date/Time";
      }
      return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch (error) {
      console.error('DateTime formatting error:', error);
      return "Date/Time Error";
    }
  };

  // Delete message
  const handleDelete = async (id, e) => {
    e.stopPropagation();
    const confirmDelete = window.confirm("Are you sure you want to delete this message?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/messages/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setMessages(messages.filter((msg) => msg.id !== id));
        if (selectedMessage?.id === id) {
          setIsModalOpen(false);
          setSelectedMessage(null);
        }
      } else {
        console.error("Failed to delete message");
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const openMessageModal = (message) => {
    setSelectedMessage(message);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-4 md:p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
              📨 Message Inbox
            </h1>
            <p className="text-gray-400 text-lg">
              {filteredMessages.length} message{filteredMessages.length !== 1 ? 's' : ''} received
            </p>
          </div>
          
          {/* Search Bar */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search messages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
            />
          </div>
        </div>
      </motion.div>

      {/* Messages Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-7xl mx-auto bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden"
      >
        {/* Table Container */}
        <div className="overflow-auto max-h-[75vh] custom-scrollbar">
          <table className="w-full">
            <thead className="sticky top-0 bg-gradient-to-r from-cyan-900/80 to-purple-900/80 backdrop-blur-md z-10">
              <tr>
                <th className="py-5 px-6 text-left font-semibold text-cyan-200">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Sender
                  </div>
                </th>
                <th className="py-5 px-6 text-left font-semibold text-cyan-200">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email
                  </div>
                </th>
                <th className="py-5 px-6 text-left font-semibold text-cyan-200">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Preview
                  </div>
                </th>
                <th className="py-5 px-6 text-left font-semibold text-cyan-200">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Subject
                  </div>
                </th>
                <th className="py-5 px-6 text-left font-semibold text-cyan-200">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Date
                  </div>
                </th>
                <th className="py-5 px-6 text-left font-semibold text-cyan-200">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filteredMessages.length > 0 ? (
                  filteredMessages.map((msg, index) => (
                    <motion.tr
                      key={msg.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      onClick={() => openMessageModal(msg)}
                      className="border-b border-slate-700/50 hover:bg-slate-700/30 cursor-pointer transition-all duration-300 group"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full flex items-center justify-center font-semibold text-white">
                            {msg.first_name?.[0]}{msg.last_name?.[0]}
                          </div>
                          <div>
                            <div className="font-semibold text-white group-hover:text-cyan-300 transition-colors">
                              {msg.first_name} {msg.last_name}
                            </div>
                            {msg.phone && (
                              <div className="flex items-center gap-1 text-sm text-gray-400">
                                <Phone className="w-3 h-3" />
                                {msg.phone}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-cyan-300 font-medium">{msg.email}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="max-w-xs truncate text-gray-300">
                          {msg.message}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm text-white font-medium">
                          {msg.subject || "No Subject"}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm text-gray-400">
                          {formatDate(msg.createdAt)}
                        </div>
                        <div className="text-xs text-gray-500">
                          {formatTime(msg.createdAt)}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => handleDelete(msg.id, e)}
                          className="bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 hover:text-red-300 p-2 rounded-lg transition-all duration-300 border border-cyan-500/30 hover:border-cyan-500/50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <motion.tr
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <td colSpan="6" className="py-20 text-center">
                      <div className="flex flex-col items-center justify-center text-gray-400">
                        <Mail className="w-16 h-16 mb-4 opacity-50" />
                        <div className="text-2xl font-light mb-2">No messages found</div>
                        <div className="text-lg">
                          {searchTerm ? "Try adjusting your search terms" : "All messages will appear here"}
                        </div>
                      </div>
                    </td>
                  </motion.tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Message Detail Modal */}
      <AnimatePresence>
        {isModalOpen && selectedMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              className="bg-slate-800 rounded-2xl border border-slate-700/50 max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-cyan-900/50 to-purple-900/50 p-6 border-b border-slate-700/50">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full flex items-center justify-center font-semibold text-white text-lg">
                      {selectedMessage.first_name?.[0]}{selectedMessage.last_name?.[0]}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">
                        {selectedMessage.first_name} {selectedMessage.last_name}
                      </h2>
                      <p className="text-cyan-300">{selectedMessage.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6 overflow-auto max-h-[50vh]">
                {selectedMessage.phone && (
                  <div className="flex items-center gap-3 text-gray-300">
                    <Phone className="w-5 h-5 text-cyan-400" />
                    <span>{selectedMessage.phone}</span>
                  </div>
                )}
                
                <div className="flex items-center gap-3 text-gray-300">
                  <Calendar className="w-5 h-5 text-purple-400" />
                  <span>{formatDateTime(selectedMessage.createdAt)}</span>
                </div>

                {selectedMessage.subject && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <FileText className="w-5 h-5 text-cyan-400" />
                      <h3 className="font-semibold text-white">Subject</h3>
                    </div>
                    <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
                      <p className="text-white font-medium">
                        {selectedMessage.subject}
                      </p>
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <MessageSquare className="w-5 h-5 text-cyan-400" />
                    <h3 className="font-semibold text-white">Message</h3>
                  </div>
                  <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
                    <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                      {selectedMessage.message}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-slate-700/50 flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => handleDelete(selectedMessage.id, e)}
                  className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Message
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(30, 41, 59, 0.5);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #06b6d4, #8b5cf6);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #0891b2, #7c3aed);
        }
      `}</style>
    </div>
  );
};

export default MessagesPage;