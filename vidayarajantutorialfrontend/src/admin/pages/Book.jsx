import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaUserTie, FaGraduationCap, FaBriefcase, FaUpload, FaSave, FaTrash, FaEdit, FaAward } from "react-icons/fa";
import axios from "axios";

const API_URL = import.meta.env.VITE_BASE_URL;

export default function ProfileUpdate() {
  const [profile, setProfile] = useState({
    name: "",
    post: "",
    education: "",
    experience: "",
    achievements: "",
    specialization: "",
    photo: null
  });
  const [preview, setPreview] = useState(null);
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/profiles`);
      setProfiles(response.data);
    } catch (error) {
      console.error("Error fetching profiles:", error);
    }
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }
      setProfile({ ...profile, photo: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSaveProfile = async () => {
    if (!profile.name || !profile.post || !profile.education || !profile.experience) {
      alert("Please fill all required fields.");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("name", profile.name);
    formData.append("post", profile.post);
    formData.append("education", profile.education);
    formData.append("experience", profile.experience);
    formData.append("achievements", profile.achievements);
    formData.append("specialization", profile.specialization);
    if (profile.photo) {
      formData.append("photo", profile.photo);
    }

    try {
      if (editingId) {
        // Update existing profile
        await axios.put(`${API_URL}/api/profiles/${editingId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        // Create new profile
        await axios.post(`${API_URL}/api/profiles`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      resetForm();
      fetchProfiles();
    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Failed to save profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (profileData) => {
    setProfile({
      name: profileData.name,
      post: profileData.post,
      education: profileData.education,
      experience: profileData.experience,
      achievements: profileData.achievements || "",
      specialization: profileData.specialization || "",
      photo: null
    });
    setEditingId(profileData.id);
    setPreview(profileData.photo ? `${API_URL}${profileData.photo}` : null);
    setIsAdding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProfile = async (id) => {
    if (!window.confirm("Are you sure you want to delete this profile?")) return;

    try {
      await axios.delete(`${API_URL}/api/profiles/${id}`);
      fetchProfiles();
    } catch (error) {
      console.error("Error deleting profile:", error);
      alert("Failed to delete profile.");
    }
  };

  const resetForm = () => {
    setProfile({
      name: "",
      post: "",
      education: "",
      experience: "",
      achievements: "",
      specialization: "",
      photo: null
    });
    setPreview(null);
    setEditingId(null);
    setIsAdding(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white py-12 px-4">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 px-6 py-3 rounded-full mb-6"
          >
            <FaUserTie className="text-blue-400 text-xl" />
            <span className="text-lg font-semibold text-blue-300">Faculty Management</span>
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Manage <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Faculty Profiles</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Add and manage faculty profiles to showcase your expert teaching team and their qualifications.
          </p>
        </motion.div>

        {/* Add/Edit Profile Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          {!isAdding ? (
            <div className="text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsAdding(true)}
                className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 flex items-center gap-3 mx-auto"
              >
                <FaUserTie className="text-xl" />
                Add New Profile
              </motion.button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl max-w-4xl mx-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-blue-300">
                  {editingId ? 'Edit Profile' : 'Add New Profile'}
                </h2>
                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
                >
                  ✕
                </button>
              </div>

              {/* Photo Upload */}
              <div className="flex flex-col items-center mb-6">
                <div className="relative">
                  {preview ? (
                    <motion.img
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      src={preview}
                      alt="Preview"
                      className="w-32 h-32 rounded-2xl object-cover border-4 border-blue-400 shadow-lg"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-2xl border-4 border-dashed border-blue-400/50 flex items-center justify-center bg-white/5">
                      <FaUserTie className="text-4xl text-blue-400/50" />
                    </div>
                  )}
                </div>
                <label className="cursor-pointer mt-4 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 transition-all px-6 py-3 rounded-xl text-white font-semibold shadow-lg">
                  <FaUpload />
                  <span>{preview ? "Change Photo" : "Upload Profile Photo"}</span>
                  <input 
                    ref={fileInputRef}
                    type="file" 
                    onChange={handlePhotoChange} 
                    className="hidden" 
                    accept="image/*"
                  />
                </label>
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <FaUserTie className="inline mr-2" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all duration-300 placeholder-gray-400"
                    placeholder="Enter full name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <FaBriefcase className="inline mr-2" />
                    Designation *
                  </label>
                  <input
                    type="text"
                    name="post"
                    value={profile.post}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all duration-300 placeholder-gray-400"
                    placeholder="e.g., Physics Faculty, HOD"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <FaGraduationCap className="inline mr-2" />
                    Education *
                  </label>
                  <input
                    type="text"
                    name="education"
                    value={profile.education}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all duration-300 placeholder-gray-400"
                    placeholder="e.g., M.Sc. Physics, IIT Delhi"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <FaBriefcase className="inline mr-2" />
                    Experience *
                  </label>
                  <input
                    type="text"
                    name="experience"
                    value={profile.experience}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all duration-300 placeholder-gray-400"
                    placeholder="e.g., 10+ Years"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <FaAward className="inline mr-2" />
                    Specialization
                  </label>
                  <input
                    type="text"
                    name="specialization"
                    value={profile.specialization}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all duration-300 placeholder-gray-400"
                    placeholder="e.g., Quantum Mechanics, Organic Chemistry"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <FaAward className="inline mr-2" />
                    Achievements
                  </label>
                  <textarea
                    name="achievements"
                    value={profile.achievements}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:bg-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all duration-300 placeholder-gray-400 resize-none"
                    placeholder="Notable achievements, publications, awards..."
                    rows="3"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 py-4 px-6 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveProfile}
                  disabled={loading}
                  className={`flex-1 py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                    loading
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 shadow-lg hover:shadow-blue-500/25"
                  }`}
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      {editingId ? 'Updating...' : 'Saving...'}
                    </>
                  ) : (
                    <>
                      <FaSave />
                      {editingId ? 'Update Profile' : 'Save Profile'}
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Profiles List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {profiles.map((profileItem) => (
              <motion.div
                key={profileItem.id}
                variants={itemVariants}
                layout
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 overflow-hidden"
              >
                {/* Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex gap-2 z-10">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleEdit(profileItem)}
                    className="w-8 h-8 bg-blue-500/90 hover:bg-blue-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <FaEdit className="text-xs" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDeleteProfile(profileItem.id)}
                    className="w-8 h-8 bg-cyan-500/90 hover:bg-cyan-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <FaTrash className="text-xs" />
                  </motion.button>
                </div>

                {/* Profile Image */}
                <div className="relative z-10 flex justify-center -mt-16 mb-4">
                  <div className="w-24 h-24 rounded-2xl border-4 border-blue-400 shadow-lg overflow-hidden bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
                    <img
                      src={profileItem.photo ? `${API_URL}${profileItem.photo}` : '/api/placeholder/100/100'}
                      alt={profileItem.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="hidden w-full h-full items-center justify-center text-white">
                      <FaUserTie className="text-2xl" />
                    </div>
                  </div>
                </div>

                {/* Profile Info */}
                <div className="relative z-10 text-center">
                  <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                    {profileItem.name}
                  </h3>
                  
                  <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-400/30 rounded-xl p-3 mb-3">
                    <p className="text-blue-300 font-semibold text-sm">{profileItem.post}</p>
                  </div>

                  <div className="space-y-2 text-sm text-gray-300 mb-4">
                    <div className="flex items-center justify-center gap-2">
                      <FaGraduationCap className="text-blue-400" />
                      <span>{profileItem.education}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <FaBriefcase className="text-green-400" />
                      <span>{profileItem.experience} Experience</span>
                    </div>
                    {profileItem.specialization && (
                      <div className="flex items-center justify-center gap-2">
                        <FaAward className="text-yellow-400" />
                        <span className="text-xs">{profileItem.specialization}</span>
                      </div>
                    )}
                  </div>

                  {profileItem.achievements && (
                    <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">
                      {profileItem.achievements}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {profiles.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-3xl flex items-center justify-center border border-blue-400/20">
              <FaUserTie className="text-6xl text-blue-400/50" />
            </div>
            <h3 className="text-3xl font-bold text-gray-300 mb-4">No Profiles Added Yet</h3>
            <p className="text-gray-400 text-lg max-w-md mx-auto">
              Start by adding your first faculty profile to showcase your teaching team.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}