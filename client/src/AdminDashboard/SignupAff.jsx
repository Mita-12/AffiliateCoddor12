
// import React, { useState,useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { useLocation } from 'react-router-dom';
// import { useSearchParams } from "react-router-dom";





// const SignupAff = () => {

//       const [searchParams] = useSearchParams();

//     const [showSuccess, setShowSuccess] = useState(false);
//     const [selectedCountry, setSelectedCountry] = useState('');
//     const [selectedState, setSelectedState] = useState('');
//     const [error, setError] = useState(null);
//     const [isLoading, setIsLoading] = useState(false);
//     const [formData, setFormData] = useState({
//         fullName: '',
//         email: '',
//         phone: '',
//         password: '',
//         referralCode:'',
//     });
//     const navigate = useNavigate();
// const location = useLocation();


// useEffect(() => {
//   // Extract referral code from URL pattern: /ref/CODE
//   const pathParts = location.pathname.split('/ref/');
//   if (pathParts.length > 1) {
//     const refCode = pathParts[1];
//     setFormData(prev => ({ ...prev, referralCode: refCode }));
//   }
// }, [location]);
// useEffect(() => {
//     const ref = searchParams.get("ref");
//     if (ref) {
//       setFormData((prev) => ({ ...prev, referralCode: ref }));
//     }
//   }, [searchParams]);
//     const locationData = {
//         India: {
//             'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur'],
//             'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra'],
//             'Maharashtra': ['Mumbai', 'Pune', 'Nagpur'],
//             'Karnataka': ['Bangalore', 'Mysore', 'Hubli'],
//             'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai']
//         },
//         USA: {
//             'California': ['Los Angeles', 'San Francisco', 'San Diego'],
//             'Texas': ['Houston', 'Dallas', 'Austin'],
//             'New York': ['New York City', 'Buffalo', 'Rochester']
//         },
//         UK: {
//             'England': ['London', 'Manchester', 'Birmingham'],
//             'Scotland': ['Edinburgh', 'Glasgow', 'Aberdeen'],
//             'Wales': ['Cardiff', 'Swansea', 'Newport']
//         }
//     };

//     const countries = Object.keys(locationData);
//     const states = selectedCountry ? Object.keys(locationData[selectedCountry]) : [];
//     const cities = selectedCountry && selectedState ? locationData[selectedCountry][selectedState] : [];

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({ ...prev, [name]: value }));
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setIsLoading(true);
//         setError(null);

//         if (!formData.fullName || !formData.email || !formData.phone || !formData.password) {
//             setError('All fields are required');
//             setIsLoading(false);
//             return;
//         }

//         if (formData.password.length < 8) {
//             setError('Password must be at least 8 characters');
//             setIsLoading(false);
//             return;
//         }

//         if (!selectedCountry || !selectedState || !document.querySelector('select[name="city"]').value) {
//             setError('Please select your location');
//             setIsLoading(false);
//             return;
//         }

//         try {
//             const response = await axios.post('http://localhost:3000/api/affiliate/signup', {
//                 fullName: formData.fullName,
//                 email: formData.email,
//                 phoneNumber: formData.phone,
//                 password: formData.password,
//                 country: selectedCountry,
//                 state: selectedState,
//                 city: document.querySelector('select[name="city"]').value,
//                             referralCode: formData.referralCode // Make sure this is included

//             });

//             if (response.data.success) {
//                 setShowSuccess(true);
//                 setTimeout(() => {
//                     navigate('/affiliate/login', {
//                         state: { signupSuccess: true }
//                     });
//                 }, 2000);
//             }
//         } catch (err) {
//             setError(err.response?.data?.error || 
//                     err.response?.data?.message || 
//                     "Registration failed. Please try again.");
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 flex items-center justify-center p-4 font-sans">
//             {showSuccess && (
//                 <div className="fixed top-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm flex items-center shadow-lg z-50 animate-fade-in">
//                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                     </svg>
//                     Signup successful! Redirecting to login page...
//                 </div>
//             )}

//             <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
//                 <div className="w-full md:w-1/2 p-6 md:p-8 relative">
//                     {error && (
//                         <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-full max-w-xs bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-center shadow-sm z-10 animate-fade-in">
//                             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                             </svg>
//                             {error}
//                         </div>
//                     )}
//                     <div className="max-w-md mx-auto">
//                         <div className="text-center mb-6">
//                             <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
//                                 <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                                 </svg>
//                             </div>
//                             <h2 className="text-2xl font-bold text-gray-800 mb-1">Create Account</h2>
//                             <p className="text-gray-500 text-sm">Join our coding community today</p>
//                         </div>

