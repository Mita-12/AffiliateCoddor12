import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Navigate, useNavigate } from "react-router-dom";

const SellPage = () => {
    const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", formData);
    alert("Your template has been submitted!");
  navigate('/')
  };

  return (
    <>
      <Navbar />
      <div className="h-[70%] mt-[70px] bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-8">
          <h2 className="text-3xl font-bold text-center text-[#086097] mb-4">
            Submit Your Template
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block font-medium text-gray-700 ">Template Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. Ecommerce Dashboard"
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-1">Description</label>
              <textarea
                name="description"
                required
                rows="4"
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe your template features..."
              ></textarea>
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-1">Price (USD)</label>
              <input
                type="number"
                name="price"
                required
                value={formData.price}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. 29.99"
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-1">Image URL</label>
              <input
                type="url"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Paste image link here"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#086097] text-white py-2 rounded-xl hover:bg-blue-800 transition shadow font-semibold"
            >
              Submit Template
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SellPage;
