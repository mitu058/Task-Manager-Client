import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import Swal from "sweetalert2";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

const Registration = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;

    // Password length check
    if (password.length < 6) {
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Password should be at least 6 characters long",
        showConfirmButton: true,
      });
      return;
    }

    // Password Regex Validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

    if (!passwordRegex.test(password)) {
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Password must include uppercase, lowercase, number & special character",
        showConfirmButton: true,
      });
      return;
    }

    try {
      const res = await axios.post("https://server-82.vercel.app/user", {
        name,
        email,
        password,
      });

      console.log("User registered:", res.data);

      // Show success alert AFTER the browser saved password
      setTimeout(() => {
        Swal.fire({
          icon: "success",
          title: "Registration Successful",
          text: "Your account has been created.",
          showConfirmButton: true,
        }).then(() => {
          navigate("/");
        });
      }, 300);
    } catch (error) {
      console.log("Registration error:", error);

      setTimeout(() => {
        Swal.fire({
          title: "Error",
          text: "Registration failed. Please try again.",
          showConfirmButton: true,
        });
      }, 300);
    }
  };

  return (
    <div className="flex items-center  px-4 justify-center min-h-screen bg-gradient-to-r">
      <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-3xl font-extrabold text-center text-gray-800">
          Create an Account
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Name
            </label>
            <input
              type="text"
              name="name"
              className="w-full p-3 mt-2 border border-gray-300 rounded-md"
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              className="w-full p-3 mt-2 border border-gray-300 rounded-md"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="space-y-2 text-sm relative">
            <label className="block font-medium">Password</label>
            <input
              className="h-10 w-full rounded border px-3 py-2 text-sm"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              name="password"
              required
            />
            <div
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-8 cursor-pointer"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </div>
          </div>

          <button
            type="submit"
            className="w-full p-3 mt-4 text-white bg-purple-600 rounded hover:bg-purple-700"
          >
            Register
          </button>
        </form>

        <div className="flex justify-center space-x-2 text-center">
          <p className="text-sm text-gray-600">Already have an account?</p>
          <a
            href="/login"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
          >
            Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default Registration;