//                         <form onSubmit={handleSubmit} className="space-y-5">
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//                                 <input
//                                     type="text"
//                                     name="fullName"
//                                     placeholder="John Doe"
//                                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//                                     required
//                                     value={formData.fullName}
//                                     onChange={handleChange}
//                                 />
//                             </div>

//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
//                                 <input
//                                     type="email"
//                                     name="email"
//                                     placeholder="john.doe@example.com"
//                                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//                                     required
//                                     value={formData.email}
//                                     onChange={handleChange}
//                                 />
//                             </div>

//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//                                 <input
//                                     type="tel"
//                                     name="phone"
//                                     placeholder="+1 234 567 8900"
//                                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//                                     required
//                                     value={formData.phone}
//                                     onChange={handleChange}
//                                 />
//                             </div>

//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
//                                 <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
//                                     <div>
//                                         <select
//                                             className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//                                             value={selectedCountry}
//                                             onChange={(e) => {
//                                                 setSelectedCountry(e.target.value);
//                                                 setSelectedState('');
//                                             }}
//                                             required
//                                         >
//                                             <option value="">Country</option>
//                                             {countries.map((country) => (
//                                                 <option key={country} value={country}>{country}</option>
//                                             ))}
//                                         </select>
//                                     </div>
//                                     <div>
//                                         <select
//                                             className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//                                             value={selectedState}
//                                             onChange={(e) => setSelectedState(e.target.value)}
//                                             disabled={!selectedCountry}
//                                             required
//                                         >
//                                             <option value="">State</option>
//                                             {states.map((state) => (
//                                                 <option key={state} value={state}>{state}</option>
//                                             ))}
//                                         </select>
//                                     </div>
//                                     <div>
//                                         <select
//                                             name="city"
//                                             className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//                                             disabled={!selectedState}
//                                             required
//                                         >
//                                             <option value="">City</option>
//                                             {cities.map((city) => (
//                                                 <option key={city} value={city}>{city}</option>
//                                             ))}
//                                         </select>
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className="w-full">
//                                 <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
//                                 <input
//                                     type="password"
//                                     name="password"
//                                     placeholder="••••••••"
//                                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//                                     required
//                                     value={formData.password}
//                                     onChange={handleChange}
//                                 />

//                                 <p className="mt-1 text-xs text-gray-500">Use 8+ characters with a mix of letters, numbers & symbols</p>
//                             </div>
//       {/* <div className="w-full">
//   <label className="block text-sm font-medium text-gray-700 mb-1">
//     Referral Code {formData.referralCode && '(Auto-detected)'}
//   </label>
//   <input
//     type="text"
//     name="referralCode"
//     placeholder="Enter referral code"
//     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//     value={formData.referralCode}
//     onChange={handleChange}
//     readOnly={!!formData.referralCode}
//   />
//   {formData.referralCode && (
//     <p className="mt-1 text-xs text-gray-500">
//       Using referral code: <span className="font-mono">{formData.referralCode}</span>
//     </p>
//   )}
// </div> */}

// <div className="w-full">
//       <label className="block text-sm font-medium text-gray-700 mb-1">
//         Referral Code {formData.referralCode && "(Auto-detected)"}
//       </label>
//       <input
//         type="text"
//         name="referralCode"
//         value={formData.referralCode}
//         onChange={(e) =>
//           setFormData({ ...formData, referralCode: e.target.value })
//         }
//         readOnly={!!formData.referralCode}
//         placeholder="Enter referral code"
//         className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//       />
//       {formData.referralCode && (
//         <p className="mt-1 text-xs text-gray-500">
//           Using referral code:{" "}
//           <span className="font-mono">{formData.referralCode}</span>
//         </p>
//       )}
//     </div>

//                             <div className="flex items-start">
//                                 <input
//                                     type="checkbox"
//                                     id="terms"
//                                     className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                                     required
//                                 />
//                                 <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
//                                     I agree to the <a href="#" className="text-blue-600 hover:underline font-medium">Terms</a> and <a href="#" className="text-blue-600 hover:underline font-medium">Privacy Policy</a>
//                                 </label>
//                             </div>

