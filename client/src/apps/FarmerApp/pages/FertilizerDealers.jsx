import React, { useState } from "react";
import {
  MapPin,
  Search,
  Phone,
  Key,
  FileText,
  Navigation,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function FertilizerDealers() {
  const [selectedState, setSelectedState] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const dealers = [
    {
      id: 1,
      name: "IFFCO eBazar Center",
      state: "Delhi",
      city: "Bawana",
      address: "Main Market, Sector 1, Bawana",
      contact: "011-23451234",
      type: "Cooperative / IFFCO",
    },
    {
      id: 2,
      name: "Agri input Dealer - KRIBHCO",
      state: "Telangana",
      city: "Karimnagar",
      address: "Agricultural Market Yard, Karimnagar",
      contact: "0878-2233445",
      type: "Govt Authorized",
    },
    {
      id: 3,
      name: "Coromandel Gromor Center",
      state: "Andhra Pradesh",
      city: "Rajahmundry",
      address: "Danavaipeta Main Road",
      contact: "0883-2425678",
      type: "Authorized Dealership",
    },
    {
      id: 4,
      name: "RCF Authorized Dealer",
      state: "Maharashtra",
      city: "Aurangabad",
      address: "Jalna Road, Cidco",
      contact: "0240-2345678",
      type: "Govt Authorized",
    },
    {
      id: 5,
      name: "Zuari Farm Hub",
      state: "Karnataka",
      city: "Mysuru",
      address: "APMC Yard, Bandipalya",
      contact: "0821-2456789",
      type: "Authorized Dealership",
    },
    {
      id: 6,
      name: "NFL Kisan Suvidha Kendra",
      state: "Punjab",
      city: "Jalandhar",
      address: "Nakodar Road, Jalandhar",
      contact: "0181-2234567",
      type: "National Fertilizer Ltd.",
    },
    {
      id: 7,
      name: "GSFC Agro Center",
      state: "Gujarat",
      city: "Surat",
      address: "Udhna Magdalla Road",
      contact: "0261-2345678",
      type: "State Govt Enterprise",
    },
    {
      id: 8,
      name: "Hafed Fertilizer Outlet",
      state: "Haryana",
      city: "Rohtak",
      address: "Delhi Road, Rohtak",
      contact: "01262-245678",
      type: "Govt Authorized",
    },
  ];

  const states = [
    "All",
    "Delhi",
    "Telangana",
    "Andhra Pradesh",
    "Maharashtra",
    "Karnataka",
    "Punjab",
    "Gujarat",
    "Haryana",
  ];

  const filteredDealers = dealers.filter((dealer) => {
    const matchesState = selectedState === "All" || dealer.state === selectedState;
    const matchesSearch =
      dealer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dealer.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesState && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="mb-8 border-b border-gray-100 pb-6">
        <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
          <Key className="w-8 h-8 text-yellow-600" />
          Fertilizer Dealers (India)
        </h1>
        <p className="text-gray-500 font-medium mt-2 max-w-3xl">
          Purchase high-quality, government-certified standard fertilizers from
          authorized dealers. Avoid counterfeit products and ensure optimal
          nutrient delivery to your crops.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by center name or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-500/20 focus:border-yellow-500 outline-none transition-all"
              />
            </div>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-500/20 focus:border-yellow-500 outline-none font-medium min-w-[150px]"
            >
              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDealers.length > 0 ? (
              filteredDealers.map((dealer) => (
                <div
                  key={dealer.id}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-yellow-300 transition-colors group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-yellow-50 text-yellow-700 text-xs font-bold px-2.5 py-1 rounded-md">
                      {dealer.type}
                    </span>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      {dealer.state}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-yellow-600 transition-colors">
                    {dealer.name}
                  </h3>
                  <p className="text-sm text-gray-600 flex items-start gap-1.5 mb-2 mt-3">
                    <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                    <span>
                      {dealer.address}, {dealer.city}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600 flex items-center gap-1.5 font-medium">
                    <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{dealer.contact}</span>
                  </p>
                  <div className="mt-4 pt-4 border-t border-gray-50">
                    <button className="text-yellow-600 text-sm font-bold flex items-center gap-1 hover:text-yellow-700">
                      <Navigation className="w-4 h-4" /> Get Directions
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-2xl border border-gray-100">
                <Key className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                <p className="font-medium">No dealers found for your search.</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-yellow-50 border border-yellow-100 rounded-3xl p-6">
            <h3 className="font-black text-yellow-900 text-lg flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5" /> Requirements for Purchasing
            </h3>
            <p className="text-sm text-yellow-800 mb-4 leading-relaxed">
              When buying agricultural inputs, especially subsidized fertilizers,
              you need the following items:
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-yellow-800">
                <div className="bg-white text-yellow-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  1
                </div>
                <span>
                  <strong>Aadhaar Card:</strong> Required for PoS (Point of Sale)
                  machine biometric verification to release the subsidy.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-yellow-800">
                <div className="bg-white text-yellow-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  2
                </div>
                <span>
                  <strong>Land Passbook:</strong> Dealer might request this or
                  Kisan Credit Card (KCC) to confirm cultivable land area.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-yellow-800">
                <div className="bg-white text-yellow-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  3
                </div>
                <span>
                  <strong>Receipt:</strong> ALWAYS collect a printed receipt
                  generated from the PoS machine by the dealer.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-yellow-800">
                <div className="bg-white text-yellow-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  4
                </div>
                <span>
                  <strong>Check Maximum Retail Price (MRP):</strong> Never pay more
                  than the printed price on the bag. Subsidy is already
                  deducted.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-gray-200 shadow-sm rounded-3xl p-6 text-center">
            <h3 className="font-bold text-gray-900 mb-2">
              Confused About Fertilizer Spacing?
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Ask our AI assistant about correct NPK ratios, urea top-dressing,
              or micro-nutrient requirements.
            </p>
            <Link
              to="/farmer/ai/crop-guidance"
              className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-black transition-colors flex justify-center items-center gap-2"
            >
              Ask AI Assistant
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
