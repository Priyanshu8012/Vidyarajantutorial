import { useState } from 'react';

const TeacherJobForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    degree: '',
    subject: '',
    experience: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/teacherjobform`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        alert(data.message);
        // Reset the form
        setFormData({
          name: '',
          email: '',
          phone: '',
          degree: '',
          subject: '',
          experience: '',
          message: ''
        });
      } else {
        alert('Submission failed. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Something went wrong. Please try again later.');
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6 md:p-12">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-teal-600 mb-6">Join Vidyarjan as a Teacher</h1>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <input 
            type="text" 
            name="name" 
            placeholder="Full Name" 
            value={formData.name} 
            onChange={handleChange} 
            className="p-3 border rounded-lg w-full" 
            required 
          />

          <input 
            type="email" 
            name="email" 
            placeholder="Email Address" 
            value={formData.email} 
            onChange={handleChange} 
            className="p-3 border rounded-lg w-full" 
            required 
          />

          <input 
            type="tel" 
            name="phone" 
            placeholder="Phone Number" 
            value={formData.phone} 
            onChange={handleChange} 
            className="p-3 border rounded-lg w-full" 
            required 
          />

          <input 
            type="text" 
            name="degree" 
            placeholder="Degree (e.g., B.Sc, M.Sc, Ph.D)" 
            value={formData.degree} 
            onChange={handleChange} 
            className="p-3 border rounded-lg w-full" 
            required 
          />

          <select 
            name="subject" 
            value={formData.subject} 
            onChange={handleChange} 
            className="p-3 border rounded-lg w-full" 
            required
          >
            <option value="">Select Subject Expertise</option>
            <option value="JEE & NEET">JEE & NEET</option>
            <option value="PCM/PCB">Classes 11 & 12 PCM/PCB</option>
            <option value="Olympiad">Olympiad</option>
            <option value="Class 10">Class 10 All Subjects</option>
            <option value="Soft Skills">Soft Skills & Communication</option>
            <option value="Personality Development">Personality Development</option>
          </select>

          <input 
            type="text" 
            name="experience" 
            placeholder="Years of Experience" 
            value={formData.experience} 
            onChange={handleChange} 
            className="p-3 border rounded-lg w-full" 
            required
          />

          <textarea 
            name="message" 
            placeholder="Tell us why you want to teach at Vidyarjan..." 
            value={formData.message} 
            onChange={handleChange} 
            className="p-3 border rounded-lg w-full h-32" 
            required
          />

          <button 
            type="submit" 
            className="bg-teal-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-teal-500 transition"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default TeacherJobForm;
