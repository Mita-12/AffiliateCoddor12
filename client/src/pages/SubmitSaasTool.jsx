import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SubmitSaaSTool() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    pricing: "",
    website: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData((prev) => ({ ...prev, image: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted SaaS Tool:", formData);
    alert("SaaS tool submitted successfully!");
    setFormData({
      name: "",
      description: "",
      category: "",
      pricing: "",
      website: "",
      image: null,
    });
  };

  return (
    <>
      <Navbar />
      <div className="mt-[90px] px-4 py-12 bg-gradient-to-r from-blue-50 to-pink-50 min-h-screen">
        <div className="max-w-2xl mx-auto bg-white shadow-md rounded-xl p-8">
          <h2 className="text-2xl font-bold text-center text-[#087096] mb-6">
            Submit Your SaaS Tool
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-medium mb-1">Tool Name</label>
              <input
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded px-4 py-2 focus:ring-2 focus:ring-[#087096]"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Short Description</label>
              <textarea
                name="description"
                rows={3}
                value={formData.description}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded px-4 py-2 focus:ring-2 focus:ring-[#087096]"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded px-4 py-2"
              >
                <option value="">Select Category</option>
                <option>Marketing</option>
                <option>Productivity</option>
                <option>Finance</option>
                <option>AI Tools</option>
                <option>Analytics</option>
              </select>
            </div>

            <div>
              <label className="block font-medium mb-1">Pricing</label>
              <input
                name="pricing"
                type="text"
                value={formData.pricing}
                onChange={handleChange}
                placeholder="e.g., Free, $19/month"
                required
                className="w-full border border-gray-300 rounded px-4 py-2"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Website URL</label>
              <input
                name="website"
                type="url"
                value={formData.website}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded px-4 py-2"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Upload Logo/Image</label>
              <input
                name="image"
                type="file"
                accept="image/*"
                onChange={handleChange}
                className="block"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 px-4 bg-[#087096] text-white font-semibold rounded hover:bg-[#065b7c] transition"
            >
              Submit Tool
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
