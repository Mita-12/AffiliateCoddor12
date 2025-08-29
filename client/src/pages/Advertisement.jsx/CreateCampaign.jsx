import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateCampaign() {
  const [campaignName, setCampaignName] = useState("");
  const [user, setUser] = useState("");
  const [category, setCategory] = useState("");
  const [product, setProduct] = useState("");
  const [keywords, setKeywords] = useState("");
  const [dailyBudget, setDailyBudget] = useState("100");
  const [bidPrice, setBidPrice] = useState("0.25");
  const [activeSection, setActiveSection] = useState("details"); // "details" or "budget"
  const navigate = useNavigate();

  // Example user -> categories -> products mapping
  const userData = {
    "John Doe": {
      Technology: ["Laptop", "Mobile"],
      Fashion: ["Shirt", "Shoes"],
    },
    "Amit Kumar": {
      Food: ["Pizza", "Burger"],
      Fashion: ["Bag", "Watch"],
    },
  };

  const handleReset = () => {
    setCampaignName("");
    setUser("");
    setCategory("");
    setProduct("");
    setKeywords("");
    setDailyBudget("100");
    setBidPrice("0.25");
    setActiveSection("details");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("http://localhost:3000/api/affiliate/campaign", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          userName: user,
          campaignName,
          category,
          product,
          keywords: keywords.split(',').map(k => k.trim()),
          dailyBudget: parseFloat(dailyBudget),
          bidPrice: parseFloat(bidPrice),
          country: "Worldwide",
          status: 1
        }),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Campaign created successfully! ID: " + data.id);
        navigate("/affiliate/campaigns");
      } else {
        alert(data.error || "Failed to create campaign");
      }
    } catch (err) {
      console.error("Error creating campaign:", err);
      alert(`Something went wrong: ${err.message}`);
    }
  };

  const isDetailsComplete = campaignName && user && category && product;

  return (
    <div className="p-6 max-w-5xl mx-auto ml-70 ">
      <button onClick={() => navigate("/affiliate/camapagin")} className="text-purple-600 text-sm mb-4 inline-block">
        ← Back to Campaigns
      </button>

      <h1 className="text-2xl font-bold">Create New Campaign</h1>
      <p className="text-gray-500 mb-6">
        Set up a new advertising campaign with the options below
      </p>

      {/* Progress Indicator */}
      <div className="flex mb-6">
        <div
          className={`flex-1 py-2 text-center border-b-2 ${activeSection === "details" ? "border-purple-600 text-purple-600 font-medium" : "border-gray-300"}`}
          onClick={() => setActiveSection("details")}
        >
          Campaign Details
        </div>
        <div
          className={`flex-1 py-2 text-center border-b-2 ${activeSection === "budget" ? "border-purple-600 text-purple-600 font-medium" : "border-gray-300"}`}
          onClick={() => isDetailsComplete && setActiveSection("budget")}
        >
          Budget & Bidding
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6">
        {/* Campaign Details Section */}
        {activeSection === "details" && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-800">Campaign Information</h2>

            {/* Campaign Name */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Campaign Name
              </label>
              <input
                type="text"
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                placeholder="Enter campaign name"
                className="w-full border rounded-md px-3 py-2"
                required
              />
            </div>

            {/* Target Country - Fixed */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Target Country
              </label>
              <input
                type="text"
                value="Worldwide"
                readOnly
                className="w-full border rounded-md px-3 py-2 bg-gray-100 cursor-not-allowed"
              />
            </div>

            {/* User, Category, Product */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* User */}
              <div>
                <label className="block text-sm font-medium mb-1">Users</label>
                <select
                  value={user}
                  onChange={(e) => {
                    setUser(e.target.value);
                    setCategory("");
                    setProduct("");
                  }}
                  className="w-full border rounded-md px-3 py-2"
                  required
                >
                  <option value="">Select user</option>
                  {Object.keys(userData).map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setProduct("");
                  }}
                  className="w-full border rounded-md px-3 py-2"
                  disabled={!user}
                >
                  <option value="">Select category</option>
                  {user &&
                    Object.keys(userData[user]).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                </select>
              </div>

              {/* Product + Go To */}
              <div>
                <label className="block text-sm font-medium mb-1">Product</label>
                <div className="flex gap-2">
                  <select
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    className="w-full border rounded-md px-3 py-2"
                    disabled={!category}
                  >
                    <option value="">Select product</option>
                    {user &&
                      category &&
                      userData[user][category].map((prod) => (
                        <option key={prod} value={prod}>
                          {prod}
                        </option>
                      ))}
                  </select>
                  {product && (
                    <button
                      type="button"
                      className="px-3 py-2 bg-blue-600 text-white rounded-md"
                      onClick={() => alert(`Going to ${product}`)}
                    >
                      Go To
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 bg-gray-200 rounded-md"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => navigate("/affiliate/campaigns")}
                className="px-4 py-2 bg-gray-300 rounded-md"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setActiveSection("budget")}
                disabled={!isDetailsComplete}
                className="px-4 py-2 bg-purple-600 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next: Budget & Bidding →
              </button>
            </div>
          </div>
        )}

        {/* Budget & Bidding Section */}
        {activeSection === "budget" && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-800">Budget & Bidding</h2>

            {/* Keywords */}
            <div>
              <label className="block text-sm font-medium mb-1">Keywords *</label>
              <textarea
                placeholder="Enter keywords separated by commas"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
                rows="3"
              ></textarea>
              <p className="text-xs text-gray-500 mt-1">Separate keywords with commas</p>
            </div>

            {/* Budget & Bid Price */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Daily Budget ($)
                </label>
                <input
                  type="number"
                  value={dailyBudget}
                  onChange={(e) => setDailyBudget(e.target.value)}
                  className="w-full border rounded-md px-3 py-2"
                  min="100"
                  step="0.01"
                  required
                />
                <p className="text-xs text-gray-500">Minimum $100.00 per day</p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Bid Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={bidPrice}
                  onChange={(e) => setBidPrice(e.target.value)}
                  className="w-full border rounded-md px-3 py-2"
                  min="0.25"
                  required
                />
                <p className="text-xs text-gray-500">Minimum $0.25 per bid</p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => setActiveSection("details")}
                className="px-4 py-2 bg-gray-200 rounded-md"
              >
                ← Back to Details
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 bg-gray-200 rounded-md"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => navigate("/affiliate/campaigns")}
                className="px-4 py-2 bg-gray-300 rounded-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-purple-600 text-white rounded-md"
              >
                Create Campaign
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}