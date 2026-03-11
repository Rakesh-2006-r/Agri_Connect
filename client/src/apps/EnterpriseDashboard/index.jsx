import React, { useState, useEffect } from "react";
import ProfileDropdown from "../../components/ProfileDropdown";
import { MapPin, TrendingUp, RefreshCw } from "lucide-react";

const statePrices = {
  Telangana: [
    { crop: "Cotton", market: "Warangal", price: "₹7,200/q" },
    { crop: "Rice", market: "Nizamabad", price: "₹2,100/q" },
    { crop: "Maize", market: "Khammam", price: "₹2,300/q" },
    { crop: "Chilli", market: "Khammam", price: "₹18,500/q" },
    { crop: "Turmeric", market: "Nizamabad", price: "₹7,800/q" },
    { crop: "Groundnut", market: "Mahabubnagar", price: "₹6,000/q" },
  ],
  "Andhra Pradesh": [
    { crop: "Rice", market: "Guntur", price: "₹2,050/q" },
    { crop: "Chilli", market: "Guntur", price: "₹22,000/q" },
    { crop: "Mango", market: "Vijayawada", price: "₹4,500/q" },
    { crop: "Cotton", market: "Kurnool", price: "₹7,000/q" },
    { crop: "Tobacco", market: "Prakasam", price: "₹14,000/q" },
    { crop: "Turmeric", market: "Duggirala", price: "₹7,600/q" },
  ],
  Maharashtra: [
    { crop: "Onion", market: "Lasalgaon", price: "₹1,800/q" },
    { crop: "Soybean", market: "Latur", price: "₹4,800/q" },
    { crop: "Cotton", market: "Amravati", price: "₹7,100/q" },
    { crop: "Turmeric", market: "Sangli", price: "₹8,000/q" },
    { crop: "Pomegranate", market: "Nashik", price: "₹12,000/q" },
    { crop: "Sugarcane", market: "Pune", price: "₹380/q" },
  ],
  Punjab: [
    { crop: "Wheat", market: "Ludhiana", price: "₹2,600/q" },
    { crop: "Rice (Basmati)", market: "Amritsar", price: "₹3,200/q" },
    { crop: "Mustard", market: "Bhatinda", price: "₹5,200/q" },
    { crop: "Cotton", market: "Mansa", price: "₹6,900/q" },
    { crop: "Potato", market: "Jalandhar", price: "₹1,400/q" },
    { crop: "Maize", market: "Hoshiarpur", price: "₹2,100/q" },
  ],
  "Uttar Pradesh": [
    { crop: "Sugarcane", market: "Muzaffarnagar", price: "₹360/q" },
    { crop: "Wheat", market: "Agra", price: "₹2,400/q" },
    { crop: "Potato", market: "Kanpur", price: "₹1,200/q" },
    { crop: "Mustard", market: "Aligarh", price: "₹5,100/q" },
    { crop: "Mango", market: "Lucknow", price: "₹4,000/q" },
    { crop: "Rice", market: "Varanasi", price: "₹2,000/q" },
  ],
  Gujarat: [
    { crop: "Groundnut", market: "Rajkot", price: "₹6,200/q" },
    { crop: "Cotton", market: "Ahmedabad", price: "₹7,400/q" },
    { crop: "Cumin", market: "Unjha", price: "₹24,000/q" },
    { crop: "Castor Seed", market: "Mehsana", price: "₹5,800/q" },
    { crop: "Sesame", market: "Amreli", price: "₹11,000/q" },
    { crop: "Onion", market: "Bhavnagar", price: "₹1,900/q" },
  ],
};

