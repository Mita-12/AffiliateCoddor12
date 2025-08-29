// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Button } from "../components/ui/button";
// import { Input } from "../components/ui/input";
// import { Textarea } from "../components/ui/textarea";
// import { Label } from "../components/ui/label";
// import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
// import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
// import { Mail, CheckCircle, AlertCircle } from "lucide-react";
// import Navbar from "./Navbar";
// import Footer from "./Footer";

// const SendyourProblem = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     subject: "",
//     description: "",
//   });
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isSuccess, setIsSuccess] = useState(false);
//   const [submitError, setSubmitError] = useState(null);

//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.name.trim()) newErrors.name = "Name is required";
//     if (!formData.email.trim()) {
//       newErrors.email = "Email is required";
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//       newErrors.email = "Please enter a valid email";
//     }
//     if (!formData.subject.trim()) newErrors.subject = "Subject is required";
//     if (!formData.description.trim()) newErrors.description = "Description is required";
//     else if (formData.description.length < 20) newErrors.description = "Description should be at least 20 characters";
    
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
    
//     // Clear error when user types
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: null }));
//     }
//   };

  
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitError(null);
    
//     if (!validateForm()) return;
    
//     setIsSubmitting(true);
    
//     try {
//       const response = await fetch('/api/helpdesk/submit-problem', {  // Updated endpoint
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(formData),
//       });
      
//       if (!response.ok) {
//         throw new Error('Submission failed');
//       }
      
//       const data = await response.json();
//       setIsSuccess(true);
//       setFormData({
//         name: "",
//         email: "",
//         subject: "",
//         description: "",
//       });
      
//       // Hide success message after 5 seconds
//       setTimeout(() => setIsSuccess(false), 5000);
//     } catch (error) {
//       console.error("Submission error:", error);
//       setSubmitError("Failed to submit your problem. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };


//   return (
//     <>    
//       <Navbar />
//       <div className="mt-[60px] sm:mt-[60px] min-h-screen bg-gray-50 py-8 px-4 sm:px-6">
//         <div className="max-w-3xl mx-auto">
//           <Card className="border-0 shadow-sm">
//             <CardHeader>
//               <CardTitle className="text-xl sm:text-2xl font-bold text-gray-800">
//                 Report a Problem
//               </CardTitle>
//               <p className="text-sm text-gray-500 mt-2">
//                 Found an issue? Let us know and we'll help you resolve it.
//               </p>
//             </CardHeader>
            
//             <CardContent>
//               {isSuccess ? (
//                 <Alert variant="success" className="mb-6">
//                   <CheckCircle className="h-4 w-4 text-green-500" />
//                   <AlertTitle>Success!</AlertTitle>
//                   <AlertDescription>
//                     Your problem has been reported. We'll get back to you soon.
//                   </AlertDescription>
//                 </Alert>
//               ) : (
//                 <Alert variant="info" className="mb-6">
//                   <Mail className="h-4 w-4 text-blue-500" />
//                   <AlertTitle>Need help?</AlertTitle>
//                   <AlertDescription>
//                     Fill out this form and our team will assist you.
//                   </AlertDescription>
//                 </Alert>
//               )}
              
//               {submitError && (
//                 <Alert variant="destructive" className="mb-6">
//                   <AlertCircle className="h-4 w-4" />
//                   <AlertTitle>Error</AlertTitle>
//                   <AlertDescription>
//                     {submitError}
//                   </AlertDescription>
//                 </Alert>
//               )}
              
//               <form onSubmit={handleSubmit} className="space-y-4" noValidate>
//                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                   <div className="space-y-2">
//                     <Label htmlFor="name">Your Name</Label>
//                     <Input
//                       id="name"
//                       name="name"
//                       placeholder="John Doe"
//                       value={formData.name}
//                       onChange={handleChange}
//                       required
//                       aria-invalid={errors.name ? "true" : "false"}
//                     />
//                     {errors.name && (
//                       <p className="text-sm text-red-500">{errors.name}</p>
//                     )}
//                   </div>
                  
//                   <div className="space-y-2">
//                     <Label htmlFor="email">Email Address</Label>
//                     <Input
//                       id="email"
//                       name="email"
//                       type="email"
//                       placeholder="your@email.com"
//                       value={formData.email}
//                       onChange={handleChange}
//                       required
//                       aria-invalid={errors.email ? "true" : "false"}
//                     />
//                     {errors.email && (
//                       <p className="text-sm text-red-500">{errors.email}</p>
//                     )}
//                   </div>
//                 </div>
                
//                 <div className="space-y-2">
//                   <Label htmlFor="subject">Subject</Label>
//                   <Input
//                     id="subject"
//                     name="subject"
//                     placeholder="Briefly describe the issue"
//                     value={formData.subject}
//                     onChange={handleChange}
//                     required
//                     aria-invalid={errors.subject ? "true" : "false"}
//                   />
//                   {errors.subject && (
//                     <p className="text-sm text-red-500">{errors.subject}</p>
//                   )}
//                 </div>
                