//                             <button
//                                 type="submit"
//                                 disabled={isLoading}
//                                 className={`w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-3 rounded-lg font-semibold hover:opacity-95 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
//                             >
//                                 {isLoading ? 'Creating Account...' : 'Create Account'}
//                             </button>
//                         </form>

//                         <div className="text-center mt-6">
//                             <p className="text-sm text-gray-600">
//                                 Already have an account?{' '}
//                                 <Link to="/affiliate/login" className="text-blue-600 font-medium hover:underline">
//                                     Sign In
//                                 </Link>
//                             </p>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Image/Info Section */}
//                 <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-gradient-to-br from-blue-700 to-indigo-900 relative overflow-hidden">
//                     <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80')] bg-cover bg-center opacity-30" />

//                     <div className="text-center text-white relative z-10">
//                         <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20 mb-6 inline-block">
//                             <svg className="w-10 h-10 text-white mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
//                             </svg>
//                         </div>
//                         <h3 className="text-2xl font-bold mb-3">Welcome to Coddor</h3>
//                         <p className="mb-4 max-w-md mx-auto text-base leading-relaxed">
//                             Join our community of developers and unlock exclusive resources, tutorials, and networking opportunities.
//                         </p>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default SignupAff;



import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { useSearchParams } from "react-router-dom";





