import { useState, useEffect } from "react";
import { TrendingUp, ArrowRight, MapPin, Plus, Camera, X } from "lucide-react";

export default function SmartSelling() {
  const reqs = [
    {
      crop: "Cotton",
      buyer: "Reliance Agri-Retail",
      industryRate: "10500",
      marketRate: "9800",
      profit: "+7.1%",
      requirement: "5000 quintals",
      location: "Warangal Warehouse A",
    },
    {
      crop: "Red Chilli",
      buyer: "ITC Agri Business",
      industryRate: "21500",
      marketRate: "20200",
      profit: "+6.4%",
      requirement: "2000 quintals",
      location: "Guntur Market Yard",
    },
  ];

  const [myCrops, setMyCrops] = useState(() => {
    const saved = localStorage.getItem("marketCrops");
    if (saved) return JSON.parse(saved);
    return [];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCrop, setNewCrop] = useState({
    name: "",
    quantity: "",
    price: "",
    type: "Grains",
    image: null,
    emoji: "🌱",
  });

  useEffect(() => {
    localStorage.setItem("marketCrops", JSON.stringify(myCrops));
  }, [myCrops]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewCrop({ ...newCrop, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleListCrop = () => {
    if (!newCrop.name || !newCrop.quantity || !newCrop.price) {
      alert("Please fill out all fields!");
      return;
    }

    setMyCrops([
      { id: Date.now(), farmer: "Farmer (You)", distance: "0km", ...newCrop },
      ...myCrops,
    ]);

    alert(`${newCrop.name} successfully listed on the consumer marketplace!`);
    setIsModalOpen(false);
    setNewCrop({
      name: "",
      quantity: "",
      price: "",
      type: "Grains",
      image: null,
      emoji: "🌱",
    });
  };

  return (
    <div className="w-full min-h-screen bg-gray-50/50 pb-20">
      {/* Header section */}
      <div className="pt-16 pb-12 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
          Smart <span className="text-agri-green">Crop Selling</span>
        </h1>
        <p className="text-gray-500 font-medium max-w-xl text-lg">
          Sell directly to top industrialists and wholesalers. Book your slot,
          skip the middlemen, and maximize your profits.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Industrial buying requests */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center border border-green-200">
              <span className="text-green-600 text-lg">🏢</span>
            </div>
            <h2 className="text-xl font-black text-gray-900 tracking-tight">
              Industrial Buying Requests
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reqs.map((req, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 relative group hover:shadow-xl transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center border border-green-100">
                    <span className="text-2xl text-green-600">📦</span>
                  </div>
                  <div className="bg-green-50 text-agri-green text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {req.profit} Profit
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-2xl font-black text-gray-900">
                    {req.crop}
                  </h3>
                  <p className="text-gray-500 font-medium text-sm">
                    {req.buyer}
                  </p>
                </div>

                <div className="space-y-3 mb-8 text-sm">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <span className="text-gray-500">Industry Rate:</span>
                    <span className="font-black text-agri-green text-base">
                      ₹{req.industryRate} / quintal
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-2">
                    <span className="text-gray-500">Market Rate:</span>
                    <span className="font-medium text-gray-500">
                      ₹{req.marketRate}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-2">
                    <span className="text-gray-500">Requirement:</span>
                    <span className="font-bold text-gray-900">
                      {req.requirement}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5 pt-2">
                    <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span className="text-gray-400 font-medium text-xs leading-relaxed">
                      {req.location}
                    </span>
                  </div>
                </div>

                <button className="w-full bg-gray-900 text-white font-bold py-3.5 rounded-xl hover:bg-black transition-colors flex items-center justify-center gap-2 shadow-sm">
                  Book Selling Slot <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Appointments & My Listed Crops */}
        <div className="flex flex-col gap-8">
          {/* Sell to Consumer Market */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center border border-orange-200">
                <span className="text-orange-600 text-lg">🛒</span>
              </div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">
                Consumer Marketplace
              </h2>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-6">
              <h3 className="font-bold text-gray-900 mb-2">
                Sell Directly to Consumers
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                List your fresh harvest on the farm-to-door consumer app and set
                your own price per kg.
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-agri-green text-white font-bold py-3.5 rounded-xl hover:bg-agri-dark transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <Plus className="w-5 h-5" /> List New Crop
              </button>
            </div>

            {myCrops.length > 0 && (
              <div className="space-y-4 mb-4">
                <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider">
                  My Active Listings
                </h3>
                {myCrops.slice(0, 3).map((crop) => (
                  <div
                    key={crop.id}
                    className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm border border-gray-100"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gray-50 overflow-hidden flex items-center justify-center shrink-0 border border-gray-100">
                      {crop.image ? (
                        <img
                          src={crop.image}
                          alt={crop.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl">{crop.emoji}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 truncate">
                        {crop.name}
                      </h4>
                      <p className="text-xs text-gray-500">
                        ₹{crop.price}/kg • {crop.quantity} kg
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center border border-blue-200">
                <span className="text-blue-600 text-lg">🕒</span>
              </div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">
                My Appointments
              </h2>
            </div>

            <div className="bg-gray-50 rounded-3xl p-12 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center">
              <p className="text-gray-500 font-medium mb-1">
                No appointments yet.
              </p>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                Book a slot to see it here
              </p>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                <span>🌽</span> List Crop
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-red-500"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto">
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-4 text-center hover:bg-gray-50 transition cursor-pointer relative group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                {newCrop.image ? (
                  <div className="relative h-32 w-full rounded-xl overflow-hidden">
                    <img
                      src={newCrop.image}
                      alt="Crop Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                      <span className="text-white font-bold bg-black/50 px-3 py-1 rounded">
                        Change Photo
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="py-6 flex flex-col items-center justify-center gap-2">
                    <Camera className="w-8 h-8 text-gray-400" />
                    <p className="font-bold text-gray-600">Upload Crop Photo</p>
                    <p className="text-xs text-gray-400">
                      Buyers love seeing fresh photos!
                    </p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  Crop Name
                </label>
                <input
                  type="text"
                  value={newCrop.name}
                  onChange={(e) =>
                    setNewCrop({ ...newCrop, name: e.target.value })
                  }
                  className="w-full border border-gray-200 rounded-xl p-3 focus:border-agri-green focus:ring-2 focus:ring-agri-green/20 outline-none transition"
                  placeholder="e.g. Premium Basmati Rice"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-bold mb-2">
                    Quantity (Kg)
                  </label>
                  <input
                    type="number"
                    value={newCrop.quantity}
                    onChange={(e) =>
                      setNewCrop({ ...newCrop, quantity: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-xl p-3 focus:border-agri-green focus:ring-2 focus:ring-agri-green/20 outline-none transition"
                    placeholder="100"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-2">
                    Price/Kg (₹)
                  </label>
                  <input
                    type="number"
                    value={newCrop.price}
                    onChange={(e) =>
                      setNewCrop({ ...newCrop, price: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-xl p-3 focus:border-agri-green focus:ring-2 focus:ring-agri-green/20 outline-none transition"
                    placeholder="40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  Category
                </label>
                <select
                  value={newCrop.type}
                  onChange={(e) =>
                    setNewCrop({ ...newCrop, type: e.target.value })
                  }
                  className="w-full border border-gray-200 rounded-xl p-3 focus:border-agri-green focus:ring-2 focus:ring-agri-green/20 outline-none transition appearance-none cursor-pointer"
                >
                  <option value="Grains">Grains 🌾</option>
                  <option value="Vegetables">Vegetables 🍅</option>
                  <option value="Fruits">Fruits 🥭</option>
                  <option value="Leafy">Leafy 🥬</option>
                </select>
              </div>

              <button
                onClick={handleListCrop}
                className="w-full mt-4 py-4 bg-agri-green text-white font-bold text-lg rounded-xl hover:bg-agri-dark transition shadow-lg flex items-center justify-center gap-2"
              >
                Publish to Market
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