//                 <div className="space-y-2">
//                   <Label htmlFor="description">Detailed Description</Label>
//                   <Textarea
//                     id="description"
//                     name="description"
//                     placeholder="Please describe the problem in detail..."
//                     rows={5}
//                     value={formData.description}
//                     onChange={handleChange}
//                     required
//                     aria-invalid={errors.description ? "true" : "false"}
//                   />
//                   <div className="flex justify-between">
//                     <p className="text-xs text-gray-500">
//                       Include steps to reproduce, error messages, and screenshots if possible.
//                     </p>
//                     <p className={`text-xs ${
//                       formData.description.length < 20 ? 'text-red-500' : 'text-gray-500'
//                     }`}>
//                       {formData.description.length}/20
//                     </p>
//                   </div>
//                   {errors.description && (
//                     <p className="text-sm text-red-500">{errors.description}</p>
//                   )}
//                 </div>
                
//                 <div className="flex flex-col sm:flex-row gap-3 pt-2">
//                   <Button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className="bg-[#087096] hover:bg-[#086087]"
//                   >
//                     {isSubmitting ? (
//                       <>
//                         <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                           <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                           <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                         </svg>
//                         Submitting...
//                       </>
//                     ) : "Submit Report"}
//                   </Button>
                  
//                   <Button
//                     type="button"
//                     variant="outline"
//                     onClick={() => navigate(-1)}
//                     disabled={isSubmitting}
//                   >
//                     Cancel
//                   </Button>
//                 </div>
//               </form>
//             </CardContent>
//           </Card>
          
//           <div className="mt-6 text-center text-sm text-gray-500">
//             <p>For urgent issues, please contact support directly at:</p>
//             <a href="mailto:ashirbad.cloudsat@gmail.com" className="text-[#087096] hover:underline">
//               ashirbad.cloudsat@gmail.com
//             </a>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default SendyourProblem;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { Mail, CheckCircle } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const SendyourProblem = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    description: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [problems, setProblems] = useState([]);
  const API = 'http://localhost:3000';

  // Add this missing function
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const fetchProblems = async () => {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        setError('Please login to view your problems');
        return;
      }

      const response = await axios.get(`${API}/api/problems/my-problems`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data?.success) {
        setProblems(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch problems');
    }
  };

  const submitProblem = async (problemData) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Authentication required. Please login.');
    }

    const response = await axios.post(`${API}/api/problems`, {
      ...problemData,
      name: formData.name,
      email: formData.email
    }, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    
    return response.data;
  } catch (err) {
    throw err.response?.data || err.message || 'Submission failed';
  }
};

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  setError(null);

  try {
    const problemData = {
      subject: formData.subject,
      description: formData.description,
      // Include name and email if your backend needs them
      name: formData.name,
      email: formData.email
    };

    const response = await submitProblem(problemData);
    
    if (response.success) {
      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        description: "",
      });
      await fetchProblems();
    } else {
      setError(response.error || "Failed to submit problem");
    }
  } catch (err) {
    console.error("Submission error:", err);
    setError(
      err.error || 
      err.message || 
      "Failed to submit problem. Please check your connection and try again."
    );
  } finally {
    setIsSubmitting(false);
  }
};

  useEffect(() => {
    fetchProblems();
  }, []);

  return (
    <>    
      <Navbar />
      <div className="mt-[60px] sm:mt-[60px] min-h-screen bg-gray-50 py-8 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl font-bold text-gray-800">
                Report a Problem
              </CardTitle>
              <p className="text-sm text-gray-500 mt-2">
                Found an issue? Let us know and we'll help you resolve it.
              </p>
            </CardHeader>
            
            <CardContent>
              {error && (
                <Alert variant="destructive" className="mb-6">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {isSuccess ? (
                <Alert variant="success" className="mb-6">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <AlertTitle>Success!</AlertTitle>
                  <AlertDescription>
                    Your problem has been reported. We'll get back to you soon.
                  </AlertDescription>
                </Alert>
              ) : (
                <Alert variant="info" className="mb-6">
                  <Mail className="h-4 w-4 text-blue-500" />
                  <AlertTitle>Need help?</AlertTitle>
                  <AlertDescription>
                    Fill out this form and our team will assist you.
                  </AlertDescription>
                </Alert>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="Briefly describe the issue"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description">Detailed Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Please describe the problem in detail..."
                    rows={5}
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                  <p className="text-xs text-gray-500">
                    Include steps to reproduce, error messages, and screenshots if possible.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#087096] hover:bg-[#086087]"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Report"}
                  </Button>
                  
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate(-1)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>

              {problems.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-4">Your Reported Problems</h3>
                  <div className="space-y-4">
                 // In your problem mapping section, update the status display to:
{problems.map(problem => (
  <div key={problem.id} className="border rounded-lg p-4">
    <h4 className="font-medium">{problem.subject}</h4>
    <p className="text-sm text-gray-600 mt-1">{problem.description}</p>
    <div className="flex justify-between items-center mt-2">
      <span className="text-xs text-gray-500">
        {new Date(problem.created_at).toLocaleString()}
      </span>
      <span className={`text-xs px-2 py-1 rounded ${
        problem.status === 'resolved' ? 'bg-green-100 text-green-800' :
        problem.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
        'bg-yellow-100 text-yellow-800'
      }`}>
        {/* Add null check before calling replace */}
        {problem.status ? problem.status.replace('_', ' ') : 'pending'}
      </span>
    </div>
  </div>
))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          <div className="mt-6 text-center text-sm text-gray-500">
            <p>For urgent issues, please contact support directly at:</p>
            <a href="mailto:ashirbad.cloudsat@gmail.com" className="text-[#087096] hover:underline">
              ashirbad.cloudsat@gmail.com
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SendyourProblem;