// GovAssistance.jsx (Corrected: No Changes Needed, Already Public-Facing)

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FireIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/solid";
import Header from "./Header";

/* ================================
   FOOTER COMPONENT
================================ */
const AppFooter = () => (
  <footer className="bg-green-900 text-white mt-auto">
    <div className="max-w-7xl mx-auto py-6 px-6 sm:px-8 lg:px-10 text-center text-sm border-t border-green-800">
      <p>
        &copy; {new Date().getFullYear()} Government Farmer Assistance Portal.
        All rights reserved.
      </p>
      <p className="mt-1 text-green-300">
        Secure Data Protocol — For Government Use Only.
      </p>
    </div>
  </footer>
);

/* ================================
   MAIN COMPONENT
================================ */
const GovAssistance = () => {
  const navigate = useNavigate();

  // Form states
  const [village, setVillage] = useState("");
  const [disasterType, setDisasterType] = useState("");
  const [severity, setSeverity] = useState("Medium");

  // API states
  const [triggerResponse, setTriggerResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleTrigger = async (e) => {
    e.preventDefault();
    setLoading(true);
    setTriggerResponse(null);

    const payload = { village, disasterType, severity };

    try {
      const res = await fetch("http://localhost:3001/api/emergency-trigger", {
        method: "POST",
        // ONLY Content-Type header is used—NO Authorization header, keeping it public.
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Server Error (${res.status}): ${errText}`);
      }

      const data = await res.json();
      setTriggerResponse({ success: true, ...data });
    } catch (err) {
      console.error("Emergency Trigger Error:", err);
      setTriggerResponse({
        success: false,
        message:
          err.message || "Something went wrong while triggering emergency.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-green-700 transition duration-200 shadow-sm bg-white";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";
  const emergencyColor = "red-700";

  return (
    <div className="flex flex-col min-h-screen bg-green-100">
      <Header />

      {/* Main Section */}
      <main className="flex-grow p-8 flex justify-center items-center">
        <div className="w-full max-w-lg mx-auto space-y-6">
          {/* --- Emergency Form --- */}
          <div
            className={`rounded-xl shadow-2xl overflow-hidden p-10 border-t-8 border-${emergencyColor}`}
          >
            <div className="text-center mb-8">
              <FireIcon
                className={`h-12 w-12 text-${emergencyColor} mx-auto mb-3 animate-pulse`}
              />
              <h2
                className={`text-3xl font-extrabold text-${emergencyColor} tracking-tight`}
              >
                Emergency Protocol Activation
              </h2>
              <p className="text-gray-600 mt-2 text-md">
                Instantly trigger data sharing for disaster relief coordination.
              </p>
            </div>

            <form onSubmit={handleTrigger} className="space-y-6">
              <div>
                <label htmlFor="village" className={labelClass}>
                  Affected Village Name
                </label>
                <input
                  id="village"
                  type="text"
                  placeholder="e.g., Shendurjane or Kumtha"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="disasterType" className={labelClass}>
                  Disaster Type
                </label>
                <select
                  id="disasterType"
                  value={disasterType}
                  onChange={(e) => setDisasterType(e.target.value)}
                  required
                  className={inputClass}
                >
                  <option value="">Select Disaster Type...</option>
                  <option value="Flood">Flood</option>
                  <option value="Earthquake">Earthquake</option>
                  <option value="Tsunami">Tsunami</option>
                  <option value="Cyclone">Cyclone</option>
                </select>
              </div>

              <div>
                <label htmlFor="severity" className={labelClass}>
                  Severity
                </label>
                <select
                  id="severity"
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                  className={inputClass}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>

              {/* --- Emergency Trigger Button --- */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-100/95 text-red-600 font-extrabold uppercase py-3 rounded-lg shadow-2xl 
                           hover:bg-red-700 hover:text-white 
                           focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-70 
                           transition duration-200 disabled:bg-red-400 disabled:shadow-none tracking-wider"
              >
                {loading ? "SENDING ALERT..." : "ACTIVATE EMERGENCY PROTOCOL"}
              </button>
            </form>
</div>
{/* --- Response Section --- */}
{triggerResponse && (
  <div
    className={`mt-8 p-5 rounded-xl border-l-4 ${
      triggerResponse.success
        ? "bg-green-50 border-green-700"
        : "bg-red-50 border-red-700"
    }`}
  >
    <h3 className="font-bold text-xl text-gray-800 mb-2 flex items-center">
      {triggerResponse.success ? (
        <CheckCircleIcon className="h-6 w-6 text-green-700 mr-2" />
      ) : (
        <XCircleIcon className="h-6 w-6 text-red-700 mr-2" />
      )}
      {triggerResponse.success ? "Action Successful!" : "Action Failed!"}
    </h3>

    <p className="text-gray-700 text-sm pl-8">
      {triggerResponse.success ? (
        <>
          Trigger activated for{" "}
          <strong>{triggerResponse.village || village}</strong> (
          {triggerResponse.disasterType || disasterType},{" "}
          {triggerResponse.severity || severity}).{" "}
          {triggerResponse.message || "Emergency alerts sent successfully."}
        </>
      ) : (
        <>Error: {triggerResponse.message}</>
      )}
    </p>
  </div>
)}

          {/* --- Dashboard Redirect --- */}
          <div className="w-full bg-white p-6 rounded-xl shadow-xl border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
              <ArrowRightIcon className="h-5 w-5 text-green-700 mr-2" />
              Assistance Dashboard
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Access government schemes, claim tracking, and relief records.
            </p>
            <button
              onClick={() => navigate("/assistance-dashboard")}
              className="w-full bg-green-700 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50 transition duration-200 flex items-center justify-center"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </main>

      <AppFooter />
    </div>
  );
};

export default GovAssistance;