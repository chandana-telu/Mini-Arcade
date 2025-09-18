import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff } from "react-icons/fi";

export default function Register() {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Password validation function
  const validatePassword = (password) => {
    const regex = /^(?=[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
    return regex.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsError(false);

    // Check password before sending request
    if (!validatePassword(formData.password)) {
      setMessage(
        "Password must start with a capital letter, include at least one number and one symbol."
      );
      setIsError(true);
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      setMessage(res.data.message || "Registered successfully!");
      setIsError(false);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("username", res.data.username);
        
        // Redirect to home page instead of login
        setTimeout(() => navigate("/Main"), 1000);
      } else {
        setMessage("Registration successful but no token received");
        setIsError(true);
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Error registering";
      setMessage(errorMsg);
      setIsError(true);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,102,255,0.2),transparent_70%)] z-0"></div>
      <div className="absolute inset-0 bg-grid opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#230933] via-[#430068] to-[#0866ff] animate-gradient mix-blend-overlay z-0"></div>
      <div className="relative z-10 w-full max-w-md px-8 py-10 rounded-3xl shadow-2xl bg-white/10 backdrop-blur-lg border border-white/20 hover:border-[#00d4ff]/60 transition duration-500">
        <h1 className="text-3xl font-bold text-white text-center mb-8 tracking-wide drop-shadow-lg">
          Join the Arcade
        </h1>

        <form onSubmit={handleSubmit} className="space-y-7">
          <div className="relative">
            <label className="block text-sm font-semibold text-white mb-2">Username</label>
            <span className="absolute left-3 top-11 text-[#00d4ff] text-lg">
              <FiUser />
            </span>
            <input
              type="text"
              name="username"
              placeholder="Your username"
              value={formData.username}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 placeholder-white/70 text-white border border-white/30 focus:ring-2 focus:ring-[#00d4ff] focus:border-[#00d4ff] focus:outline-none transition-all duration-300 shadow-md"
              required
            />
          </div>

          <div className="relative">
            <label className="block text-sm font-semibold text-white mb-2">Email</label>
            <span className="absolute left-3 top-11 text-[#00d4ff] text-lg">
              <FiMail />
            </span>
            <input
              type="email"
              name="email"
              placeholder="User@example.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 placeholder-white/70 text-white border border-white/30 focus:ring-2 focus:ring-[#00d4ff] focus:border-[#00d4ff] focus:outline-none transition-all duration-300 shadow-md"
              required
            />
          </div>

          <div className="relative">
            <label className="block text-sm font-semibold text-white mb-2">Password</label>
            <span className="absolute left-3 top-11 text-[#00d4ff] text-lg">
              <FiLock />
            </span>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="w-full pl-10 pr-10 py-3 rounded-xl bg-white/10 placeholder-white/70 text-white border border-white/30 focus:ring-2 focus:ring-[#00d4ff] focus:border-[#00d4ff] focus:outline-none transition-all duration-300 shadow-md"
              required
            />
            <span
              className="absolute right-3 top-11 text-[#00d4ff] text-lg cursor-pointer hover:scale-110 transition"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </span>
          </div>

          {message && (
            <p className={`text-center text-sm ${isError ? "text-red-400" : "text-green-400"}`}>
              {message}
            </p>
          )}

          <button
            type="submit"
            className="w-32 py-2 rounded-lg bg-gradient-to-r from-[#0866ff] to-[#00d4ff] text-white font-semibold text-base tracking-wide shadow-md hover:shadow-[0_0_20px_#00d4ff] transition-all duration-500 mx-auto block"
          >
            Register
          </button>
        </form>

        <p className="text-center text-white mt-6 text-sm">
          Already have an account?{" "}
          <a href="/login" className="underline font-semibold hover:text-[#00d4ff]">
            Login
          </a>
        </p>
      </div>

      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient {
            background-size: 400% 400%;
            animation: gradientShift 15s ease infinite;
          }
          .bg-grid {
            background-image: linear-gradient(to right, #00d4ff 1px, transparent 1px),
                              linear-gradient(to bottom, #00d4ff 1px, transparent 1px);
            background-size: 40px 40px;
          }
        `}
      </style>
    </div>
  );
}