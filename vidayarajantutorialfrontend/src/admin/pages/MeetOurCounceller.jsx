import { motion } from "framer-motion";
import { FaUserTie, FaGraduationCap, FaAward, FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { useState, useEffect } from "react";

// const API_BASE_URL = "http://localhost:5000/api";
const API_BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:5000/api';
const Counselors = () => {
  const [counselors, setCounselors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingCounselor, setEditingCounselor] = useState(null);
  const [formData, setFormData] = useState({
    name: "", designation: "", qualification: "", experience: "",
    bio: "", email: "", phone: "", specialties: "", photo: null
  });

  const parseSpecialties = (specialties) => {
    if (!specialties) return [];
    try {
      const parsed = JSON.parse(specialties);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return specialties.split(",").map(s => s.trim()).filter(s => s);
    }
  };

  const fetchCounselors = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/counselors`);
      const data = await res.json();
      setCounselors(
        data.map(c => ({
          ...c,
          id: c.id || c.counselor_id || c._id,
          specialties: parseSpecialties(c.specialties)
        }))
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCounselors(); }, []);

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleFileChange = (e) => setFormData({ ...formData, photo: e.target.files[0] });

  const resetForm = () => {
    setFormData({
      name: "", designation: "", qualification: "", experience: "",
      bio: "", email: "", phone: "", specialties: "", photo: null
    });
    setEditingCounselor(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key === "specialties") fd.append(key, JSON.stringify(value.split(",").map(s => s.trim())));
        else if (value) fd.append(key, value);
      });

      const url = editingCounselor
        ? `${API_BASE_URL}/counselors/${editingCounselor.id}`
        : `${API_BASE_URL}/counselors`;

      const method = editingCounselor ? "PUT" : "POST";
      const res = await fetch(url, { method, body: fd });

      if (!res.ok) throw new Error("Failed to save counselor");
      await fetchCounselors();
      resetForm();
      alert(`Counselor ${editingCounselor ? "updated" : "added"} successfully!`);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (c) => {
    setEditingCounselor(c);
    setFormData({
      name: c.name, designation: c.designation, qualification: c.qualification,
      experience: c.experience?.toString() || "", bio: c.bio || "", email: c.email || "",
      phone: c.phone || "", specialties: (Array.isArray(c.specialties) ? c.specialties.join(", ") : ""), photo: null
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!id) return alert("Invalid counselor ID!");
    if (!window.confirm("Are you sure you want to delete this counselor?")) return;
    try {
      const res = await fetch(`${API_BASE_URL}/counselors/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      await fetchCounselors();
      alert("Counselor deleted successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  const getImageUrl = (photoPath) => {
    if (!photoPath) return "/assets/placeholder.png";
    if (photoPath.startsWith("http")) return photoPath;
    return `${API_BASE_URL.replace("/api", "")}${photoPath}`;
  };

  if (loading)
    return <div className="text-center py-20 text-gray-600">Loading counselors...</div>;

  return (
    <section className="min-h-screen bg-gradient-to-b from-teal-50 to-white py-20 px-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-teal-700 flex items-center justify-center gap-2">
          <FaUserTie /> Meet Our Counselors
        </h1>
        <button
          onClick={() => setShowForm(true)}
          className="mt-4 bg-teal-500 hover:bg-teal-600 text-white px-5 py-2 rounded-lg font-semibold flex items-center gap-2 mx-auto"
        >
          <FaPlus /> Add Counselor
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-2xl overflow-y-auto"
          >
            <h2 className="text-xl font-bold mb-4">
              {editingCounselor ? "Edit Counselor" : "Add New Counselor"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              {["name", "designation", "qualification", "experience", "email", "phone", "specialties", "bio"].map((key) => (
                <div key={key}>
                  <label className="block text-sm font-medium mb-1 capitalize">{key}</label>
                  {key === "bio" ? (
                    <textarea name={key} value={formData[key]} onChange={handleInputChange} className="w-full border p-2 rounded-lg" rows="3" />
                  ) : (
                    <input
                      name={key}
                      type={key === "email" ? "email" : key === "experience" ? "number" : "text"}
                      value={formData[key]}
                      onChange={handleInputChange}
                      className="w-full border p-2 rounded-lg"
                    />
                  )}
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium mb-1">Photo</label>
                <input type="file" accept="image/*" onChange={handleFileChange} />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-2 rounded-lg">
                  {editingCounselor ? "Update" : "Add"}
                </button>
                <button type="button" onClick={resetForm} className="flex-1 border py-2 rounded-lg">
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {counselors.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl shadow-md p-5 text-center hover:shadow-xl transition"
          >
            <img src={getImageUrl(c.photo)} alt={c.name} className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-teal-400" />
            <h3 className="mt-3 text-lg font-semibold">{c.name}</h3>
            <p className="text-teal-600 text-sm">{c.designation}</p>
            <p className="text-gray-600 text-sm">{c.qualification}</p>
            <p className="text-gray-500 text-xs mt-2">{c.experience} Years Experience</p>
            <div className="flex justify-center gap-2 mt-3">
              <button onClick={() => handleEdit(c)} className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200">
                <FaEdit />
              </button>
              <button onClick={() => handleDelete(c.id)} className="p-2 bg-cyan-100 text-cyan-600 rounded-lg hover:bg-red-200">
                <FaTrash />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Counselors;
