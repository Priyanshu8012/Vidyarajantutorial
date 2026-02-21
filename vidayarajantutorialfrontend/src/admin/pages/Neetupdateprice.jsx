import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function AdminPriceUpdate() {
    const [originalPrice, setOriginalPrice] = useState("");
    const [discount, setDiscount] = useState("");
    const [duration, setDuration] = useState("2");
    const [finalPrice, setFinalPrice] = useState("");
    const [emiOption, setEmiOption] = useState("");

    // Fetch latest price details from backend
    useEffect(() => {
        const fetchPriceDetails = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/neet-update-price`);
                const data = await response.json();

                if (data.message) return; // No data found
                setOriginalPrice(data.original_price || "");
                setDiscount(data.discount || "");
                setDuration(data.duration || "2");
                setFinalPrice(data.final_price || "");
                setEmiOption(data.emi_option || "");
            } catch (error) {
                console.error("Error fetching price details:", error);
                toast.error("Failed to load price details");
            }
        };

        fetchPriceDetails();
    }, []);

    // Calculate discounted price and EMI
    const calculatePrice = () => {
        const original = parseFloat(originalPrice) || 0;
        const discountValue = parseFloat(discount) || 0;
        const durationValue = parseInt(duration) || 0;

        const discountAmount = (original * discountValue) / 100;
        const calculatedPrice = original - discountAmount;

        setFinalPrice(calculatedPrice.toFixed(2));
        const emi = (calculatedPrice / (durationValue * 12)).toFixed(2);
        setEmiOption(emi);

        return { calculatedPrice, emi };
    };

    // Handle price update submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        const { calculatedPrice, emi } = calculatePrice();

        const requestData = {
            originalPrice: parseFloat(originalPrice),
            discount: parseFloat(discount),
            duration: parseInt(duration),
            finalPrice: calculatedPrice,
            emiOption: emi,
        };

        try {
            const response = await fetch(`${API_BASE_URL}/api/neet-update-price`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestData),
            });

            const result = await response.json();

            if (response.ok) {
                toast.success(result.message);
            } else {
                toast.error(result.error || "Failed to update price");
            }
        } catch (error) {
            toast.error("Error connecting to the server");
            console.error("Error submitting price details:", error);
        }
    };

    return (
<div className="w-screen h-screen flex items-center justify-center bg-black text-white">
<div className="bg-gray-900 shadow-lg rounded-2xl p-8 border border-gray-700 w-full max-w-lg">
                <h2 className="text-3xl font-extrabold text-white mb-6 text-center">
                    NEET Price Update
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {[
                        { label: "Original Price (₹)", value: originalPrice, setter: setOriginalPrice },
                        { label: "Discount (%)", value: discount, setter: setDiscount },
                        { label: "Duration (Years)", value: duration, setter: setDuration },
                    ].map((field, index) => (
                        <div key={index}>
                            <label className="block text-gray-400 text-sm mb-2">{field.label}</label>
                            <input
                                type="number"
                                placeholder={`Enter ${field.label}`}
                                value={field.value}
                                onChange={(e) => field.setter(e.target.value)}
                                className="w-full p-3 border border-gray-600 rounded-md focus:ring-2 focus:ring-teal-500 focus:outline-none bg-gray-800 text-white"
                            />
                        </div>
                    ))}

                    <button
                        type="submit"
                        className="w-full bg-teal-500 text-white font-semibold py-3 rounded-md hover:bg-teal-600 transition duration-300"
                    >
                        Calculate & Save
                    </button>
                </form>

                {finalPrice && (
                    <div className="mt-6 p-4 bg-gray-800 border border-teal-500 rounded-md text-center">
                        <p className="text-gray-400 line-through">₹{originalPrice}</p>
                        <p className="text-teal-400 font-bold">{discount}% OFF</p>
                        <h3 className="text-2xl font-extrabold text-white">₹{finalPrice} for {duration} years</h3>
                        <p className="text-gray-300">
                            ₹{emiOption}/month •{" "}
                            <a href="#" className="text-teal-400 underline">
                                See EMI options
                            </a>
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
