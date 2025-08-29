import React, { useState, useEffect } from 'react';
import {
  MdDelete,
  MdEdit,
  MdAdd,
  MdClose,
  MdCheck,
  MdArrowBack
} from 'react-icons/md';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';

const Keywords = () => {
  const [selectedCampaign, setSelectedCampaign] = useState('');
  const [keywordInput, setKeywordInput] = useState('');
  const [bidInput, setBidInput] = useState('');
  const [dailyBudgetInput, setDailyBudgetInput] = useState('');
  const [editMode, setEditMode] = useState(null);
  const [tempKeyword, setTempKeyword] = useState({});
  const [keywords, setKeywords] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const campaignIdFromUrl = searchParams.get('campaign');

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedKeywords = localStorage.getItem('keywords');
    const savedCampaigns = localStorage.getItem('campaigns');

    if (savedKeywords) {
      setKeywords(JSON.parse(savedKeywords));
    }

    if (savedCampaigns) {
      setCampaigns(JSON.parse(savedCampaigns));
    }

    if (campaignIdFromUrl) {
      setSelectedCampaign(campaignIdFromUrl);
    }
  }, [campaignIdFromUrl]);

  // Save keywords to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('keywords', JSON.stringify(keywords));
  }, [keywords]);

  const handleAddKeyword = () => {
    if (!keywordInput || !bidInput || !dailyBudgetInput || !selectedCampaign) return;

    const newKeyword = {
      id: Date.now(),
      name: keywordInput.trim(),
      impressions: Math.floor(Math.random() * 10000), // Random impressions for demo
      bid: parseFloat(bidInput),
      dailyBudget: parseFloat(dailyBudgetInput),
      campaignId: parseInt(selectedCampaign)
    };

    setKeywords([...keywords, newKeyword]);
    resetForm();
  };

  const handleDeleteKeyword = (id) => {
    setKeywords(keywords.filter(k => k.id !== id));
  };

  const startEditKeyword = (keyword) => {
    setEditMode(keyword.id);
    setTempKeyword({ ...keyword });
  };

  const saveEditKeyword = () => {
    const updatedKeywords = keywords.map(k =>
      k.id === editMode ? { ...tempKeyword } : k
    );
    setKeywords(updatedKeywords);
    cancelEditKeyword();
  };

  const cancelEditKeyword = () => {
    setEditMode(null);
    setTempKeyword({});
  };

  const handleTempChange = (e) => {
    const { name, value } = e.target;
    setTempKeyword(prev => ({
      ...prev,
      [name]: name === 'name' ? value : parseFloat(value) || 0
    }));
  };

  const resetForm = () => {
    setKeywordInput('');
    setBidInput('');
    setDailyBudgetInput('');
  };

  // Filter keywords by selected campaign
  const filteredKeywords = selectedCampaign
    ? keywords.filter(kw => kw.campaignId === parseInt(selectedCampaign))
    : [];

  return (
    <div className="p-6  mx-auto text-sm font-sans bg-gray-50 min-h-screen ml-55 ">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Keyword Management</h1>
        <button
          onClick={() => navigate('/affiliate/campaigns')}
          className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
        >
          <MdArrowBack size={16} />
          <span>Back to Campaigns</span>
        </button>
      </div>

      {/* Campaign Selection */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border border-gray-200">
        <div className="mb-4">
          <label className="block font-semibold mb-2 text-gray-700">Select Campaign</label>
          <select
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            value={selectedCampaign}
            onChange={(e) => setSelectedCampaign(e.target.value)}
          >
            <option value="">Select a campaign</option>
            {campaigns.map(campaign => (
              <option key={campaign.id} value={campaign.id}>
                {campaign.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Add Keyword Section */}
      {/* <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border border-gray-200">
        <h2 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
          <MdAdd className="text-indigo-600" size={20} />
          {editMode ? 'Edit Keyword' : 'Add New Keyword'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Keyword</label>
            {editMode ? (
              <input
                type="text"
                name="name"
                value={tempKeyword.name || ''}
                onChange={handleTempChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            ) : (
              <input
                type="text"
                placeholder="Enter keyword"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
              />
            )}
          </div>
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Daily Budget ($)</label>
            {editMode ? (
              <input
                type="number"
                name="dailyBudget"
                value={tempKeyword.dailyBudget || ''}
                onChange={handleTempChange}
                min="0"
                step="0.01"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            ) : (
              <input
                type="number"
                placeholder="100"
                min="100"
                step="0.01"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={dailyBudgetInput}
                onChange={(e) => setDailyBudgetInput(e.target.value)}
              />
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bid ($)</label>
            {editMode ? (
              <input
                type="number"
                name="bid"
                value={tempKeyword.bid || ''}
                onChange={handleTempChange}
                min="0"
                step="0.01"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            ) : (
              <input
                type="number"
                placeholder="0.25"
                min="0"
                step="0.01"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={bidInput}
                onChange={(e) => setBidInput(e.target.value)}
              />
            )}
          </div>
         
          <div className="flex items-end gap-2">
            {editMode ? (
              <>
                <button
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2 w-full justify-center"
                  onClick={saveEditKeyword}
                >
                  <MdCheck size={18} />
                  Save
                </button>
                <button
                  className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 flex items-center gap-2 w-full justify-center"
                  onClick={cancelEditKeyword}
                >
                  <MdClose size={18} />
                  Cancel
                </button>
              </>
            ) : (
              <button
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2 w-full justify-center"
                onClick={handleAddKeyword}
                disabled={!selectedCampaign}
              >
                <MdAdd size={18} />
                Add
              </button>
            )}
          </div>
        </div>
      </div> */}

      {/* Keywords Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Keyword
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Campaign
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Impressions
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Bid ($)
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Daily Budget ($)
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredKeywords.map((keyword) => {
              const campaign = campaigns.find(c => c.id === keyword.campaignId);
              return (
                <tr key={keyword.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {keyword.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {campaign ? campaign.name : 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {keyword.impressions.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${keyword.bid.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${keyword.dailyBudget.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex gap-3">
                      <button
                        className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                        onClick={() => startEditKeyword(keyword)}
                      >
                        <MdEdit size={16} />
                        Edit
                      </button>
                      <button
                        className="text-red-600 hover:text-red-800 flex items-center gap-1"
                        onClick={() => handleDeleteKeyword(keyword.id)}
                      >
                        <MdDelete size={16} />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filteredKeywords.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            {selectedCampaign
              ? 'No keywords found for this campaign'
              : 'Please select a campaign to view keywords'}
          </div>
        )}
      </div>
    </div>
  );
};

export default Keywords;