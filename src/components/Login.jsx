import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import Swal from "sweetalert2";
import { FaEyeSlash, FaEye } from "react-icons/fa6";
import bgImage from "../assets/business-workflow.jpg"; 
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const navigate = useNavigate();

  // Check if user is already logged in
  useEffect(() => {
    const emailCookie = Cookies.get("email");
    if (emailCookie) setIsLoggedIn(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get("https://server-82.vercel.app/users");
      const users = response.data;

      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        // Save cookies
        Cookies.set("user", JSON.stringify(user), { expires: 7 });
        Cookies.set("email", email, { expires: 7 });

        Swal.fire({
          icon: "success",
          title: "Login Successful",
          text: "Redirecting...",
          showConfirmButton: false,
          timer: 1200,
        });

        setTimeout(() => {
          navigate("/dashboard");
        }, 1200);
      } else {
        setError("Invalid email or password");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="relative min-h-screen w-full ">
      <img
        src={bgImage}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute  inset-0 bg-black bg-opacity-65"></div>
      <div className="relative py-10 z-10 flex flex-col lg:flex-row items-center justify-center min-h-screen px-6 lg:px-16">
        <div className="lg:w-2/4 text-white mb-10 mr-10 lg:mb-0">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Boost Your Productivity
          </h1>
          <p className="text-lg lg:text-xl">
            Organize your tasks, stay on top of your schedule, and increase
            productivity. Login to manage your tasks efficiently and never miss
            a deadline again.
          </p>

          {isLoggedIn && (
            <button
              onClick={() => navigate("/dashboard")}
              className="mt-6 px-6 py-3 text-white bg-purple-600 rounded hover:bg-purple-700"
            >
              Dashboard
            </button>
          )}
        </div>

        {/*  Login Form */}
        <div className="lg:w-1/2 w-full max-w-sm bg-white rounded-lg p-8">
          <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
            Login
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700">
                Email
              </label>
              <input
                type="email"
                className="w-full p-3 mt-2 border border-gray-300 rounded-md"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                className="w-full p-3 mt-2 border border-gray-300 rounded-md"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <div
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-11 cursor-pointer"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </div>
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <button
              type="submit"
              className="w-full p-3 mt-4 text-white bg-purple-600 rounded hover:bg-purple-700"
            >
              Login
            </button>
          </form>

          <div className="flex justify-center space-x-2 mt-4">
            <p className="text-sm text-gray-700">Don't have an account?</p>
            <a
              href="/register"
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Register
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
