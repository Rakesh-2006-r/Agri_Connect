import React, { useState } from "react";

const EnterpriseDashboard = () => {
  const [bids, setBids] = useState({ wheat: 24.5, mangoes: 110.0 });
  const [activeTab, setActiveTab] = useState("LIVE");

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
        <div className="bg-white px-6 py-3 rounded-xl shadow-sm border-l-4 border-agri-green flex items-center gap-4 hover:shadow-md transition">
          <span className="text-gray-400 font-bold text-xs tracking-wider">
            LIVE MARKET DEMAND
          </span>
          <span className="text-agri-dark font-black text-lg animate-pulse">
            +12% Wheat (Local)
          </span>
        </div>
      </div>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Analytics Chart Area */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 p-8 flex flex-col hover:shadow-lg transition">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-2xl">📈</span> 7-Day Price Forecasting
            </h2>
            <select className="border-2 border-gray-100 rounded-lg p-2 font-bold text-sm text-gray-600 bg-gray-50 focus:outline-none focus:border-agri-green">
              <option>Tomatoes (Andhra Region)</option>
              <option>Sona Masoori Rice</option>
            </select>
          </div>

          {/* Mock Chart Area */}
          <div className="flex-1 min-h-[300px] border-b-2 border-l-2 border-gray-100 relative group">
            <svg
              viewBox="0 0 100 50"
              preserveAspectRatio="none"
              className="w-full h-full text-agri-green/10 stroke-agri-green pt-4"
            >
              <path
                d="M0 45 L10 40 L20 42 L30 35 L40 38 L50 25 L60 20 L70 22 L80 15 L90 5 L100 10"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition duration-300">
              Projected Shortage: ₹42/kg
            </div>
          </div>

          <div className="flex justify-between mt-6 text-sm font-bold text-gray-400">
            <span>MON</span>
            <span>TUE</span>
            <span>WED</span>
            <span className="text-agri-green">THU (Today)</span>
            <span>FRI</span>
            <span>SAT</span>
            <span>SUN</span>
          </div>
        </div>

        {/* Side Panel: Contract Match */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col overflow-hidden hover:shadow-lg transition">
          <div className="bg-gradient-to-br from-agri-green to-agri-dark p-6 text-white">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span>🤝</span> Smart Contract Match
            </h3>
            <p className="text-sm opacity-90 mt-2 font-medium">
              AI found 3 active farmer collectives matching your supply chain
              demand.
            </p>
          </div>

          <div className="p-6 flex-1 flex flex-col gap-4 overflow-y-auto w-full">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                onClick={() =>
                  alert(
                    `Escrow Proposal intent sent to Farmer Group ${String.fromCharCode(64 + i)}!`,
                  )
                }
                className="border-2 border-gray-100 rounded-2xl p-5 flex flex-col gap-3 hover:border-agri-green hover:bg-green-50/50 transition cursor-pointer group"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900 text-lg">
                    Group {String.fromCharCode(64 + i)}
                  </span>
                  <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full font-black border border-green-200">
                    {98 - i * 2}% Match
                  </span>
                </div>
                <div className="text-sm text-gray-600 flex justify-between font-medium">
                  <span className="flex items-center gap-1">
                    🌾 5,000 Kg Tomatoes
                  </span>
                  <span className="font-bold text-gray-900">₹40/kg</span>
                </div>
                <div className="mt-2 text-agri-green text-sm font-bold group-hover:underline">
                  Propose Escrow Terms →
                </div>
              </div>
            ))}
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
