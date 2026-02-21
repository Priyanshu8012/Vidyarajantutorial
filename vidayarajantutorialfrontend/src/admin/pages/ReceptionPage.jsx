import { useEffect, useState } from 'react';

const ReceivedMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/teacherjobform`);
      const data = await response.json();
      setMessages(data);
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm('Are you sure you want to delete this application?');
    if (!confirm) return;

    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/teacherjobform/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      if (response.ok) {
        setMessages(messages.filter((msg) => msg.id !== id));
        setSelectedMessage(null);
      } else {
        alert('Failed to delete application.');
      }
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Failed to delete application.');
    }
  };

  const filteredMessages = messages.filter(msg =>
    msg.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    msg.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    msg.subject?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    fetchMessages();
  }, []);

  const StatusBadge = ({ status }) => (
    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
      status === 'new' ? 'bg-blue-500 text-white' :
      status === 'reviewed' ? 'bg-purple-500 text-white' :
      status === 'contacted' ? 'bg-green-500 text-white' :
      'bg-gray-500 text-white'
    }`}>
      {status || 'New'}
    </span>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6 font-sans">
        <div className="max-w-7xl mx-auto flex items-center justify-center h-96">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-400">Loading applications...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-4 md:p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-2xl p-6 md:p-8 mb-6 shadow-2xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-white bg-opacity-20 p-3 rounded-2xl">
                <span className="text-3xl">👨‍🏫</span>
              </div>
              <div>
                <h1 className="text-2xl md:text-4xl font-bold text-white">
                  Teacher Applications
                </h1>
                <p className="text-teal-100 mt-1">
                  {messages.length} application{messages.length !== 1 ? 's' : ''} received
                </p>
              </div>
            </div>
            <button
              onClick={fetchMessages}
              className="bg-white text-teal-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg flex items-center gap-2"
            >
              <span>🔄</span>
              Refresh
            </button>
          </div>
        </div>

        {/* Search and Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          <div className="lg:col-span-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by name, email, or subject..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-2xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
              <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                🔍
              </span>
            </div>
          </div>
          <div className="bg-gray-800 rounded-2xl p-4 text-center border border-gray-700">
            <div className="text-2xl font-bold text-teal-400">{messages.length}</div>
            <div className="text-gray-400 text-sm">Total Applications</div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Applications List */}
          <div className="xl:col-span-2">
            <div className="bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 overflow-hidden">
              <div className="p-4 bg-gray-900 border-b border-gray-700">
                <h2 className="text-lg font-semibold text-white">Applications List</h2>
              </div>
              
              {filteredMessages.length > 0 ? (
                <div className="max-h-[600px] overflow-y-auto">
                  {filteredMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`p-4 border-b border-gray-700 hover:bg-gray-750 transition-all duration-200 cursor-pointer ${
                        selectedMessage?.id === msg.id ? 'bg-gray-750 border-l-4 border-l-teal-500' : ''
                      }`}
                      onClick={() => setSelectedMessage(msg)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                          <div className="bg-teal-500 bg-opacity-20 p-2 rounded-lg">
                            <span className="text-teal-400 text-lg">👤</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-white">{msg.name}</h3>
                            <p className="text-gray-400 text-sm">{msg.email}</p>
                          </div>
                        </div>
                        <StatusBadge status={msg.status} />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                        <div className="flex items-center gap-2 text-gray-300">
                          <span>📚</span>
                          {msg.subject}
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                          <span>🎓</span>
                          {msg.degree}
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                          <span>⏳</span>
                          {msg.experience}
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                          <span>📞</span>
                          {msg.phone}
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center mt-3">
                        <span className="text-gray-500 text-xs">
                          {new Date(msg.createdAt).toLocaleDateString()}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(msg.id);
                          }}
                          className="bg-cyan-500 bg-opacity-20 text-cyan-400 px-3 py-1 rounded-lg text-xs hover:bg-cyan-600 hover:text-white transition-all duration-200"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📭</div>
                  <p className="text-gray-400 text-lg">No applications found</p>
                  {searchTerm && (
                    <p className="text-gray-500 text-sm mt-2">
                      No results for "{searchTerm}"
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Application Details */}
          <div className="xl:col-span-1">
            <div className="bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 sticky top-6">
              <div className="p-4 bg-gray-900 border-b border-gray-700">
                <h2 className="text-lg font-semibold text-white">Application Details</h2>
              </div>
              
              {selectedMessage ? (
                <div className="p-6">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-teal-500 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl">
                      👨‍🏫
                    </div>
                    <h3 className="text-xl font-bold text-white">{selectedMessage.name}</h3>
                    <p className="text-teal-400">{selectedMessage.subject} Teacher</p>
                  </div>

                  <div className="space-y-4">
                    <DetailItem icon="📧" label="Email" value={selectedMessage.email} />
                    <DetailItem icon="📞" label="Phone" value={selectedMessage.phone} />
                    <DetailItem icon="🎓" label="Degree" value={selectedMessage.degree} />
                    <DetailItem icon="⏳" label="Experience" value={selectedMessage.experience} />
                    
                    <div>
                      <label className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                        <span>💬</span>
                        Message
                      </label>
                      <div className="bg-gray-900 rounded-xl p-4 text-gray-300 text-sm border border-gray-700">
                        {selectedMessage.message}
                      </div>
                    </div>

                    <DetailItem 
                      icon="📅" 
                      label="Applied On" 
                      value={new Date(selectedMessage.createdAt).toLocaleString()} 
                    />
                  </div>

                  <div className="flex gap-3 mt-6 pt-6 border-t border-gray-700">
                    <button
                      onClick={() => handleDelete(selectedMessage.id)}
                      className="flex-1 bg-cyan-500 bg-opacity-20 text-cyan-400 py-3 rounded-xl font-semibold hover:bg-cyan-600 hover:text-white transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <span>🗑️</span>
                      Delete
                    </button>
                    <button className="flex-1 bg-teal-500 text-white py-3 rounded-xl font-semibold hover:bg-teal-600 transition-all duration-200 flex items-center justify-center gap-2">
                      <span>📧</span>
                      Contact
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">👆</div>
                  <p className="text-gray-400 text-lg">Select an application</p>
                  <p className="text-gray-500 text-sm mt-2">
                    Click on an application to view details
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper component for detail items
const DetailItem = ({ icon, label, value }) => (
  <div>
    <label className="flex items-center gap-2 text-gray-400 text-sm mb-1">
      <span>{icon}</span>
      {label}
    </label>
    <div className="text-white font-medium bg-gray-900 rounded-xl px-4 py-2 border border-gray-700">
      {value}
    </div>
  </div>
);

export default ReceivedMessages;