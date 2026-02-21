import { useState } from 'react';

export default function EnrollmentForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    course: '',
    enrollmentDate: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);

  const courses = ["JEE", "NEET", "Class 10 CBSE", "Class 11 CBSE", "Class 12 CBSE"];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/enrollments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        alert(data.message);
        // Reset form
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          course: '',
          enrollmentDate: '',
          notes: ''
        });
      } else {
        alert(data.error || 'Enrollment failed. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-teal-100 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl border-t-4 border-teal-600">
        <h2 className="text-2xl font-bold text-center mb-6 text-teal-600">Student Enrollment Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-teal-600 block mb-1">Full Name</label>
            <input 
              type="text" 
              name="fullName" 
              value={formData.fullName} 
              onChange={handleChange} 
              required 
              className="w-full p-2 border border-teal-600 rounded-xl"
            />
          </div>

          <div>
            <label className="text-teal-600 block mb-1">Email Address</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
              className="w-full p-2 border border-teal-600 rounded-xl"
            />
          </div>

          <div>
            <label className="text-teal-600 block mb-1">Phone Number</label>
            <input 
              type="tel" 
              name="phone" 
              value={formData.phone} 
              onChange={handleChange} 
              required 
              className="w-full p-2 border border-teal-600 rounded-xl"
            />
          </div>

          <div>
            <label className="text-teal-600 block mb-1">Course</label>
            <select 
              name="course" 
              value={formData.course} 
              onChange={handleChange} 
              required 
              className="w-full p-2 border border-teal-600 rounded-xl"
            >
              <option value="" disabled>Select a course</option>
              {courses.map((course, index) => (
                <option key={index} value={course}>{course}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-teal-600 block mb-1">Enrollment Date</label>
            <input 
              type="date" 
              name="enrollmentDate" 
              value={formData.enrollmentDate} 
              onChange={handleChange} 
              required 
              className="w-full p-2 border border-teal-600 rounded-xl"
            />
          </div>

          <div>
            <label className="text-teal-600 block mb-1">Additional Notes</label>
            <textarea 
              name="notes" 
              value={formData.notes} 
              onChange={handleChange} 
              className="w-full p-2 border border-teal-600 rounded-xl"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className={`w-full py-2 rounded-xl font-semibold ${
              loading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-teal-600 hover:bg-teal-700'
            } text-white transition duration-200`}
          >
            {loading ? 'Submitting...' : 'Enroll Now'}
          </button>
        </form>
      </div>
    </div>
  );
}