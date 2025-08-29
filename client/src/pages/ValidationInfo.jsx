import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { 
  ShieldCheck,
  AlertCircle,
  CheckCircle,
  Code,
  Zap,
  Type,
  ArrowRight,
  Circle,
  Smartphone,
  Clock,
  Mail,
  Lock
} from "lucide-react";
import { motion } from "framer-motion";

const ValidationInfo = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <CheckCircle className="w-5 h-5 text-green-600" />,
      title: "Form Validation",
      description: "Real-time client-side validation"
    },
    {
      icon: <AlertCircle className="w-5 h-5 text-green-600" />,
      title: "Error Handling",
      description: "Clear error messages and styling"
    },
    {
      icon: <Type className="w-5 h-5 text-green-600" />,
      title: "Input Types",
      description: "Email, password, number validation"
    },
    {
      icon: <Smartphone className="w-5 h-5 text-green-600" />,
      title: "Mobile Friendly",
      description: "Touch-optimized validation"
    },
    {
      icon: <Mail className="w-5 h-5 text-green-600" />,
      title: "Custom Rules",
      description: "Create your own validation logic"
    },
    {
      icon: <Lock className="w-5 h-5 text-green-600" />,
      title: "Security",
      description: "Prevent malicious input"
    }
  ];

  const steps = [
    {
      icon: <Code className="w-6 h-6 text-white bg-blue-500 p-1 rounded-full" />,
      title: "Markup",
      description: "Add validation attributes"
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-white bg-green-500 p-1 rounded-full" />,
      title: "Configure",
      description: "Set validation rules"
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-white bg-purple-500 p-1 rounded-full" />,
      title: "Implement",
      description: "Add custom error messages"
    }
  ];

  return (
    <>  
      <Navbar />
      <div className="min-h-screen bg-white text-gray-800 pt-24">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 py-16 px-6 sm:px-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row items-center gap-12"
            >
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
                  <ShieldCheck className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium">Validation System</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  Robust <span className="text-green-600">Form Validation</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl">
                  Ensure data quality and improve user experience with our comprehensive validation system that works seamlessly across all form inputs.
                </p>
                <div className="flex gap-4">
                  <Button 
                    onClick={() => navigate(-1)} 
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 shadow-lg"
                  >
                    Back to Features
                  </Button>
                </div>
              </div>
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute -inset-4 bg-green-100 rounded-2xl opacity-50 blur-lg"></div>
                  <div className="relative bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden">
                    <div className="bg-gray-800 p-3 flex items-center">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                          <div className="relative">
                            <input 
                              type="email" 
                              className="w-full px-4 py-2 border border-red-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500" 
                              placeholder="user@example.com"
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                              <AlertCircle className="h-5 w-5 text-red-500" />
                            </div>
                          </div>
                          <p className="mt-1 text-sm text-red-600">Please enter a valid email address</p>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                          <input 
                            type="password" 
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500" 
                            placeholder="••••••••"
                          />
                        </div>
                        
                        <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition duration-200">
                          Submit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-16 px-6 sm:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-3xl font-bold text-gray-900 mb-4"
              >
                Comprehensive <span className="text-green-600">Validation</span> Features
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Ensure data integrity and improve user experience with our validation system.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-green-50 p-2 rounded-lg">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Implementation Section */}
        <div className="py-16 px-6 sm:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-bold text-gray-900 mb-4"
              >
                Simple <span className="text-green-600">Implementation</span>
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get your forms validated in just a few steps.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 mx-auto mb-6 bg-white rounded-full shadow-md">
                    {step.icon}
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                    <div className="mt-4 text-green-600 font-medium flex items-center justify-center gap-1">
                      Step {index + 1} <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Code Example Section */}
        <div className="py-16 px-6 sm:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full mb-6">
                    <Code className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium">For Developers</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Advanced <span className="text-green-600">Validation Rules</span>
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Full control over validation behavior with our comprehensive API and customization options.
                  </p>
                </motion.div>
              </div>
              <div className="flex-1">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="bg-gray-900 rounded-xl overflow-hidden shadow-xl"
                >
                  <div className="bg-gray-800 px-4 py-3 flex items-center">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-gray-400 text-sm ml-4">validation.js</span>
                  </div>
                  <pre className="p-6 text-gray-100 overflow-x-auto text-sm">
                    {`// Initialize validation
const validator = new Validator({
  form: '#contact-form',
  rules: {
    name: {
      required: true,
      minlength: 3
    },
    email: {
      required: true,
      email: true,
      remote: {
        url: '/check-email',
        message: 'Email already in use'
      }
    },
    password: {
      required: true,
      minlength: 8,
      strongPassword: true
    }
  },
  messages: {
    name: {
      required: 'Please enter your name',
      minlength: 'Name must be at least 3 characters'
    },
    email: {
      required: 'Email is required',
      email: 'Please enter a valid email'
    }
  },
  errorClass: 'error',
  errorElement: 'span',
  highlight: function(element, errorClass) {
    $(element).addClass('input-error');
  },
  unhighlight: function(element, errorClass) {
    $(element).removeClass('input-error');
  },
  submitHandler: function(form) {
    // Form is valid, submit it
    form.submit();
  }
});

// Custom validation method
Validator.addMethod('strongPassword', function(value) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$/.test(value);
}, 'Password must contain uppercase, lowercase, and numbers');`}
                  </pre>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-16 px-6 sm:px-12 bg-gradient-to-r from-green-600 to-emerald-600">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-white mb-6"
            >
              Ready to Validate Your Forms?
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button 
                onClick={() => navigate(-1)} 
                className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 text-lg font-medium"
              >
                Back to Features
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ValidationInfo;