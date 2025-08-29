import React, { useState } from "react";
import {
  FaSearch,
  FaFilter,
  FaEllipsisV,
  FaRegTrashAlt,
  FaEdit,
  FaArrowLeft,
  FaArrowRight,
  FaPlus,
  FaCheck,
  FaPause,
  FaPlay,
  FaTimes,
  FaChevronDown,
  FaRegCheckCircle,
  FaRegTimesCircle,
} from "react-icons/fa";
import { Switch } from "@headlessui/react";

// Mock data for courses and lecture notes
const mockCourses = [
  { id: 1, title: "product", url: "/courses/intro-to-cs" },
  { id: 2, title: "Templates ", url: "/courses/advanced-js" },
  { id: 3, title: "Script", url: "/courses/ml-fundamentals" },
   { id: 3, title: "UI/Ux", url: "/courses/ml-fundamentals" },
];

const mockLectureNotes = [
  { id: 1, title: "Physics 101 - Chapter 1 Notes", url: "/notes/physics-101-ch1" },
  { id: 2, title: "Calculus II - Integration Techniques", url: "/notes/calculus-ii-integration" },
  { id: 3, title: "History of Art - Renaissance Period", url: "/notes/art-history-renaissance" },
];

const Ad = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedAds, setSelectedAds] = useState([]);
  const [ads, setAds] = useState([
    {
      id: 1,
      campaignName: "Summer Sale 2023",
      status: "active",
      action: "live",
      weeklyBudget: 5000,
      dailyBudget: 714,
      clicks: 342,
      reach: 12500,
      dailyCharge: 250,
      reject: false,
      createdAt: "2023-06-15",
    },
    {
      id: 2,
      campaignName: "New Course Launch",
      status: "pending",
      action: "pending review",
      weeklyBudget: 3000,
      dailyBudget: 429,
      clicks: 0,
      reach: 0,
      dailyCharge: 150,
      reject: true,
      createdAt: "2023-07-01",
    },
    {
      id: 3,
      campaignName: "Back to School",
      status: "active",
      action: "live",
      weeklyBudget: 7500,
      dailyBudget: 1071,
      clicks: 890,
      reach: 25400,
      dailyCharge: 375,
      reject: false,
      createdAt: "2023-07-10",
    },
    {
      id: 4,
      campaignName: "Winter Special",
      status: "paused",
      action: "paused",
      weeklyBudget: 4000,
      dailyBudget: 571,
      clicks: 210,
      reach: 8700,
      dailyCharge: 200,
      reject: false,
      createdAt: "2023-06-25",
    },
    {
      id: 5,
      campaignName: "Black Friday",
      status: "pending",
      action: "needs edit",
      weeklyBudget: 10000,
      dailyBudget: 1429,
      clicks: 0,
      reach: 0,
      dailyCharge: 500,
      reject: false,
      createdAt: "2023-07-05",
    },
    {
      id: 6,
      campaignName: "Spring Collection",
      status: "active",
      action: "live",
      weeklyBudget: 6000,
      dailyBudget: 857,
      clicks: 450,
      reach: 18000,
      dailyCharge: 300,
      reject: false,
      createdAt: "2023-07-15",
    },
    {
      id: 7,
      campaignName: "Tech Gadgets",
      status: "paused",
      action: "paused",
      weeklyBudget: 8000,
      dailyBudget: 1143,
      clicks: 320,
      reach: 15000,
      dailyCharge: 400,
      reject: false,
      createdAt: "2023-07-20",
    },
  ]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(null);
  const [showCampaignForm, setShowCampaignForm] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [keywords, setKeywords] = useState([]);
  const [keywordInput, setKeywordInput] = useState("");
  const adsPerPage = 6;

  const [campaignForm, setCampaignForm] = useState({
    campaignName: "",
    objective: "view",
    // weeklyBudget: 200,
    dailyBudget: 100,
    category: "All",
    country: "worldwide",
    city: "",
    biddingStart: 0.25,
    title: "",
    description: "",
    link: "",
    callToAction: "learn_more",
    image: null,
    selectedCourse: null,
    selectedLectureNote: null,
  });

  const handleWeeklyBudgetChange = (e) => {
    const weekly = Number(e.target.value);
    const daily = Math.round(weekly / 7);
    setCampaignForm({
      ...campaignForm,
      weeklyBudget: weekly,
      dailyBudget: daily,
    });
  };

  const handleDailyBudgetChange = (e) => {
    const daily = Number(e.target.value);
    setCampaignForm({
      ...campaignForm,
      dailyBudget: daily,
      // Only update weekly budget if it's a view/click/shop objective
      ...((campaignForm.objective === "view" || 
          campaignForm.objective === "click" || 
          campaignForm.objective === "shop") && {
        weeklyBudget: daily * 7
      })
    });
  };

  const handleKeywordKeyDown = (e) => {
    if (e.key === 'Enter' && keywordInput.trim()) {
      e.preventDefault();
      setKeywords([...keywords, keywordInput.trim()]);
      setKeywordInput('');
    }
  };

  const removeKeyword = (index) => {
    setKeywords(keywords.filter((_, i) => i !== index));
  };

  const filteredAds = ads.filter((ad) => {
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "active" && ad.status === "active") ||
      (activeTab === "review" && ad.status === "pending");

    const matchesSearch = ad.campaignName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const sortedAds = [...filteredAds].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const indexOfLastAd = currentPage * adsPerPage;
  const indexOfFirstAd = indexOfLastAd - adsPerPage;
  const currentAds = sortedAds.slice(indexOfFirstAd, indexOfLastAd);
  const totalPages = Math.ceil(sortedAds.length / adsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleCheckboxChange = (adId) => {
    setSelectedAds((prevSelected) =>
      prevSelected.includes(adId)
        ? prevSelected.filter((id) => id !== adId)
        : [...prevSelected, adId]
    );
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedAds(currentAds.map((ad) => ad.id));
    } else {
      setSelectedAds([]);
    }
  };

  const toggleAdStatus = (adId) => {
    setAds(
      ads.map((ad) => {
        if (ad.id === adId) {
          const newStatus = ad.status === "active" ? "paused" : "active";
          return {
            ...ad,
            status: newStatus,
            action: newStatus === "active" ? "live" : "paused",
          };
        }
        return ad;
      })
    );
  };

  const handleBulkAction = (action) => {
    setAds(
      ads
        .map((ad) => {
          if (selectedAds.includes(ad.id)) {
            switch (action) {
              case "activate":
                return {
                  ...ad,
                  status: "active",
                  action: "live",
                  reject: false,
                };
              case "pause":
                return { ...ad, status: "paused", action: "paused" };
              case "approve":
                return {
                  ...ad,
                  status: "active",
                  action: "live",
                  reject: false,
                };
              case "reject":
                return { ...ad, reject: true };
              case "delete":
                return null;
              default:
                return ad;
            }
          }
          return ad;
        })
        .filter(Boolean)
    );

    setSelectedAds([]);
  };

  const toggleDropdown = (adId) => {
    setShowDropdown(showDropdown === adId ? null : adId);
  };

  const editAd = (adId) => {
    const adToEdit = ads.find((ad) => ad.id === adId);
    setCampaignForm({
      campaignName: adToEdit.campaignName,
      objective: "view",
      weeklyBudget: adToEdit.weeklyBudget,
      dailyBudget: adToEdit.dailyBudget,
      category: "All",
      ageMin: 13,
      ageMax: "65+",
      country: "",
      city: "",
      biddingStart: 0.25,
      title: "",
      description: "",
      link: "",
      callToAction: "learn_more",
      image: null,
      selectedCourse: null,
      selectedLectureNote: null,
    });
    setShowCampaignForm(true);
    setCurrentStep(1);
    setShowDropdown(null);
  };

  const deleteAd = (adId) => {
    if (window.confirm("Are you sure you want to delete this campaign?")) {
      setAds(ads.filter((ad) => ad.id !== adId));
      setSelectedAds(selectedAds.filter((id) => id !== adId));
    }
    setShowDropdown(null);
  };

  const createNewCampaign = () => {
    setShowCampaignForm(true);
    setCurrentStep(1);
    setCampaignForm({
      campaignName: "",
      objective: "view",
      // weeklyBudget: 200,
      dailyBudget:100,
      category: "All",
      ageMin: 13,
      ageMax: "65+",
      country: "",
      city: "",
      biddingStart: 0.25,
      title: "",
      description: "",
      link: "",
      callToAction: "learn_more",
      image: null,
      selectedCourse: null,
      selectedLectureNote: null,
    });
    setKeywords([]);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setCampaignForm({
      ...campaignForm,
      [name]: value,
    });
  };

  const handleCourseSelect = (course) => {
    setCampaignForm({
      ...campaignForm,
      selectedCourse: course,
      title: course.title,
      link: course.url,
      callToAction: "learn_more",
    });
  };

  const handleLectureNoteSelect = (note) => {
    setCampaignForm({
      ...campaignForm,
      selectedLectureNote: note,
      title: note.title,
      link: note.url,
      callToAction: "download",
    });
  };

  const handleSubmitCampaign = (e) => {
    e.preventDefault();
    const newId = Math.max(...ads.map((ad) => ad.id), 0) + 1;
    const newAd = {
      id: newId,
      campaignName: campaignForm.campaignName,
      status: "pending",
      action: "needs setup",
      weeklyBudget: campaignForm.weeklyBudget,
      dailyBudget: campaignForm.dailyBudget,
      clicks: 0,
      reach: 0,
      dailyCharge: 0,
      reject: false,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setAds([newAd, ...ads]);
    setShowCampaignForm(false);
    setCurrentPage(1);
  };

  const nextStep = () => {
    if (
      currentStep === 1 &&
      (!campaignForm.campaignName || 
       (campaignForm.objective !== "install" && 
        campaignForm.objective !== "lead" && 
        !campaignForm.weeklyBudget))
    ) return;
    if (
      currentStep === 3 &&
      (!campaignForm.title || !campaignForm.link)
    ) return;
    setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Render Step 3 content based on objective
  const renderStep3Content = () => {
    if (campaignForm.objective === "install" || campaignForm.objective === "lead") {
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {campaignForm.objective === "install" ? "Select Course *" : "Select Lecture Note *"}
            </label>
            <select
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
              value={
                campaignForm.objective === "install" 
                  ? (campaignForm.selectedCourse?.id || "")
                  : (campaignForm.selectedLectureNote?.id || "")
              }
              onChange={(e) => {
                const id = e.target.value;
                if (campaignForm.objective === "install") {
                  const selected = mockCourses.find(c => c.id === parseInt(id));
                  if (selected) handleCourseSelect(selected);
                } else {
                  const selected = mockLectureNotes.find(n => n.id === parseInt(id));
                  if (selected) handleLectureNoteSelect(selected);
                }
              }}
              required
            >
              <option value="">Select {campaignForm.objective === "install" ? "a course" : "a lecture note"}</option>
              {(campaignForm.objective === "install" ? mockCourses : mockLectureNotes).map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      );
    } else {
      // For view, click, and shop objectives
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title *
            </label>
            <input
              type="text"
              name="title"
              value={campaignForm.title}
              onChange={handleFormChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
              placeholder="Ad title"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={campaignForm.description}
              onChange={handleFormChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
              placeholder="Ad description"
              rows="3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Link *
            </label>
            <input
              type="url"
              name="link"
              value={campaignForm.link}
              onChange={handleFormChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
              placeholder="https://example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Call to Action
            </label>
            <select
              name="callToAction"
              value={campaignForm.callToAction}
              onChange={handleFormChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
            >
              <option value="learn_more">Learn More</option>
              <option value="sign_up">Sign Up</option>
              <option value="download">Download</option>
              <option value="shop_now">Shop Now</option>
              <option value="contact_us">Contact Us</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="flex text-sm text-gray-600">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500"
                  >
                    <span>Upload a file</span>
                    <input
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            setCampaignForm({
                              ...campaignForm,
                              image: event.target.result,
                            });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">
                  PNG, JPG, GIF up to 10MB
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Ad Campaigns</h1>
          <p className="text-gray-600 mt-1 text-sm">
            Create and manage your advertising campaigns
          </p>
        </div>
      </div>

      {/* Filter tabs, search bar, and action buttons */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-4 sticky top-0 z-10 border border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex bg-gray-100 p-1 rounded-lg">
            {["all", "active", "review"].map((tab) => (
              <button
                key={tab}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  activeTab === tab
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-800"
                }`}
                onClick={() => {
                  setActiveTab(tab);
                  setCurrentPage(1);
                }}
              >
                {tab === "all"
                  ? "All Ads"
                  : tab === "active"
                  ? "Active"
                  : "Review"}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1 min-w-[180px]">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400 text-sm" />
              </div>
              <input
                type="text"
                className="block w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm placeholder-gray-400"
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            {/* Create Campaign Button */}
            <button
              onClick={createNewCampaign}
              className="flex items-center gap-1 px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
            >
              <FaPlus size={12} /> Create
            </button>

            {/* Filter Button */}
            <div className="relative">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-1 px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50 text-sm"
              >
                <FaFilter size={12} /> Filters{" "}
                <FaChevronDown
                  size={10}
                  className={`transition-transform ${
                    showFilters ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showFilters && (
                <div className="absolute right-0 mt-1 w-64 bg-white rounded-lg shadow-lg p-4 z-10 border border-gray-200">
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Status
                      </label>
                      <select className="w-full p-2 border border-gray-300 rounded-lg text-sm">
                        <option>All Statuses</option>
                        <option>Active</option>
                        <option>Paused</option>
                        <option>Pending</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Date Range
                      </label>
                      <select className="w-full p-2 border border-gray-300 rounded-lg text-sm">
                        <option>All Time</option>
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                        <option>Custom Range</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Budget Range
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          placeholder="Min"
                          className="w-1/2 p-2 border border-gray-300 rounded-lg text-sm"
                        />
                        <input
                          type="number"
                          placeholder="Max"
                          className="w-1/2 p-2 border border-gray-300 rounded-lg text-sm"
                        />
                      </div>
                    </div>
                    <button className="w-full mt-2 px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-xs">
                      Apply Filters
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {[
          {
            title: "Total Campaigns",
            value: ads.length,
            subtitle: "All time",
            icon: <FaPlus className="text-indigo-500" size={14} />,
          },
          {
            title: "Active Campaigns",
            value: ads.filter((a) => a.status === "active").length,
            subtitle: "Running now",
            icon: <FaPlay className="text-green-500" size={14} />,
          },
          {
            title: "Total Clicks",
            value: ads.reduce((sum, ad) => sum + ad.clicks, 0).toLocaleString(),
            subtitle: "All campaigns",
            icon: <FaSearch className="text-blue-500" size={14} />,
          },
          {
            title: "Total Spend",
            value: `$${ads
              .reduce((sum, ad) => sum + ad.dailyCharge * 7, 0)
              .toLocaleString()}`,
            subtitle: "Estimated weekly",
            icon: <FaRegCheckCircle className="text-purple-500" size={14} />,
          },
        ].map((stat, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between">
              <div>
                <div className="text-xs text-gray-500 font-medium">
                  {stat.title}
                </div>
                <div className="text-lg font-bold text-gray-800 mt-1">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  {stat.subtitle}
                </div>
              </div>
              <div className="bg-gray-100 p-2 rounded-lg h-fit">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Ads table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200 mb-4">
        <div className="overflow-x-auto">
          <table className="w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-10">
                  <input
                    type="checkbox"
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                    onChange={handleSelectAll}
                    checked={
                      selectedAds.length > 0 &&
                      selectedAds.length === currentAds.length
                    }
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[180px]">
                  Campaign
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Weekly Budget
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Daily Budget
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Clicks
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Reach
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Approval
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {currentAds.length > 0 ? (
                currentAds.map((ad) => (
                  <tr key={ad.id} className="hover:bg-gray-50">
                    {/* Checkbox */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <input
                        type="checkbox"
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                        checked={selectedAds.includes(ad.id)}
                        onChange={() => handleCheckboxChange(ad.id)}
                      />
                    </td>

                    {/* Campaign Name */}
                    <td className="px-4 py-3">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-9 w-9 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 font-semibold">
                          {ad.campaignName?.charAt(0) || "N"}
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900 truncate max-w-[160px]">
                            {ad.campaignName || "No name"}
                          </div>
                          <div className="text-xs text-gray-500">
                            ID: {ad.id}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={ad.status === "active"}
                          onChange={() => toggleAdStatus(ad.id)}
                          className={`${
                            ad.status === "active"
                              ? "bg-indigo-600"
                              : "bg-gray-200"
                          } relative inline-flex h-5 w-9 items-center rounded-full`}
                        >
                          <span
                            className={`${
                              ad.status === "active"
                                ? "translate-x-5"
                                : "translate-x-1"
                            } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                          />
                        </Switch>
                        <span
                          className={`text-xs font-medium ${
                            ad.status === "active"
                              ? "text-green-600"
                              : ad.status === "pending"
                              ? "text-yellow-600"
                              : "text-gray-600"
                          }`}
                        >
                          {ad.status}
                        </span>
                      </div>
                    </td>

                    {/* Weekly Budget */}
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                      ${ad.weeklyBudget?.toLocaleString()}
                    </td>

                    {/* Daily Budget */}
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                      ${ad.dailyBudget?.toLocaleString()}
                    </td>

                    {/* Clicks */}
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                      {ad.clicks?.toLocaleString()}
                    </td>

                    {/* Reach */}
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                      {ad.reach?.toLocaleString()}
                    </td>

                    {/* Approval */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      {ad.reject ? (
                        <span className="inline-flex items-center text-red-600 text-xs font-medium">
                          <FaRegTimesCircle className="mr-1" /> Rejected
                        </span>
                      ) : (
                        <span className="inline-flex items-center text-green-600 text-xs font-medium">
                          <FaRegCheckCircle className="mr-1" /> Approved
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                      <div className="relative">
                        <button
                          onClick={() => toggleDropdown(ad.id)}
                          className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-100"
                        >
                          <FaEllipsisV size={14} />
                        </button>
                        {showDropdown === ad.id && (
                          <div className="absolute right-0 z-10 mt-1 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                            <button
                              className="flex items-center px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 w-full text-left"
                              onClick={() => editAd(ad.id)}
                            >
                              <FaEdit className="mr-2" size={12} /> Edit
                            </button>
                            <button
                              className="flex items-center px-3 py-2 text-xs text-red-600 hover:bg-red-50 w-full text-left"
                              onClick={() => deleteAd(ad.id)}
                            >
                              <FaRegTrashAlt className="mr-2" size={12} />{" "}
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="9"
                    className="px-4 py-4 text-center text-sm text-gray-500"
                  >
                    No campaigns found matching your criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {sortedAds.length > adsPerPage && (
          <div className="px-4 py-3 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-gray-600">
              Showing <span className="font-medium">{indexOfFirstAd + 1}</span>{" "}
              to{" "}
              <span className="font-medium">
                {Math.min(indexOfLastAd, sortedAds.length)}
              </span>{" "}
              of <span className="font-medium">{sortedAds.length}</span> results
            </div>
            <div className="flex space-x-1">
              <button
                onClick={() => paginate(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className={`px-3 py-1.5 border rounded-md text-xs ${
                  currentPage === 1
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                <FaArrowLeft className="inline mr-1" /> Prev
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => paginate(pageNum)}
                    className={`px-3 py-1.5 border rounded-md text-xs ${
                      currentPage === pageNum
                        ? "bg-indigo-600 text-white"
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className={`px-3 py-1.5 border rounded-md text-xs ${
                  currentPage === totalPages
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                Next <FaArrowRight className="inline ml-1" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bulk actions */}
      {selectedAds.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 bg-white border border-gray-200 p-3 shadow-lg rounded-lg">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-sm text-gray-700">
              <span className="font-medium">{selectedAds.length}</span> campaign
              {selectedAds.length !== 1 ? "s" : ""} selected
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => handleBulkAction("activate")}
                className="flex items-center gap-1 px-3 py-1.5 bg-green-50 text-green-700 text-xs rounded-md hover:bg-green-100"
              >
                <FaPlay size={12} /> Activate
              </button>
              <button
                onClick={() => handleBulkAction("pause")}
                className="flex items-center gap-1 px-3 py-1.5 bg-yellow-50 text-yellow-700 text-xs rounded-md hover:bg-yellow-100"
              >
                <FaPause size={12} /> Pause
              </button>
              <button
                onClick={() => handleBulkAction("approve")}
                className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 text-xs rounded-md hover:bg-blue-100"
              >
                <FaCheck size={12} /> Approve
              </button>
              <button
                onClick={() => handleBulkAction("reject")}
                className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-700 text-xs rounded-md hover:bg-red-100"
              >
                <FaTimes size={12} /> Reject
              </button>
              <button
                onClick={() => handleBulkAction("delete")}
                className="flex items-center gap-1 px-3 py-1.5 bg-gray-50 text-gray-700 text-xs rounded-md hover:bg-gray-100"
              >
                <FaRegTrashAlt size={12} /> Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Campaign Creation Modal */}
      {showCampaignForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">
                  {campaignForm.id ? "Edit Campaign" : "Create New Campaign"}
                </h2>
                <button
                  onClick={() => setShowCampaignForm(false)}
                  className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
                >
                  <FaTimes size={18} />
                </button>
              </div>

              {/* Progress Steps */}
              <div className="flex justify-between mb-8 relative">
                <div className="absolute top-4 left-0 right-0 h-1 bg-gray-200 -z-10 mx-16">
                  <div
                    className={`h-1 bg-indigo-600 transition-all duration-300 ${
                      currentStep >= 2 ? "w-1/2" : "w-0"
                    } ${currentStep >= 3 ? "w-full" : ""}`}
                  ></div>
                </div>
                {[1, 2, 3].map((step) => (
                  <div key={step} className="flex flex-col items-center z-10">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        currentStep >= step
                          ? "bg-indigo-600 text-white"
                          : "bg-gray-200 text-gray-600"
                      } font-medium text-sm shadow-sm`}
                    >
                      {currentStep > step ? <FaCheck size={14} /> : step}
                    </div>
                    <span
                      className={`text-xs mt-2 font-medium ${
                        currentStep >= step
                          ? "text-indigo-600"
                          : "text-gray-500"
                      }`}
                    >
                      {step === 1
                        ? "Campaign"
                        : step === 2
                        ? "Targeting"
                        : "Content"}
                    </span>
                  </div>
                ))}
              </div>

              {/* Step 1: Campaign Details */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Campaign Name *
                    </label>
                    <input
                      type="text"
                      name="campaignName"
                      value={campaignForm.campaignName}
                      onChange={handleFormChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                      placeholder="e.g. Summer Sale 2023"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Catagory  *
                    </label>
                    <select
                      name="objective"
                      value={campaignForm.objective}
                      onChange={handleFormChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
                    >
                      <option value="view">Select A Catagory</option>
                      <option value="click">Template</option>
                      <option value="install">Code</option>
                      <option value="shop">UI/UX </option>
                      <option value="lead">Mobile App</option>
                    </select>
                  </div>

                  {/* Show weekly budget only for view, click, and shop objectives */}
                  {/* {(campaignForm.objective === "view" || 
                    campaignForm.objective === "click" || 
                    campaignForm.objective === "shop") && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Weekly Budget ($) *
                      </label>
                      <input
                        type="number"
                        name="weeklyBudget"
                        value={campaignForm.weeklyBudget}
                        onChange={handleWeeklyBudgetChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
                        min="1"
                        required
                      />
                    </div>
                  )} */}

                  {/* Show daily budget for all objectives */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Daily Budget ($) *
                    </label>
                    <input
                      type="number"
                      name="dailyBudget"
                      value={campaignForm.dailyBudget}
                      
                      onChange={handleDailyBudgetChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
                      min="1"
                      required
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Targeting */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  {/* <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category
                    </label>
                    <select
                      name="category"
                      value={campaignForm.category}
                      onChange={handleFormChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
                    >
                      <option value="All">All</option>
                      <option value="Lecture">Lecture</option>
                      <option value="Teacher">Teacher</option>
                      <option value="Employer">Employer</option>
                      <option value="Student">Student</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Min Age
                      </label>
                      <input
                        type="number"
                        name="ageMin"
                        value={campaignForm.ageMin}
                        onChange={handleFormChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
                        min="13"
                        max="65"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Max Age
                      </label>
                      <select
                        name="ageMax"
                        value={campaignForm.ageMax}
                        onChange={handleFormChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
                      >
                        <option value="18-24">18-24</option>
                        <option value="25-34">25-34</option>
                        <option value="35-44">35-44</option>
                        <option value="45-54">45-54</option>
                        <option value="55-64">55-64</option>
                        <option value="65+">65+</option>
                      </select>
                    </div>
                  </div> */}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Country
                      </label>
                      <input
                        type="text"
                        name="country"
                        value={campaignForm.country}
                        onChange={handleFormChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
                        placeholder="e.g. United States"
                      />
                    </div>
                    {/* <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={campaignForm.city}
                        onChange={handleFormChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
                        placeholder="e.g. New York"
                      />
                    </div> */}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Keywords
                    </label>
                    <div className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm min-h-[42px]">
                      <div className="flex flex-wrap gap-2 mb-2">
                        {keywords.map((keyword, index) => (
                          <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                            {keyword}
                            <button 
                              type="button" 
                              onClick={() => removeKeyword(index)}
                              className="ml-1.5 inline-flex text-indigo-600 hover:text-indigo-900"
                            >
                              <span className="sr-only">Remove</span>
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            </button>
                          </span>
                        ))}
                      </div>
                      <input
                        type="text"
                        value={keywordInput}
                        onChange={(e) => setKeywordInput(e.target.value)}
                        onKeyDown={handleKeywordKeyDown}
                        className="w-full p-1 border-0 focus:ring-0 text-sm"
                        placeholder="Type keyword and press Enter"
                      />
                    </div>
                  </div>

                  {(campaignForm.objective === "install" || campaignForm.objective === "lead") && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Bidding Amount (₹) *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <span className="text-gray-500 sm:text-sm">₹</span>
                        </div>
                        <input
                          type="number"
                          name="biddingStart"
                          value={campaignForm.biddingStart}
                          onChange={(e) => {
                            const value = parseFloat(e.target.value);
                            if (value >= 0.25 || isNaN(value)) {
                              handleFormChange(e);
                            }
                          }}
                          className="w-full pl-7 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
                          min="0.25"
                          step="0.01"
                          required
                        />
                      </div>
                      <p className="mt-1 text-xs text-gray-500">Minimum bidding amount is ₹0.25</p>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Ad Content */}
              {currentStep === 3 && (
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="lg:w-2/3">
                    {renderStep3Content()}
                  </div>

                  <div className="lg:w-1/3">
                    <div className="sticky top-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-2">
                        Ad Preview
                      </h3>
                      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        {campaignForm.image ? (
                          <img
                            src={campaignForm.image}
                            alt="Ad preview"
                            className="w-full h-48 object-cover rounded-md mb-3"
                          />
                        ) : (
                          <div className="w-full h-48 bg-gray-100 rounded-md mb-3 flex items-center justify-center text-gray-400 text-sm">
                            {campaignForm.objective === "install" || campaignForm.objective === "lead" 
                              ? "Selected content will appear here" 
                              : "Image will appear here"}
                          </div>
                        )}

                        <div className="space-y-2">
                          {campaignForm.title && (
                            <h4 className="text-sm font-semibold text-gray-900">
                              {campaignForm.title}
                            </h4>
                          )}

                          {campaignForm.description && (
                            <p className="text-xs text-gray-600">
                              {campaignForm.description.length > 100
                                ? `${campaignForm.description.substring(
                                    0,
                                    100
                                  )}...`
                                : campaignForm.description}
                            </p>
                          )}

                          {campaignForm.link && (
                            <div className="pt-2">
                              <span className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-medium">
                                {campaignForm.callToAction
                                  .split("_")
                                  .map(
                                    (word) =>
                                      word.charAt(0).toUpperCase() +
                                      word.slice(1)
                                  )
                                  .join(" ")}
                              </span>
                              <p className="text-xs text-gray-500 mt-1 truncate">
                                {campaignForm.link}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                {currentStep > 1 ? (
                  <button
                    onClick={prevStep}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm"
                  >
                    Previous
                  </button>
                ) : (
                  <div></div>
                )}
                <div className="flex gap-2">
                  {currentStep < 3 ? (
                    <button
                      onClick={nextStep}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm"
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmitCampaign}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm"
                    >
                      {campaignForm.id ? "Update Campaign" : "Create Campaign"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Ad;