const SignupAff = () => {

    const [searchParams] = useSearchParams();

    const [showSuccess, setShowSuccess] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState('');
    const [selectedState, setSelectedState] = useState('');
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        referralCode: '',
    });
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        // Check for URL pattern: /affiliate/signup?/ref/ASH99764
        const pathParts = location.pathname.split('/ref/');
        if (pathParts.length > 1) {
            setFormData(prev => ({ ...prev, referralCode: pathParts[1] }));
            return;
        }

        // Check for query parameter: /affiliate/signup?ref=ASH99764
        const searchParams = new URLSearchParams(location.search);
        const refCode = searchParams.get('ref');
        if (refCode) {
            setFormData(prev => ({ ...prev, referralCode: refCode }));
        }
    }, [location]);


    const locationData = {
        India: {
            'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur'],
            'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra'],
            'Maharashtra': ['Mumbai', 'Pune', 'Nagpur'],
            'Karnataka': ['Bangalore', 'Mysore', 'Hubli'],
            'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai']
        },
        USA: {
            'California': ['Los Angeles', 'San Francisco', 'San Diego'],
            'Texas': ['Houston', 'Dallas', 'Austin'],
            'New York': ['New York City', 'Buffalo', 'Rochester']
        },
        UK: {
            'England': ['London', 'Manchester', 'Birmingham'],
            'Scotland': ['Edinburgh', 'Glasgow', 'Aberdeen'],
            'Wales': ['Cardiff', 'Swansea', 'Newport']
        }
    };

    const countries = Object.keys(locationData);
    const states = selectedCountry ? Object.keys(locationData[selectedCountry]) : [];
    const cities = selectedCountry && selectedState ? locationData[selectedCountry][selectedState] : [];

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'referralCode' && formData.referralCode) return;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        if (!formData.fullName || !formData.email || !formData.phone || !formData.password) {
            setError('All fields are required');
            setIsLoading(false);
            return;
        }

        if (formData.password.length < 8) {
            setError('Password must be at least 8 characters');
            setIsLoading(false);
            return;
        }

        if (!selectedCountry || !selectedState || !document.querySelector('select[name="city"]').value) {
            setError('Please select your location');
            setIsLoading(false);
            return;
        }

        try {
            const response = await axios.post('http://localhost:3000/api/affiliate/signup', {
                fullName: formData.fullName,
                email: formData.email,
                phoneNumber: formData.phone,
                password: formData.password,
                country: selectedCountry,
                state: selectedState,
                city: document.querySelector('select[name="city"]').value,
                referralCode: formData.referralCode // Make sure this is included

            });

            if (response.data.success) {
                setShowSuccess(true);
                setTimeout(() => {
                    navigate('/affiliate/login', {
                        state: { signupSuccess: true }
                    });
                }, 2000);
            }
        } catch (err) {
            setError(err.response?.data?.error ||
                err.response?.data?.message ||
                "Registration failed. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 flex items-center justify-center p-4 font-sans">
            {showSuccess && (
                <div className="fixed top-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm flex items-center shadow-lg z-50 animate-fade-in">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Signup successful! Redirecting to login page...
                </div>
            )}

            <div className="w-1/2 bg-white rounded-2xl shadow-xl overflow-hidden  border border-blue-500">
                <div className="w-full ">
                    {error && (
                        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-full max-w-xs bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-center shadow-sm z-10 animate-fade-in">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {error}
                        </div>
                    )}
                    <div className="max-w-md mx-auto">
                        <div className="text-center mb-6 mt-4">

                            <div class="mx-auto mb-4 w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center shadow-md"><svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path></svg></div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-1">Create Account</h2>
                            <p className="text-gray-500 text-sm">Join our coding community today</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="John Doe"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                    required
                                    value={formData.fullName}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className='grid grid-cols-2 gap-2'>
                                <div className=''>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="john.doe@example.com"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="••••••••"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                        required
                                        value={formData.password}
                                        onChange={handleChange}
                                    />

                                    {/* <p className="mt-1 text-xs text-gray-500">Use 8+ characters with a mix of letters, numbers & symbols</p> */}
                                </div>
                            </div>

                            {/* section-2 */}

                            <div className='grid grid-cols-2 gap-2'>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="+1 234 567 8900"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Referral Code {formData.referralCode && "(Auto-filled)"}
                                    </label>
                                    <input
                                        type="text"
                                        name="referralCode"
                                        placeholder="Enter referral code"
                                        className={`w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${formData.referralCode ? 'bg-gray-100 cursor-not-allowed' : ''
                                            }`}
                                        value={formData.referralCode}
                                        onChange={handleChange}
                                        readOnly={!!formData.referralCode}
                                    />
                                    {formData.referralCode && (
                                        <p className="mt-1 text-xs text-gray-500">
                                            Using referral code: <span className="font-mono">{formData.referralCode}</span>
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                    <div>
                                        <select
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                            value={selectedCountry}
                                            onChange={(e) => {
                                                setSelectedCountry(e.target.value);
                                                setSelectedState('');
                                            }}
                                            required
                                        >
                                            <option value="">Country</option>
                                            {countries.map((country) => (
                                                <option key={country} value={country}>{country}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <select
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                            value={selectedState}
                                            onChange={(e) => setSelectedState(e.target.value)}
                                            disabled={!selectedCountry}
                                            required
                                        >
                                            <option value="">State</option>
                                            {states.map((state) => (
                                                <option key={state} value={state}>{state}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <select
                                            name="city"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                            disabled={!selectedState}
                                            required
                                        >
                                            <option value="">City</option>
                                            {cities.map((city) => (
                                                <option key={city} value={city}>{city}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>


                            {/* <div className="w-full">
  <label className="block text-sm font-medium text-gray-700 mb-1">
    Referral Code {formData.referralCode && '(Auto-detected)'}
  </label>
  <input
    type="text"
    name="referralCode"
    placeholder="Enter referral code"
    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
    value={formData.referralCode}
    onChange={handleChange}
    readOnly={!!formData.referralCode}
  />
  {formData.referralCode && (
    <p className="mt-1 text-xs text-gray-500">
      Using referral code: <span className="font-mono">{formData.referralCode}</span>
    </p>
  )}
< {/* Referral Code Field */}


                            <div className="flex items-start">
                                <input
                                    type="checkbox"
                                    id="terms"
                                    className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                    required
                                />
                                <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                                    I agree to the <a href="#" className="text-blue-600 hover:underline font-medium">Terms</a> and <a href="#" className="text-blue-600 hover:underline font-medium">Privacy Policy</a>
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-3 rounded-lg font-semibold hover:opacity-95 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
                            >
                                {isLoading ? 'Creating Account...' : 'Create Account'}
                            </button>
                        </form>

                        <div className="text-center mt-6 mb-4">
                            <p className="text-sm text-gray-600">
                                Already have an account?{' '}
                                <Link to="/affiliate/login" className="text-blue-600 font-medium hover:underline">
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Image/Info Section */}
                {/* <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-gradient-to-br from-blue-700 to-indigo-900 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80')] bg-cover bg-center opacity-30" />

                    <div className="text-center text-white relative z-10">
                        <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20 mb-6 inline-block">
                            <svg className="w-10 h-10 text-white mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold mb-3">Welcome to Coddor</h3>
                        <p className="mb-4 max-w-md mx-auto text-base leading-relaxed">
                            Join our community of developers and unlock exclusive resources, tutorials, and networking opportunities.
                        </p>
                    </div>
                </div> */}
            </div>
        </div>
    );
};

export default SignupAff;


