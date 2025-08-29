// import React, { useState } from 'react';
// import './Update.css';

// const Update = () => {
//   const [name, setName] = useState('');
//   const [password, setPassword] = useState('');
//   const [profilePicture, setProfilePicture] = useState(null);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Update submitted:', { name, password, profilePicture });
//     alert('Data updated successfully!');
//     setName(''); // Clear name input
//     setPassword(''); // Clear password input
//     setProfilePicture(null); // Clear file input
//     // Add your update logic here (e.g., API call)
//   };

//   const handleFileChange = (e) => {
//     setProfilePicture(e.target.files[0]);
//   };

//   return (
//     <div className="update-container">
//       <h2>Update Profile</h2>
//       <form onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label htmlFor="name">Name</label>
//           <input
//             type="text"
//             id="name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Enter new name"
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="password">Password</label>
//           <input
//             type="password"
//             id="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter new password"
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="profilePicture">Profile Picture</label>
//           <input
//             type="file"
//             id="profilePicture"
//             accept="image/*"
//             onChange={handleFileChange}
//             className="file-input"
//           />
//         </div>
//         <button type="submit" className="submit2">Update</button>
//       </form>
//     </div>
//   );
// };

// export default Update;
import React, { useState } from 'react';
import { FiUser, FiLock, FiCamera, FiX, FiCheck } from 'react-icons/fi';

const Update = () => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [profilePicture, setProfilePicture] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Update submitted:', { name, password, profilePicture });
      setIsSubmitting(false);
      setName('');
      setPassword('');
      setProfilePicture(null);
      setPreviewImage(null);
      
      // Success notification
      document.getElementById('success-notification').classList.remove('hidden');
      setTimeout(() => {
        document.getElementById('success-notification').classList.add('hidden');
      }, 3000);
    }, 1500);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePicture(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Success Notification */}
      <div id="success-notification" className="hidden fixed top-5 right-5 z-50">
        <div className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2 animate-fade-in">
          <FiCheck className="h-5 w-5" />
          <span>Profile updated successfully!</span>
        </div>
      </div>

      <div className="w-full max-w-md bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        {/* Form Header */}
        <div className="bg-white p-6 text-center border-b border-gray-100">
          <h2 className="text-2xl font-semibold text-gray-800">Update Profile</h2>
          <p className="text-gray-500 mt-1 text-sm">Manage your account information</p>
        </div>

        {/* Profile Picture */}
        <div className="flex justify-center mt-6 relative">
          <div className="relative group">
            <div className="h-20 w-20 rounded-full border-2 border-gray-200 bg-gray-100 overflow-hidden shadow-sm">
              {previewImage ? (
                <img src={previewImage} alt="Preview" className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full bg-gray-100 flex items-center justify-center">
                  <FiUser className="h-8 w-8 text-gray-400" />
                </div>
              )}
            </div>
            <label className="absolute bottom-0 right-0 bg-white text-gray-700 p-1.5 rounded-full cursor-pointer shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors">
              <FiCamera className="h-3.5 w-3.5" />
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            {previewImage && (
              <button
                onClick={() => {
                  setPreviewImage(null);
                  setProfilePicture(null);
                }}
                className="absolute -top-1 -right-1 bg-white text-gray-500 p-0.5 rounded-full opacity-100 transition-opacity shadow-sm border border-gray-200 hover:bg-gray-50"
              >
                <FiX className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700 flex items-center">
              <FiUser className="mr-2 text-gray-500" />
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700 flex items-center">
              <FiLock className="mr-2 text-gray-500" />
              New Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-2.5 px-4 rounded-lg text-sm font-medium text-white shadow-sm transition-all ${
                isSubmitting
                  ? 'bg-blue-400 cursor-not-allowed'
                  : 'bg-[#087096] hover:bg-blue-700'
              } flex items-center justify-center`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Updating...
                </>
              ) : (
                'Update Profile'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Update;