import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "../components/ui/button";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phoneNumber: "",
    otp: ""
  });
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 const handleGenerateOtp = async () => {
  if (!formData.phoneNumber) {
    alert("Please enter your phone number");
    return;
  }

  setIsLoading(true);
  try {
    const response = await axios.post('http://localhost:3000/api/login', {
      phoneNumber: formData.phoneNumber
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    console.log("OTP Sent:", response.data);
    setOtpSent(true);
    startCountdown(60);
  } catch (error) {
    console.error("OTP Error:", error);
    if (error.response) {
      // The request was made and the server responded with a status code
      console.error("Response data:", error.response.data);
      console.error("Response status:", error.response.status);
      alert(error.response.data.error || "Failed to send OTP");
    } else if (error.request) {
      // The request was made but no response was received
      console.error("No response received:", error.request);
      alert("No response from server. Please check your connection.");
    } else {
      // Something happened in setting up the request
      console.error("Request setup error:", error.message);
      alert("Failed to send request. Please try again.");
    }
  } finally {
    setIsLoading(false);
  }
};

  const startCountdown = (seconds) => {
    setCountdown(seconds);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { phoneNumber, otp } = formData;

    if (!phoneNumber || !otp) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const response = await axios.post('http://localhost:3000/api/verify-otp', {
        phoneNumber,
        otp
      });

      console.log("Login Success:", response.data);
      alert("Login successful");
      localStorage.setItem('token', response.data.token);
      navigate('/updateDetails');
    } catch (error) {
      console.error("Login Error:", error.response?.data || error.message);
      alert(error.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Login to Your Account
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Your Phone Number"
              disabled={otpSent}
            />
          </div>

          {!otpSent ? (
            <Button
              type="button"
              onClick={handleGenerateOtp}
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? "Sending OTP..." : "Generate OTP"}
            </Button>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  OTP
                </label>
                <input
                  type="text"
                  name="otp"
                  value={formData.otp}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter OTP"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700"
              >
                Verify OTP
              </Button>

              <div className="text-center">
                <Button
                  type="button"
                  onClick={handleGenerateOtp}
                  disabled={countdown > 0 || isLoading}
                  variant="link"
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  {countdown > 0 ? `Resend OTP in ${countdown}s` : "Resend OTP"}
                </Button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;









