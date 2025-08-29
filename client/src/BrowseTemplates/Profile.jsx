
import React, { useState, useEffect } from 'react';
import { FiSettings, FiCreditCard, FiKey, FiUser } from 'react-icons/fi';
import EditProfile from './EditProfile';
import jwtDecode from 'jwt-decode';

const Profile = () => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    totalPurchase: 0,
    dateJoined: new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }),
    membership: 'Basic Membership',
    lastLogin: 'Just now',
    accountStatus: 'Active',
    profileCompletion: 85,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = () => {
      try {
        const token = localStorage.getItem('token');
        console.log(token);
        
        if (!token) {
          setError('No authentication token found');
          setLoading(false);
          return;
        }

        // Decode the token to get user data
        const decoded = jwtDecode(token);
       console.log("Decoded token:", decoded); // Check this in browser console
        // Verify the token has the required fields
        if (!decoded.userId || !decoded.email) {
          setError('Invalid token structure');
          setLoading(false);
          return;
        }

       setUser({
  ...user, // Copy existing state
  name: decoded.user_name || decoded.name || 'User', // Try multiple possible fields
  email: decoded.email,
  role: decoded.role || 'buyer'
});

      } catch (error) {
        console.error("Error decoding token:", error);
        setError('Failed to decode authentication token');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const initials = user.name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const handleSaveProfile = async (updatedData) => {
    try {
      // Here you would typically make an API call to update the user data
      // and get a new token with updated information
      // For now, we'll just update local state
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-md max-w-md">
          <h2 className="text-xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-700 mb-4">{error}</p>
          <button 
            onClick={() => window.location.href = '/login'}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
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
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <div className="relative mb-16">
          <div className="h-40 w-full rounded-t-2xl bg-[#087096]"></div>
          <div className="absolute -bottom-12 left-6">
            <div className="w-24 h-24 rounded-full border-4 border-white bg-blue-100 shadow-md flex items-center justify-center">
              <div className="text-3xl font-bold text-blue-400">
                {initials}
              </div>
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* User Info Card */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                  <div className="flex items-center mt-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      {user.membership}
                    </span>
                    <span className="ml-3 text-sm text-gray-500">
                      Member since {user.dateJoined}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  {user.accountStatus}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-gray-500">Email address</h3>
                  <p className="text-gray-900">{user.email}</p>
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
                  <h3 className="text-sm font-medium text-gray-500">Total purchases</h3>
                  <p className="text-gray-900">${user.totalPurchase.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
              <div className="space-y-3">
                <button 
                  onClick={() => setIsEditing(true)}
                  className="w-full flex items-center justify-between p-3 text-left rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center">
                    <div className="p-2 rounded-lg bg-blue-100 text-blue-600 mr-3">
                      <FiUser className="w-5 h-5" />
                    </div>
                    <span className="text-gray-700 font-medium">Edit Profile</span>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                  
                <button className="w-full flex items-center justify-between p-3 text-left rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center">
                    <div className="p-2 rounded-lg bg-purple-100 text-purple-600 mr-3">
                      <FiKey className="w-5 h-5" />
                    </div>
                    <span className="text-gray-700 font-medium">Change Password</span>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                  
                <button className="w-full flex items-center justify-between p-3 text-left rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center">
                    <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600 mr-3">
                      <FiSettings className="w-5 h-5" />
                    </div>
                    <span className="text-gray-700 font-medium">Account Settings</span>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                  
                <button className="w-full flex items-center justify-between p-3 text-left rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center">
                    <div className="p-2 rounded-lg bg-green-100 text-green-600 mr-3">
                      <FiCreditCard className="w-5 h-5" />
                    </div>
                    <span className="text-gray-700 font-medium">Billing & Payments</span>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;