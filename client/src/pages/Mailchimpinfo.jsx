import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { 
  Mail, 
  Users, 
  Bell, 
  BarChart, 
  Code, 
  Zap, 
  Settings,
  CheckCircle,
  ArrowRight,
  Clipboard,
  Shield,
  PieChart
} from "lucide-react";
import { motion } from "framer-motion";

const MailchimpInfo = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <CheckCircle className="w-5 h-5 text-yellow-500" />,
      title: "Automated Signup Forms",
      description: "Capture leads 24/7 with customizable forms"
    },
    {
      icon: <Users className="w-5 h-5 text-yellow-500" />,
      title: "Audience Segmentation",
      description: "Tag and group subscribers for targeted campaigns"
    },
    {
      icon: <Shield className="w-5 h-5 text-yellow-500" />,
      title: "GDPR Compliant",
      description: "Double opt-in and data protection built-in"
    },
    {
      icon: <PieChart className="w-5 h-5 text-yellow-500" />,
      title: "Real-time Analytics",
      description: "Track opens, clicks, and conversions"
    },
    {
      icon: <Bell className="w-5 h-5 text-yellow-500" />,
      title: "Automation Triggers",
      description: "Welcome emails and follow-up sequences"
    },
    {
      icon: <Clipboard className="w-5 h-5 text-yellow-500" />,
      title: "Campaign Management",
      description: "Create and schedule email campaigns"
    }
  ];

  const steps = [
    {
      icon: <Settings className="w-6 h-6 text-white bg-blue-500 p-1 rounded-full" />,
      title: "Connect Account",
      description: "Authorize with your Mailchimp API key"
    },
    {
      icon: <Mail className="w-6 h-6 text-white bg-green-500 p-1 rounded-full" />,
      title: "Configure Forms",
      description: "Design signup forms and select audiences"
    },
    {
      icon: <BarChart className="w-6 h-6 text-white bg-purple-500 p-1 rounded-full" />,
      title: "Track Performance",
      description: "Monitor results in your dashboard"
    }
  ];

  return (
    <>  
      <Navbar />
      <div className="min-h-screen bg-white text-gray-800 mt-16"> {/* Added mt-16 here */}
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 py-16 px-6 sm:px-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row items-center gap-12"
            >
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
                  <Mail className="w-5 h-5 text-yellow-600" />
                  <span className="text-sm font-medium">Mailchimp Integration</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  Grow Your Audience with <span className="text-yellow-600">Seamless Email Marketing</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl">
                  Connect directly to Mailchimp and automate your email marketing with powerful list building, segmentation, and analytics tools.
                </p>
                <div className="flex gap-4">
                  <Button 
                    onClick={() => navigate(-1)} 
                    className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 shadow-lg"
                  >
                    Back to Features
                  </Button>
                </div>
              </div>
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute -inset-4 bg-yellow-100 rounded-2xl opacity-50 blur-lg"></div>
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
                        <div className="flex items-center gap-3">
                          <div className="bg-yellow-100 p-2 rounded-full">
                            <Mail className="w-5 h-5 text-yellow-600" />
                          </div>
                          <div>
                            <h3 className="font-medium">Email Signup Form</h3>
                            <p className="text-sm text-gray-500">Connected to Mailchimp</p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <input 
                            type="email" 
                            placeholder="Your email address" 
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                          />
                          <Button className="w-full bg-yellow-600 hover:bg-yellow-700">
                            Subscribe
                          </Button>
                        </div>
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
                Powerful Email Marketing <span className="text-yellow-600">Features</span>
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Everything you need to build, manage, and grow your email list.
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
                    <div className="bg-yellow-50 p-2 rounded-lg">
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

        {/* Workflow Section */}
        <div className="py-16 px-6 sm:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-bold text-gray-900 mb-4"
              >
                Simple <span className="text-yellow-600">3-Step</span> Setup
              </motion.h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get started with Mailchimp integration in minutes.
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
                    <div className="mt-4 text-yellow-600 font-medium flex items-center justify-center gap-1">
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
                    <Code className="w-5 h-5 text-yellow-600" />
                    <span className="text-sm font-medium">For Developers</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Advanced <span className="text-yellow-600">Integration</span>
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Connect directly with Mailchimp's API for custom implementations and advanced automation workflows.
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
                    <span className="text-gray-400 text-sm ml-4">mailchimp-integration.js</span>
                  </div>
                  <pre className="p-6 text-gray-100 overflow-x-auto text-sm">
                    {`// Configure Mailchimp client
mailchimp.setConfig({
  apiKey: 'YOUR_API_KEY',
  server: 'us1'
});

// Add subscriber to list
async function addSubscriber(email, firstName, lastName) {
  try {
    const response = await mailchimp.lists.addListMember('LIST_ID', {
      email_address: email,
      status: 'subscribed',
      merge_fields: { FNAME: firstName, LNAME: lastName }
    });
    return response;
  } catch (error) {
    console.error('Subscription error:', error);
    throw error;
  }
}

// Form submission handler
document.getElementById('signup-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = e.target.email.value;
  const firstName = e.target['first-name'].value;
  
  try {
    await addSubscriber(email, firstName);
    alert('Thanks for subscribing!');
    e.target.reset();
  } catch (error) {
    alert('Subscription failed. Please try again.');
  }
});`}
                  </pre>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-16 px-6 sm:px-12 bg-gradient-to-r from-yellow-600 to-amber-600">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-white mb-6"
            >
              Ready to Grow Your Email List?
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button 
                onClick={() => navigate(-1)} 
                className="bg-white text-yellow-600 hover:bg-gray-100 px-8 py-4 text-lg font-medium"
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

export default MailchimpInfo;