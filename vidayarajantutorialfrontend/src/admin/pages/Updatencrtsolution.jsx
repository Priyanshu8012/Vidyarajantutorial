import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FaCloudUploadAlt, FaFilePdf, FaTrashAlt } from "react-icons/fa";

const NCRTsolutions = () => {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [year, setYear] = useState("");
  const [file, setFile] = useState(null);
  const [uploadedData, setUploadedData] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedSolutions, setUploadedSolutions] = useState([]);

  // Fetch the API base URL from environment variables
  const API_BASE = import.meta.env.VITE_BASE_URL;

  // Fetch all uploaded solutions from the server
  const fetchUploadedSolutions = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/ncrt-solutions`);
      setUploadedSolutions(response.data);
    } catch (error) {
      console.error("Error fetching uploaded solutions:", error);
    }
  };

  // Fetch the uploaded solutions initially when the component mounts
  useEffect(() => {
    fetchUploadedSolutions();
  }, []);

  // Upload handler
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !selectedCourse || !year) {
      alert("Please fill all fields and upload a PDF.");
      return;
    }

    const formData = new FormData();
    formData.append("pdf", file);
    formData.append("course", selectedCourse);
    formData.append("year", year);

    try {
      setIsUploading(true);
      const response = await axios.post(
        `${API_BASE}/api/ncrt-solutions/upload`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      const newSolution = response.data;

      // Update uploaded solutions list
      setUploadedSolutions((prev) => [newSolution, ...prev]);
      setUploadedData(newSolution);
      setSelectedCourse("");
      setYear("");
      setFile(null);
      setIsUploading(false);
      alert("PDF Uploaded Successfully ✅");
    } catch (error) {
      console.error("Error uploading file:", error);
      alert(`Error: ${error.response ? error.response.data : error.message}`);
      setIsUploading(false);
    }
  };

  // Delete handler
  const handleDelete = (index) => {
    if (!window.confirm("Delete this file?")) return;

    axios
      .delete(`${API_BASE}/api/ncrt-solutions/${uploadedSolutions[index].id}`)
      .then((response) => {
        setUploadedSolutions((prev) =>
          prev.filter((_, idx) => idx !== index)
        );
        alert("Deleted successfully ✅");
      })
      .catch((error) => {
        console.error("Error deleting file:", error);
        alert("Error deleting file.");
      });
  };

  const formatCourse = (val) => {
    switch (val) {
      case "iit-jee":
        return "IIT JEE";
      case "neet":
        return "NEET";
      case "foundation":
        return "FOUNDATION";
      case "board":
        return "BOARD";
      case "mht-cet":
        return "MHT CET";
      default:
        return val;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white p-10 pt-28">
      <div className="max-w-xl mx-auto bg-[#1B263B] p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-teal-400 mb-6 text-center">
          Upload NCERT Solutions
        </h2>

        <form onSubmit={handleUpload} className="space-y-6">
          <div>
            <label className="block mb-2 text-lg">Select Course</label>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full bg-[#293A5A] p-3 rounded text-white"
            >
              <option value="">-- Select --</option>
              <option value="iit-jee">IIT JEE</option>
              <option value="neet">NEET</option>
              <option value="foundation">FOUNDATION</option>
              <option value="board">BOARD</option>
              <option value="mht-cet">MHT CET</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-lg">Enter Year</label>
            <input
              type="number"
              placeholder="e.g. 2023"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full bg-[#293A5A] p-3 rounded text-white"
              required
            />
          </div>

          <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-500 rounded-lg p-6">
            {file ? (
              <div className="text-center">
                <FaFilePdf size={40} className="text-cyan-500 mx-auto" />
                <p className="mt-2">{file.name}</p>
              </div>
            ) : (
              <>
                <FaCloudUploadAlt size={40} className="text-gray-400" />
                <p className="mt-2 text-gray-400">
                  Drag and drop or click to upload
                </p>
              </>
            )}
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files[0])}
              className="mt-4 text-white"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            disabled={isUploading}
            type="submit"
            className="w-full bg-teal-500 hover:bg-teal-600 text-lg py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            {isUploading ? "Uploading..." : "Upload PDF"}
          </motion.button>
        </form>

        {uploadedData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-10 p-6 bg-[#2e3b55] rounded-lg shadow-md"
          >
            <h3 className="text-xl font-bold text-green-400 mb-4">
              Uploaded PDF Details
            </h3>
            <ul className="space-y-2">
              <li>
                <strong>Course:</strong> {formatCourse(uploadedData.course)}
              </li>
              <li>
                <strong>Year:</strong> {uploadedData.year}
              </li>
              <li>
                <strong>File Name:</strong> {uploadedData.filename}
              </li>
            </ul>
            {uploadedData.url && (
              <a
                href={uploadedData.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition duration-200"
              >
                View PDF
              </a>
            )}
          </motion.div>
        )}
      </div>

      {/* Uploaded Files List */}
      <div className="max-w-4xl mx-auto mt-12">
        <h3 className="text-2xl font-bold mb-4 text-teal-300">
          Uploaded NCRT Solutions History
        </h3>
        <div className="space-y-4">
          {uploadedSolutions.length === 0 ? (
            <p className="text-center text-gray-500">No uploaded solutions yet.</p>
          ) : (
            uploadedSolutions.map((solution, index) => (
              <div
                key={index}
                className="bg-[#1B263B] p-4 rounded-lg flex justify-between items-center"
              >
                <div>
                  <p>
                    <strong>{formatCourse(solution.course)}</strong> - {solution.year}
                  </p>
                  <p>{solution.filename}</p>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={solution.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-500 underline"
                  >
                    View
                  </a>
                  <button
                    onClick={() => handleDelete(index)}
                    className="text-cyan-500 hover:text-cyan-600"
                  >
                    <FaTrashAlt size={20} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NCRTsolutions;
