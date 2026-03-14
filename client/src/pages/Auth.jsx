import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import LanguageSwitcher from "../components/LanguageSwitcher";

export default function Auth({ isRegister }) {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("FARMER");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");

  // UX Enhancement: Simulate SMS arriving on the phone
  const [simulatedSms, setSimulatedSms] = useState(null);

  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACK_END}/auth/send-otp`,
        {
          phone,
        },
      );
      setStep(2);

      // Simulate real SMS delay
      setTimeout(() => {
        setSimulatedSms(res.data.devCode);
        setOtp(res.data.devCode); // Auto-fill for UX demonstration
      }, 1500);

      // Hide SMS notification after 6 seconds
      setTimeout(() => setSimulatedSms(null), 6000);
    } catch (err) {
      setError(err.response?.data?.msg || "Error sending OTP");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const payload = { phone, otp };
      if (isRegister) {
        payload.role = role;
      }
      if (isRegister && name) payload.name = name;

      const res = await axios.post(
        `${import.meta.env.VITE_BACK_END}/auth/verify-otp`,
        payload,
      );
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Redirect based on role
      const userRole = res.data.user.role;
      if (userRole === "FARMER") navigate("/farmer");
      else if (userRole === "CONSUMER") navigate("/consumer");
      else if (userRole === "MEESEVA_AGENT") navigate("/meeseva");
      else if (userRole === "ENTERPRISE") navigate("/enterprise");
      else if (userRole === "LOGISTICS" || userRole === "ADMIN")
        navigate("/admin");
      else navigate("/");
    } catch (err) {
      setError(err.response?.data?.msg || "Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans relative overflow-hidden">
      {/* 📱 SIMULATED SMS TOAST */}
      {simulatedSms && (
        <div className="absolute top-4 right-4 sm:top-8 sm:right-8 bg-white shadow-2xl rounded-2xl p-4 border-l-4 border-green-500 z-50 animate-bounce max-w-sm w-full mx-4 sm:mx-0 transition-all duration-500">
          <div className="flex items-start">
            <div className="flex-shrink-0 pt-1">
              <span className="text-2xl">💬</span>
            </div>
            <div className="ml-3 w-0 flex-1">
              <p className="text-sm font-bold text-gray-900">New Message</p>
              <p className="mt-1 text-sm text-gray-500">
                Your AgriConnect OTP code is{" "}
                <strong className="text-agri-dark text-lg tracking-wider">
                  {simulatedSms}
                </strong>
                . Do not share this with anyone.
              </p>
            </div>
            <div className="ml-4 flex-shrink-0 flex">
              <button
                className="bg-white rounded-md inline-flex text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                onClick={() => setSimulatedSms(null)}
              >
                <span className="sr-only">Close</span>✖
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">
        <div className="flex justify-center mb-4">
          <LanguageSwitcher />
        </div>
        <h1 className="text-4xl font-extrabold text-agri-green mb-8 text-center italic">
          AgriConnect Hub
        </h1>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          {isRegister ? "Register Account" : "Sign in to Mobile App"}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Or{" "}
          <a
            href={isRegister ? "/login" : "/register"}
            className="font-medium text-agri-green hover:text-agri-dark"
          >
            {isRegister ? "login here" : "register instead"}
          </a>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10">
        <div className="bg-white py-8 px-4 shadow-xl sm:rounded-2xl sm:px-10 border border-gray-100">
          {error && (
            <div className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded-lg flex items-center gap-2">
              ⚠️ {error}
            </div>
          )}

          {step === 1 ? (
            <form className="space-y-6" onSubmit={handleSendOtp}>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700"
                >
                  Phone Number
                </label>
                <div className="mt-1">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    maxLength="15"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-agri-green focus:border-agri-green sm:text-lg"
                    placeholder="e.g. 9876543210"
                  />
                </div>
              </div>

              {isRegister && (
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>
                  <div className="mt-1">
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-agri-green focus:border-agri-green sm:text-lg"
                      placeholder="e.g. Pittala Rakesh"
                    />
                  </div>
                </div>
              )}

              {isRegister && (
                <div>
                  <label
                    htmlFor="role"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Role (Who are you?)
                  </label>
                  <select
                    id="role"
                    name="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-1 block w-full pl-3 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-agri-green focus:border-agri-green sm:text-lg rounded-lg shadow-sm border bg-white"
                  >
                    <option value="FARMER">Farmer (Seller)</option>
                    <option value="CONSUMER">Consumer (Buyer)</option>
                    <option value="MEESEVA_AGENT">MeeSeva Agent</option>
                    <option value="ENTERPRISE">Enterprise / B2B</option>
                    <option value="LOGISTICS">Logistics / Driver</option>
                  </select>
                </div>
              )}

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-agri-green hover:bg-agri-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-agri-green transition transform hover:-translate-y-1"
                >
                  Send OTP via SMS
                </button>
              </div>
            </form>
          ) : (
            <form className="space-y-6" onSubmit={handleVerifyOtp}>
              <div>
                <label
                  htmlFor="otp"
                  className="block text-sm font-medium text-gray-700"
                >
                  Enter 4-digit OTP sent to {phone}
                </label>
                <div className="mt-1 relative">
                  <input
                    id="otp"
                    name="otp"
                    type="text"
                    required
                    maxLength="4"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="appearance-none block w-full px-3 py-4 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-2xl text-center tracking-[1em] font-mono bg-blue-50"
                    placeholder="••••"
                  />
                  {simulatedSms && (
                    <div className="absolute top-1/2 right-3 -translate-y-1/2 text-green-600 font-bold text-sm animate-pulse flex items-center gap-1">
                      <span>✓</span> Auto-filled
                    </div>
                  )}
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition transform hover:-translate-y-1"
                >
                  Verify & Login
                </button>
              </div>
              <div className="text-center mt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-sm font-bold text-gray-500 hover:text-gray-900"
                >
                  Go Back & Edit Number
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
