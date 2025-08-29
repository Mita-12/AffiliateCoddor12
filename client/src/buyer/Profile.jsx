import React, { useState, useEffect } from 'react';
import { FiSettings, FiCreditCard, FiKey, FiUser, FiEdit2, FiCalendar, FiDollarSign, FiMail, FiAward, FiLogOut } from 'react-icons/fi';
import EditProfile from './EditProfile';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const Profile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: '',
    email: '',
    profilePhoto: "",
    totalPurchase: 0,
    created_at: '',
    membership: 'Basic Membership',
    lastLogin: 'Just now',
    accountStatus: 'Active',
    profileCompletion: 85,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showSettingsDropdown, setShowSettingsDropdown] = useState(false);

  useEffect(() => {
    if (!id) return;

    axios
      .get(`http://localhost:3000/api/buyer/profile/${id}`)
      .then((res) => {
        setUser((prev) => ({
          ...prev,
          ...res.data
        }));
      })
      .catch((err) => {
        console.error("Error fetching buyer profile:", err);
        setError("Failed to load profile");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleSaveProfile = async (updatedData) => {
    try {
      setUser(prev => ({
        ...prev,
        ...updatedData
      }));
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      setError('Failed to update profile');
    }
  };

  const handleLogout = () => {
    
    localStorage.removeItem('token');
    localStorage.removeItem('user');
   
    navigate('/login',{replace:true});
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-50">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600 font-medium">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-50">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops!</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button 
            onClick={() => window.location.href = '/login'}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  if (isEditing) {
    return (
      <EditProfile 
        user={user} 
        onSave={handleSaveProfile} 
        onCancel={() => setIsEditing(false)} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header with Settings Button */}
        <div className="flex justify-between items-start mb-6">
          <div className="mb-12 flex items-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white">
                {user.profilePhoto ? (
                  <img
                    src={`http://localhost:3000/${user.profilePhoto}`}
                    alt="User Avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <button 
                onClick={() => setIsEditing(true)}
                className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                aria-label="Edit profile"
              >
                <FiEdit2 className="w-4 h-4 text-blue-600" />
              </button>
            </div>
            <div className="ml-6">
              <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
              <div className="flex items-center mt-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-blue-100 to-blue-50 text-blue-800">
                  <FiAward className="mr-1" /> {user.membership}
                </span>
              </div>
            </div>
          </div>

          {/* Settings Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowSettingsDropdown(!showSettingsDropdown)}
              className="p-2 rounded-full hover:bg-gray-200 transition-colors"
              aria-label="Settings"
            >
              <FiSettings className="w-6 h-6 text-gray-600" />
            </button>
            
            {showSettingsDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
                <button
                  onClick={handleLogout}
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                >
                  <FiLogOut className="mr-2" /> Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Profile Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* User Info Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 transition-all hover:shadow-md">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">Personal Information</h2>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  {user.accountStatus}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-gray-500 flex items-center">
                    <FiMail className="mr-2" /> Email address
                  </h3>
                  <p className="text-gray-900 ml-6">{user.email}</p>
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-gray-500">Account Type</h3>
                  <p className="text-gray-900 capitalize">{user.role}</p>
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-gray-500">Last active</h3>
                  <p className="text-gray-900">{user.lastLogin}</p>
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-gray-500 flex items-center">
                    <FiDollarSign className="mr-2" /> Total purchases
                  </h3>
                  <p className="text-gray-900 ml-6">${user.totalPurchase.toLocaleString()}</p>
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-gray-500 flex items-center">
                    <FiCalendar className="mr-2" /> Member since
                  </h3>
                  <p className="text-gray-900 ml-6">
                    {user.created_at && new Date(user.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>

              {/* Profile Completion */}
              <div className="mt-8">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Profile Completion</span>
                  <span className="text-sm font-medium text-blue-600">{user.profileCompletion}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-blue-600 h-2.5 rounded-full" 
                    style={{ width: `${user.profileCompletion}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6 transition-all hover:shadow-md">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <FiSettings className="mr-2 text-blue-600" /> Quick Actions
              </h2>
              <div className="space-y-4">
                <button 
                  onClick={() => setIsEditing(true)}
                  className="w-full flex items-center justify-between p-4 text-left rounded-xl hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100"
                >
                  <div className="flex items-center">
                    <div className="p-3 rounded-lg bg-blue-100 text-blue-600 mr-4">
                      <FiUser className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-gray-800 font-medium block">Edit Profile</span>
                      <span className="text-sm text-gray-500">Update your personal info</span>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                
                <button className="w-full flex items-center justify-between p-4 text-left rounded-xl hover:bg-purple-50 transition-colors border border-transparent hover:border-purple-100">
                  <div className="flex items-center">
                    <div className="p-3 rounded-lg bg-purple-100 text-purple-600 mr-4">
                      <FiKey className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-gray-800 font-medium block">Change Password</span>
                      <span className="text-sm text-gray-500">Update your security settings</span>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                <button className="w-full flex items-center justify-between p-4 text-left rounded-xl hover:bg-indigo-50 transition-colors border border-transparent hover:border-indigo-100">
                  <div className="flex items-center">
                    <div className="p-3 rounded-lg bg-indigo-100 text-indigo-600 mr-4">
                      <FiSettings className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-gray-800 font-medium block">Account Settings</span>
                      <span className="text-sm text-gray-500">Manage your preferences</span>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                <button className="w-full flex items-center justify-between p-4 text-left rounded-xl hover:bg-green-50 transition-colors border border-transparent hover:border-green-100">
                  <div className="flex items-center">
                    <div className="p-3 rounded-lg bg-green-100 text-green-600 mr-4">
                      <FiCreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-gray-800 font-medium block">Billing & Payments</span>
                      <span className="text-sm text-gray-500">View invoices and payment methods</span>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Membership Card */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl shadow-lg p-6 text-white">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold">Premium Membership</h3>
                  <p className="text-blue-100 text-sm">Upgrade for exclusive benefits</p>
                </div>
                <span className="bg-white text-blue-600 px-3 py-1 rounded-full text-xs font-bold">UPGRADE</span>
              </div>
              <ul className="space-y-2 mt-4 text-sm">
                <li className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Exclusive discounts
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Priority support
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Early access to new features
                </li>
              </ul>
              <button className="mt-6 w-full bg-white text-blue-600 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;