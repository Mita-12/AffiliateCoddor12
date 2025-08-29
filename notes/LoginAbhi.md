import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "../components/ui/button";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "buyer" // default role
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   const { email, password, role } = formData;

  //   if (!email || !password) {
  //     setError("Please fill in all fields");
  //     return;
  //   }

  //   // Check for admin credentials
  //   if (email === "admin@gmail.com" && password === "123456789") {
  //     localStorage.setItem("isAdmin", "true");
  //     navigate("/admin");
  //     return;
  //   }

  //   setIsLoading(true);
  //   setError("");

  //   try {
  //     const response = await axios.post(
  //       "http://localhost:3000/api/login",
  //       {
  //         email,
  //         password,
  //         role
  //       },
  //       {
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //       }
  //     );

  //     console.log("Login Success:", response.data);
      
  //     // Store all user data in localStorage
  //     localStorage.setItem("token", response.data.token);
  //     localStorage.setItem("user", JSON.stringify(response.data.user));
      
  //     // Store user ID separately for easy access
  //     localStorage.setItem("userId", response.data.user.id);
  //     console.log(userId);
      
  //     // Store user role
  //     localStorage.setItem("userRole", role);

  //     // Navigate based on role
  //     if (role === "seller") {
  //       navigate(`/sellerprofile/${response.data.user.id}`);
  //     } else {
  //       navigate("/");
  //     }

  //   } catch (error) {
  //     console.error("Login Error:", error);
  //     if (error.response) {
  //       setError(error.response.data.message || "Login failed");
  //     } else if (error.request) {
  //       setError("No response from server. Please check your connection.");
  //     } else {
  //       setError("Login failed. Please try again.");
  //     }
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
const handleSubmit = async (e) => {
  e.preventDefault();
  const { email, password, role } = formData;

  if (!email || !password) {
    setError("Please fill in all fields");
    return;
  }

  // Check for admin credentials
  if (email === "admin@gmail.com" && password === "123456789") {
    localStorage.setItem("isAdmin", "true");
    navigate("/admin");
    return;
  }

  setIsLoading(true);
  setError("");

  try {
    const response = await axios.post(
      "http://localhost:3000/api/login",
      {
        email,
        password,
        role
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Login Success:", response.data);
    
    // Store all user data in localStorage
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));
    
    // Store user ID separately for easy access
    const userId = response.data.user.id; // Define userId here
    localStorage.setItem("userId", userId);
    console.log(userId); // Now this will work
    
    // Store user role
    localStorage.setItem("userRole", role);

    // Navigate based on role
    if (role === "seller") {
      navigate(`/sellerprofile/${userId}`);
    } else {
      navigate("/");
    }

  } catch (error) {
    console.error("Login Error:", error);
    if (error.response) {
      setError(error.response.data.message || "Login failed");
    } else if (error.request) {
      setError("No response from server. Please check your connection.");
    } else {
      setError("Login failed. Please try again.");
    }
  } finally {
    setIsLoading(false);
  }
};
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Login to Your Account
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label
                htmlFor="remember-me"
                className="ml-2 block text-sm text-gray-900"
              >
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a
                href="/forgot-password"
                className="font-medium text-blue-600 hover:text-blue-500"
              >
                Forgot password?
              </a>
            </div>
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Logging in..." : "Login"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <a
              href="/signup"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;