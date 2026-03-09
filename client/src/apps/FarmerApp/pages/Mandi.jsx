import { TrendingUp, MapPin, Calendar, Search, Filter } from "lucide-react";

export default function Mandi() {
  const mandiData = [
    {
      crop: "Wheat",
      variety: "DARA",
      market: "Hyderabad",
      range: "₹2200 - ₹2450",
      avg: "2325",
      isUp: true,
    },
    {
      crop: "Rice",
      variety: "COMMON",
      market: "Warangal",
      range: "₹1900 - ₹2100",
      avg: "2000",
      isUp: true,
    },
    {
      crop: "Cotton",
      variety: "LONG STAPLE",
      market: "Warangal",
      range: "₹8500 - ₹10500",
      avg: "10000",
      isUp: true,
    },
    {
      crop: "Red Chilli",
      variety: "TEJA",
      market: "Warangal",
      range: "₹18000 - ₹22000",
      avg: "20000",
      isUp: true,
    },
    {
      crop: "Cotton",
      variety: "MEDIUM STAPLE",
      market: "Nizamabad",
      range: "₹6500 - ₹7200",
      avg: "6850",
      isUp: true,
    },
    {
      crop: "Turmeric",
      variety: "FINGER",
      market: "Nizamabad",
      range: "₹7000 - ₹8500",
      avg: "7800",
      isUp: true,
    },
    {
      crop: "Onion",
      variety: "RED",
      market: "Hyderabad",
      range: "₹1200 - ₹1500",
      avg: "1350",
      isUp: true,
    },
    {
      crop: "Maize",
      variety: "HYBRID",
      market: "Khammam",
      range: "₹1800 - ₹2200",
      avg: "2000",
      isUp: true,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 text-gray-900">
      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +2.4%
            </span>
          </div>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
            Top Gainer
          </div>
          <div className="text-xl font-black">Red Chilli</div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-blue-500" />
            </div>
          </div>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
            Best Market
          </div>
          <div className="text-xl font-black">Warangal</div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-purple-500" />
            </div>
          </div>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
            Last Updated
          </div>
          <div className="text-xl font-black">6 Mar 2026</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by District / Market (e.g. Warangal)"
            className="w-full bg-white border border-gray-200 rounded-2xl py-3.5 pl-12 pr-4 font-medium text-gray-700 outline-none focus:border-agri-green focus:ring-2 focus:ring-agri-green/20 transition-all shadow-sm"
          />
        </div>
        <div className="relative">
          <Filter className="w-4 h-4 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <select className="appearance-none bg-white border border-gray-200 rounded-2xl py-3.5 pl-10 pr-12 font-bold text-gray-700 outline-none cursor-pointer hover:border-gray-300 shadow-sm transition-colors">
            <option>All Crops</option>
            <option>Wheat</option>
            <option>Rice</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
            <svg
              className="fill-current h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
            >
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-widest w-1/4">
                  Crop & Variety
                </th>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-widest w-1/4">
                  Market (Mandi)
                </th>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-widest text-center w-1/4">
                  Price Range
                </th>
                <th className="py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-widest text-right w-1/4">
                  Avg Price
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mandiData.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-bold text-gray-900">{row.crop}</div>
                    <div className="text-xs text-gray-500 font-medium uppercase">
                      {row.variety}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <MapPin className="w-3 h-3 text-agri-green" />{" "}
                      {row.market}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="inline-block bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1 rounded-full tracking-wider">
                      {row.range}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="font-black text-lg text-agri-green text-right flex flex-col items-end">
                      ₹{row.avg}
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block -mt-1">
                        Per Quintal
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bar Chart section */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center gap-2 mb-8">
          <TrendingUp className="w-5 h-5 text-agri-green" />
          <h3 className="font-bold text-gray-900">
            Price Trend: Wheat (Hyderabad)
          </h3>
        </div>

        <div className="h-48 flex items-end justify-between px-2 gap-2 mt-4 relative">
          <div className="w-full flex justify-between absolute bottom-0"></div>
          {/* Simulated chart bars */}
          <div className="w-12 bg-agri-green/30 rounded-t-lg h-[30%] relative group">
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-400">
              MON
            </span>
          </div>
          <div className="w-12 bg-agri-green/40 rounded-t-lg h-[45%] relative group">
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-400">
              TUE
            </span>
          </div>
          <div className="w-12 bg-agri-green/30 rounded-t-lg h-[35%] relative group">
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-400">
              WED
            </span>
          </div>
          <div className="w-12 bg-agri-green/40 rounded-t-lg h-[50%] relative group">
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-400">
              THU
            </span>
          </div>
          <div className="w-12 bg-agri-green/40 rounded-t-lg h-[45%] relative group">
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-400">
              FRI
            </span>
          </div>
          <div className="w-12 bg-agri-green/50 rounded-t-lg h-[55%] relative group">
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-400">
              SAT
            </span>
          </div>
          <div className="w-12 bg-agri-green rounded-t-lg h-[60%] relative shadow-[0_4px_15px_rgba(0,177,79,0.3)]">
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-400">
              SUN
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