const EnterpriseDashboard = () => {
  const [bids, setBids] = useState({ wheat: 24.5, mangoes: 110.0 });
  const [activeTab, setActiveTab] = useState("LIVE");

  const [reqCrop, setReqCrop] = useState("");
  const [reqQty, setReqQty] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const [activeReqs, setActiveReqs] = useState([]);

  const [selectedState, setSelectedState] = useState("Telangana");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchActiveReqs = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BACK_END}/requirements`);
      if (res.ok) {
        const data = await res.json();
        setActiveReqs(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchActiveReqs();
    // Poll every 10 seconds for real-time vibe
    const interval = setInterval(fetchActiveReqs, 10000);
    return () => clearInterval(interval);
  }, []);

  const handlePostRequirement = async (e) => {
    e.preventDefault();
    if (!reqCrop || !reqQty) return;
    setIsPosting(true);
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const enterpriseName = user.name || "Enterprise Corp";

      const res = await fetch(`${import.meta.env.VITE_BACK_END}/requirements`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cropName: reqCrop,
          quantity: Number(reqQty),
          enterpriseName,
        }),
      });
      if (res.ok) {
        alert(
          "Success! Your crop requirement has been securely broadcasted to all active farmers on the platform.",
        );
        setReqCrop("");
        setReqQty("");
      } else {
        alert("Failed to post requirement.");
      }
    } catch (error) {
      console.error(error);
      alert("Error connecting to server.");
    } finally {
      setIsPosting(false);
      fetchActiveReqs();
    }
  };

  const handleBid = (crop, currentBid) => {
    const newBid = parseFloat((currentBid + 1.5).toFixed(2));
    setBids({ ...bids, [crop]: newBid });
    alert(`Successfully placed bid of ₹${newBid} for ${crop}!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center font-sans">
      <div className="w-full max-w-7xl mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Enterprise Procurement Hub
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            AI-Driven Bulk Purchasing & Contract Farming Dashboard
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-white px-6 py-3 rounded-xl shadow-sm border-l-4 border-agri-green flex items-center gap-4 hover:shadow-md transition hidden sm:flex">
            <span className="text-gray-400 font-bold text-xs tracking-wider">
              LIVE MARKET DEMAND
            </span>
            <span className="text-agri-dark font-black text-lg animate-pulse">
              +12% Wheat (Local)
            </span>
          </div>
          <ProfileDropdown />
        </div>
      </div>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Analytics Chart Area -> Replaced with Live Crop Prices */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 p-8 flex flex-col hover:shadow-lg transition">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-2xl">🌍</span> Live India Market Prices
            </h2>
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  setIsRefreshing(true);
                  setTimeout(() => setIsRefreshing(false), 1000);
                }}
                className="text-gray-400 hover:text-agri-green transition"
              >
                <RefreshCw
                  className={`w-5 h-5 ${isRefreshing ? "animate-spin text-agri-green" : ""}`}
                />
              </button>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="border-2 border-gray-100 rounded-lg p-2 font-bold text-sm text-gray-800 bg-gray-50 focus:outline-none focus:border-agri-green cursor-pointer"
              >
                {Object.keys(statePrices).map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {statePrices[selectedState].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 border border-gray-100 rounded-2xl p-5 flex flex-col hover:border-agri-green/50 hover:bg-green-50/30 transition group shadow-sm"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="font-black text-gray-900 text-lg">
                      {item.crop}
                    </span>
                    <span className="text-agri-green font-black text-xl">
                      {item.price}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5 text-gray-500 text-sm font-medium">
                      <MapPin className="w-4 h-4 text-blue-500" />
                      {item.market} APMC
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-green-700 bg-green-100 px-2 py-1 rounded-md border border-green-200 uppercase tracking-widest">
                      <TrendingUp className="w-3 h-3" /> Live
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between items-center bg-blue-50/50 p-4 rounded-xl border border-blue-100">
              <p className="text-xs font-bold text-blue-800 flex items-center gap-2">
                <span className="animate-pulse">📡</span> Live connection to
                APMC Mandis
              </p>
              <span className="text-xs text-gray-500 font-medium">
                Last updated: Just now
              </span>
            </div>
          </div>
        </div>

        {/* Side Panel: Contract Match */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col overflow-hidden hover:shadow-lg transition">
          <div className="bg-gradient-to-br from-agri-green to-agri-dark p-6 text-white">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span>🤝</span> Smart Contract Match
            </h3>
            <p className="text-sm opacity-90 mt-2 font-medium">
              Live responses to your crop requirements from verified farmers.
            </p>
          </div>

          <div className="p-6 flex-1 flex flex-col gap-4 overflow-y-auto w-full max-h-[500px]">
            {activeReqs.length === 0 ? (
              <div className="text-center text-gray-500 py-8 font-bold">
                No active requirements. Broadcast one below!
              </div>
            ) : (
              activeReqs.map((req) => (
                <div
                  key={req._id}
                  className="border border-gray-100 rounded-2xl p-5 flex flex-col gap-3"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-black text-gray-900 text-lg">
                      {req.cropName}
                    </span>
                    <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-bold">
                      {req.quantity} Kg Needed
                    </span>
                  </div>

                  {req.responses && req.responses.length > 0 ? (
                    req.responses.map((resp, idx) => (
                      <div
                        key={idx}
                        className="bg-green-50/50 border border-green-200 rounded-xl p-4 mt-2"
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-gray-800 text-sm">
                            {resp.farmerName}
                          </span>
                          <span className="text-[10px] text-green-700 font-bold bg-green-100 px-2 py-0.5 rounded-md border border-green-200 uppercase">
                            Match Found
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 mb-3 font-medium">
                          Phone: {resp.farmerPhone}
                        </p>
                        <button
                          onClick={() =>
                            alert(
                              `Escrow Proposal intent sent to ${resp.farmerName} for ${req.cropName}!`,
                            )
                          }
                          className="w-full bg-agri-green/10 text-agri-dark font-bold text-xs py-2 rounded-lg hover:bg-agri-green hover:text-white transition"
                        >
                          Initiate Contract & Escrow
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-gray-400 font-medium bg-gray-50 rounded-lg p-3 text-center border border-dashed border-gray-200">
                      Waiting for farmer responses...
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Broadcast Requirement via Form */}
      <div className="w-full max-w-7xl bg-white rounded-3xl shadow-sm border border-gray-100 mt-8 overflow-hidden p-8">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-2">
              <span className="text-3xl">📡</span> Broadcast Requirements
            </h2>
            <p className="text-gray-500 font-medium leading-relaxed">
              Instantly notify all verified farmers on the AgriConnect platform
              about your specific bulk crop needs. Our AI will automatically
              suggest your requirement to farmers with matching yields.
            </p>
          </div>
          <div className="flex-1 bg-gray-50 rounded-2xl p-6 border border-gray-100 shadow-inner w-full">
            <form
              onSubmit={handlePostRequirement}
              className="flex flex-col gap-4"
            >
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Required Crop
                </label>
                <input
                  type="text"
                  value={reqCrop}
                  onChange={(e) => setReqCrop(e.target.value)}
                  placeholder="e.g. Sona Masoori Rice, Tomatoes"
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-agri-green focus:ring-1 focus:ring-agri-green outline-none font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Total Quantity (Kg)
                </label>
                <input
                  type="number"
                  value={reqQty}
                  onChange={(e) => setReqQty(e.target.value)}
                  placeholder="e.g. 5000"
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-agri-green focus:ring-1 focus:ring-agri-green outline-none font-medium"
                />
              </div>
              <button
                type="submit"
                disabled={isPosting} // Add disabled logic
                className={`w-full py-3 rounded-xl font-bold text-white transition shadow-md flex justify-center items-center gap-2 ${isPosting ? "bg-gray-400" : "bg-agri-green hover:bg-agri-dark hover:-translate-y-0.5"}`}
              >
                {isPosting ? "Broadcasting..." : "Broadcast to Farmers"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bulk Procurement Table */}
      <div className="w-full max-w-7xl bg-white rounded-3xl shadow-sm border border-gray-100 mt-8 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-50/50">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <span>⚖️</span> Live Bulk Auctions
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("LIVE")}
              className={`px-6 py-2 rounded-xl font-bold text-sm transition ${activeTab === "LIVE" ? "bg-red-100 text-red-700 shadow-sm border border-red-200 animate-pulse" : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"}`}
            >
              • LIVE NOW
            </button>
            <button
              onClick={() => setActiveTab("UPCOMING")}
              className={`px-6 py-2 rounded-xl font-bold text-sm transition ${activeTab === "UPCOMING" ? "bg-gray-900 text-white" : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"}`}
            >
              UPCOMING
            </button>
          </div>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm border-b-2 border-gray-100">
                <th className="p-6 font-bold uppercase tracking-wider">
                  Crop & Origin Region
                </th>
                <th className="p-6 font-bold uppercase tracking-wider text-right">
                  Supply Volume
                </th>
                <th className="p-6 font-bold uppercase tracking-wider text-right">
                  Current Bid
                </th>
                <th className="p-6 font-bold uppercase tracking-wider text-right">
                  Time Remaining
                </th>
                <th className="p-6 font-bold uppercase tracking-wider text-center">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {activeTab === "LIVE" && (
                <>
                  <tr className="hover:bg-gray-50 transition group">
                    <td className="p-6">
                      <div className="font-bold text-gray-900 text-lg">
                        A1 Grade Wheat
                      </div>
                      <div className="text-gray-500 text-sm mt-1 font-medium">
                        Punjab Collective (12 Farmers)
                      </div>
                    </td>
                    <td className="p-6 text-right font-mono font-bold text-gray-700 text-lg">
                      12,000 Kg
                    </td>
                    <td className="p-6 text-right font-black text-agri-green text-xl">
                      ₹{bids.wheat.toFixed(2)}
                    </td>
                    <td className="p-6 text-right text-red-600 font-mono font-bold text-lg">
                      02:14:59
                    </td>
                    <td className="p-6 text-center">
                      <button
                        onClick={() => handleBid("wheat", bids.wheat)}
                        className="bg-gray-900 text-white px-6 py-3 rounded-xl shadow font-bold hover:bg-agri-green hover:shadow-lg transition transform group-hover:scale-105"
                      >
                        Outbid (+₹1.5)
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition group">
                    <td className="p-6">
                      <div className="font-bold text-gray-900 text-lg">
                        Organic Mangoes
                      </div>
                      <div className="text-gray-500 text-sm mt-1 font-medium">
                        Ratnagiri Export Hub
                      </div>
                    </td>
                    <td className="p-6 text-right font-mono font-bold text-gray-700 text-lg">
                      3,500 Kg
                    </td>
                    <td className="p-6 text-right font-black text-agri-green text-xl">
                      ₹{bids.mangoes.toFixed(2)}
                    </td>
                    <td className="p-6 text-right text-orange-500 font-mono font-bold text-lg">
                      00:08:22
                    </td>
                    <td className="p-6 text-center">
                      <button
                        onClick={() => handleBid("mangoes", bids.mangoes)}
                        className="bg-gray-900 text-white px-6 py-3 rounded-xl shadow font-bold hover:bg-agri-green hover:shadow-lg transition transform group-hover:scale-105"
                      >
                        Outbid (+₹1.5)
                      </button>
                    </td>
                  </tr>
                </>
              )}
              {activeTab === "UPCOMING" && (
                <tr>
                  <td
                    colSpan="5"
                    className="p-12 text-center text-gray-500 font-bold text-lg bg-gray-50"
                  >
                    No upcoming auctions today. Check back tomorrow!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EnterpriseDashboard;
