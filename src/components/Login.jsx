import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import Swal from "sweetalert2";
import { FaEyeSlash, FaEye } from "react-icons/fa6";
import bgImage from "../assets/business-workflow.jpg"; // Background image

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.get("http://localhost:5000/users");
      const users = response.data;

      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        Cookies.set("user", JSON.stringify(user), { expires: 7 });
        Cookies.set("email", email, { expires: 7 });

        Swal.fire({
          icon: "success",
          title: "Login Successful",
          text: "You are being redirected...",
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
      console.error("Error fetching user data:", err);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="relative min-h-screen w-full">
      {/* Background Image */}
      <img
        src={bgImage}
        alt="Task Manager Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay to dim the background */}
      <div className="absolute inset-0 bg-black bg-opacity-65"></div>

      {/* Content: left text + right form */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center min-h-screen px-6 lg:px-16">
        {/* Left Side: Text */}
        <div className="lg:w-2/4 text-white mb-10 mr-10 lg:mb-0">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Boost Your Productivity </h1>
          <p className="text-lg lg:text-xl">
            Organize your tasks, stay on top of your schedule, and increase
            productivity. Login to manage your tasks efficiently and never miss
            a deadline again.
          </p>
        </div>

        {/* Right Side: Login Form */}
        <div className="lg:w-1/2 w-full max-w-sm bg-white rounded-lg p-8 ">
          <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
            Login
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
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

            {/* Password */}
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

            {/* Error */}
            {error && <p className="text-sm text-red-500">{error}</p>}

            {/* Button */}
            <button
              type="submit"
              className="w-full p-3 mt-4 text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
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
