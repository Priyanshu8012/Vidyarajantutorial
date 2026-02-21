import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { FaCloudUploadAlt } from 'react-icons/fa';

export default function StudyMaterialUpload() {
    const [file, setFile] = useState(null);
    const [pdfList, setPdfList] = useState([]);
    const [title, setTitle] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const fileInputRef = useRef(null);

    useEffect(() => {
        const fetchPDFs = async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/study-materials`);
                setPdfList(response.data.map(pdf => ({
                    ...pdf,
                    file_path: pdf.file_path.startsWith('/') ? pdf.file_path : `/${pdf.file_path}`
                })));
            } catch (error) {
                console.error('Error fetching PDFs:', error);
            }
        };
        fetchPDFs();
    }, []);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && selectedFile.type === 'application/pdf') {
            setFile(selectedFile);
            setMessage('');
        } else {
            setMessage('Please upload a valid PDF file.');
            setFile(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file || !title.trim()) {
            setMessage('Please provide a title and select a PDF file to upload.');
            return;
        }

        setLoading(true);
        const formData = new FormData();
        formData.append('file', file);
        formData.append('title', title);

        try {
            const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/study-material-upload`, formData, {
                onUploadProgress: (progressEvent) => {
                    if (progressEvent.total) {
                        const percentage = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                        setMessage(`Uploading... ${percentage}%`);
                    }
                },
            });

            setPdfList([...pdfList, { title, file_path: response.data.file_path }]);
            setMessage('PDF uploaded successfully!');
            setFile(null);
            setTitle('');
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to upload PDF. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const openPDF = (url) => {
        if (!url) {
            setMessage('PDF file path is invalid.');
            return;
        }
        const fullPath = `${import.meta.env.VITE_BASE_URL}${url.startsWith('/') ? url : `/${url}`}`;
        window.open(fullPath, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-b from-black via-gray-800 to-black text-white">
            <div className="p-8 max-w-lg w-full bg-gray-900 shadow-xl rounded-2xl">
                <h2 className="text-2xl font-bold mb-6 text-center text-teal-500">Upload Study Material (PDF)</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input 
                        type="text" 
                        placeholder="Enter PDF Title" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)} 
                        className="w-full p-2 rounded bg-gray-800 text-white border border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <div
                        className="border-2 border-dashed border-teal-500 rounded-lg p-6 text-center cursor-pointer"
                        onClick={() => fileInputRef.current.click()}
                    >
                        <FaCloudUploadAlt className="text-4xl text-teal-500 mx-auto mb-2" />
                        <p className="text-sm text-gray-400">Click to upload or drag & drop your PDF file</p>
                        <input 
                            type="file" 
                            ref={fileInputRef} 
                            accept="application/pdf" 
                            onChange={handleFileChange} 
                            className="hidden" 
                        />
                    </div>
                    <button type="submit" disabled={loading} className="w-full bg-teal-500 text-black py-3 px-6 rounded-full font-bold hover:bg-teal-600 transition duration-300">
                        {loading ? 'Uploading...' : 'Upload PDF'}
                    </button>
                </form>
                {message && <p className={`mt-4 text-center text-sm ${message.includes('successfully') ? 'text-green-400' : 'text-cyan-400'}`}>{message}</p>}
            </div>

            <div className="mt-8 w-full max-w-lg bg-gray-900 p-6 rounded-2xl shadow-lg">
                <h3 className="text-lg font-bold text-teal-500 mb-4">Uploaded PDFs</h3>
                {pdfList.length === 0 ? (
                    <p className="text-gray-400">No PDFs uploaded yet.</p>
                ) : (
                    <ul className="space-y-2">
                        {pdfList.map((pdf, index) => (
                            <li key={index} className="bg-gray-800 p-2 rounded-lg text-white flex justify-between items-center">
                                <span>{pdf.title}</span>
                                <button 
                                    onClick={() => openPDF(pdf.file_path)}
                                    className="text-teal-400 underline"
                                >
                                    View PDF
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}
