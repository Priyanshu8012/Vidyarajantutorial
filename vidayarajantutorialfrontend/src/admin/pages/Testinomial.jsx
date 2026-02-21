import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_BASE_URL;

export default function TestimonialUpdate() {
    const [testimonial, setTestimonial] = useState({
        youtubeLink: "",
        candidateName: "",
        ranking: "",
        year: "",
        description: ""
    });

    const [testimonials, setTestimonials] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        fetchTestimonials();
    }, []);

    const fetchTestimonials = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/api/testimonials`);
            setTestimonials(response.data);
        } catch (error) {
            console.error('Error fetching testimonials:', error.message || error);
            alert('Failed to fetch testimonials. Is the backend running on port 5000?');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTestimonial(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await axios.post(`${API_BASE_URL}/api/testimonials`, testimonial);
            alert('Testimonial added successfully!');
            setTestimonial({ youtubeLink: "", candidateName: "", ranking: "", year: "", description: "" });
            fetchTestimonials();
        } catch (error) {
            console.error('Error submitting testimonial:', error.message || error);
            alert('Failed to submit testimonial.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this testimonial?')) return;
        try {
            await axios.delete(`${API_BASE_URL}/api/testimonials/${id}`);
            alert('Testimonial deleted successfully!');
            fetchTestimonials();
        } catch (error) {
            console.error('Error deleting testimonial:', error.message || error);
            alert('Failed to delete testimonial.');
        }
    };

    // FIXED: Better YouTube URL extraction
    const getEmbedUrl = (link) => {
        if (!link) return "";
        
        // Handle different YouTube URL formats
        let videoId = '';
        
        // Standard format: https://www.youtube.com/watch?v=VIDEO_ID
        if (link.includes('youtube.com/watch?v=')) {
            videoId = link.split('v=')[1];
            const ampersandPosition = videoId.indexOf('&');
            if (ampersandPosition !== -1) {
                videoId = videoId.substring(0, ampersandPosition);
            }
        }
        // Short format: https://youtu.be/VIDEO_ID
        else if (link.includes('youtu.be/')) {
            videoId = link.split('youtu.be/')[1];
            const questionMarkPosition = videoId.indexOf('?');
            if (questionMarkPosition !== -1) {
                videoId = videoId.substring(0, questionMarkPosition);
            }
        }
        // Embed format: https://www.youtube.com/embed/VIDEO_ID
        else if (link.includes('youtube.com/embed/')) {
            videoId = link.split('embed/')[1];
        }

        console.log('YouTube Link:', link);
        console.log('Extracted Video ID:', videoId);
        
        return videoId ? `https://www.youtube.com/embed/${videoId}` : "";
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">Testimonial Management</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Add and manage student testimonials with YouTube videos and achievements
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Form Section */}
                    <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8">
                        <div className="flex items-center mb-6">
                            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800">Add New Testimonial</h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        YouTube Link *
                                    </label>
                                    <input
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                        name="youtubeLink"
                                        placeholder="https://www.youtube.com/watch?v=... OR https://youtu.be/..."
                                        value={testimonial.youtubeLink}
                                        onChange={handleChange}
                                        required
                                    />
                                    <p className="text-xs text-gray-500 mt-1">
                                        Supported formats: youtube.com/watch?v=... or youtu.be/...
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Candidate Name *
                                        </label>
                                        <input
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                            name="candidateName"
                                            placeholder="Enter candidate name"
                                            value={testimonial.candidateName}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Ranking/Score *
                                        </label>
                                        <input
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                            name="ranking"
                                            placeholder="AIR 256 / 98.5%"
                                            value={testimonial.ranking}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Year of Classroom *
                                    </label>
                                    <input
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                        name="year"
                                        placeholder="2024"
                                        value={testimonial.year}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Description *
                                    </label>
                                    <textarea
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                                        name="description"
                                        placeholder="Share their success story and experience..."
                                        rows="4"
                                        value={testimonial.description}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-200 ${
                                    isLoading 
                                        ? 'bg-gray-400 cursor-not-allowed' 
                                        : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                                }`}
                            >
                                {isLoading ? (
                                    <div className="flex items-center justify-center">
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Adding Testimonial...
                                    </div>
                                ) : (
                                    'Add Testimonial'
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Testimonials List Section */}
                    <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8">
                        <div className="flex items-center mb-6">
                            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2v-1" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800">
                                Current Testimonials ({testimonials.length})
                            </h2>
                        </div>

                        {testimonials.length > 0 ? (
                            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
                                {testimonials.map((item) => {
                                    const embedUrl = getEmbedUrl(item.youtubeLink);
                                    console.log(`Testimonial ${item.id}:`, {
                                        originalLink: item.youtubeLink,
                                        embedUrl: embedUrl,
                                        hasVideo: !!embedUrl
                                    });
                                    
                                    return (
                                        <div key={item.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all duration-200 bg-gradient-to-r from-white to-gray-50">
                                            {embedUrl ? (
                                                <div className="mb-4">
                                                    <div className="relative w-full h-0 pb-[56.25%] rounded-lg shadow-md overflow-hidden">
                                                        <iframe
                                                            className="absolute top-0 left-0 w-full h-full"
                                                            src={embedUrl}
                                                            title={`YouTube video testimonial from ${item.candidateName}`}
                                                            frameBorder="0"
                                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                            allowFullScreen
                                                        ></iframe>
                                                    </div>
                                                    <p className="text-xs text-gray-500 mt-2 text-center">
                                                        YouTube Video: {item.candidateName}'s Testimonial
                                                    </p>
                                                </div>
                                            ) : (
                                                <div className="mb-4 p-4 bg-gray-100 rounded-lg text-center">
                                                    <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                                    </svg>
                                                    <p className="text-sm text-gray-600">No valid YouTube video URL</p>
                                                    <p className="text-xs text-gray-500 mt-1">URL: {item.youtubeLink}</p>
                                                </div>
                                            )}
                                            
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <h3 className="text-xl font-bold text-gray-800">{item.candidateName}</h3>
                                                    <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                                                        {item.year}
                                                    </span>
                                                </div>
                                                
                                                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                                                    <p className="text-sm font-medium text-yellow-800">
                                                        <span className="font-bold">Achievement:</span> {item.ranking}
                                                    </p>
                                                </div>
                                                
                                                <p className="text-gray-600 leading-relaxed">
                                                    {item.description}
                                                </p>
                                                
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-pink-600 hover:from-cyan-600 hover:to-pink-700 text-white rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center"
                                                >
                                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                    Delete Testimonial
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                                </svg>
                                <p className="text-gray-500 text-lg">No testimonials yet. Add your first testimonial!</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}