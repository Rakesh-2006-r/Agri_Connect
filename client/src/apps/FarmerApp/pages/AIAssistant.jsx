import { useState, useRef, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Send,
  Sparkles,
  Loader2,
  Bot,
  Camera,
  X,
} from "lucide-react";

const MODULE_MAP = {
  weather: {
    title: "Weather Predictions",
    desc: "Ask how current regional weather patterns might affect your harvest window.",
    color: "from-blue-500 to-blue-700",
    icon: "🌤️",
    prompt:
      "You are an expert agricultural meteorologist. Given the farmer's query about weather, predict the impact on crops and provide actionable advice. Query: ",
  },
  "disease-detection": {
    title: "Disease Diagnosis AI",
    desc: "Describe crop symptoms or issues. The AI will predict the most likely disease and suggest treatments.",
    color: "from-purple-500 to-purple-700",
    icon: "✨",
    prompt:
      "You are a professional plant pathologist. A farmer describes symptoms of a plant issue. Predict the disease, its cause, and suggest immediate organic and chemical treatments. Query: ",
  },
  "govt-schemes": {
    title: "Scheme Eligibility Predictor",
    desc: "Input your farm details and state to predict which subsidies and loans you qualify for.",
    color: "from-orange-500 to-orange-700",
    icon: "ℹ️",
    prompt:
      "You are an expert on Indian agricultural government schemes (PM-KISAN, crop insurance, MSPs). A farmer provides their profile or a question. Predict giving precise answers about eligibility, schemes, and application steps. Query: ",
  },
  "market-prediction": {
    title: "Mandi Price Forecaster",
    desc: "Ask for price trend predictions for specific crops over the next few months.",
    color: "from-teal-500 to-teal-700",
    icon: "📈",
    prompt:
      "You are a financial analyst specializing in Indian agricultural commodity markets (Mandis). The farmer asks about a specific crop or market trend. Predict the price trajectory over the next 1-3 months based on seasonality and current generic market dynamics. Query: ",
  },
  "crop-guidance": {
    title: "Harvest Yield Predictor",
    desc: "Provide soil condition and crop details to predict yield and get optimization steps.",
    color: "from-emerald-500 to-emerald-700",
    icon: "📖",
    prompt:
      "You are an expert agronomist. A farmer asks for guidance or a yield prediction based on certain conditions. Provide scientific, step-by-step farming tips and a predicted outcome. Query: ",
  },
  "equipment-rental": {
    title: "Equipment Cost Estimator",
    desc: "Predict average rental costs for specific machinery requirements.",
    color: "from-indigo-500 to-indigo-700",
    icon: "🚚",
    prompt:
      "You are an expert in farm machinery logistics. The farmer asks about equipment rental. Predict an estimated cost range and recommend the best equipment for their use case. Query: ",
  },
  community: {
    title: "Community Intelligence",
    desc: "Ask a general farming question. AI predicts community consensus and best practices.",
    color: "from-pink-500 to-pink-700",
    icon: "💬",
    prompt:
      "You are representing the collective knowledge of thousands of experienced Indian farmers. Answer the following query as a helpful, wise community member discussing best practices. Query: ",
  },
};

const formatText = (text) => {
  return text.split("\n").map((str, index) => (
    <span key={index}>
      {str}
      <br />
    </span>
  ));
};

export default function AIAssistant() {
  const { module } = useParams();
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [mimeType, setMimeType] = useState("");
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const activeModule = MODULE_MAP[module] || {
    title: "AGRI General AI",
    desc: "Ask anything about farming.",
    color: "from-agri-green to-agri-dark",
    icon: "🤖",
    prompt:
      "You are a helpful AI assistant for Indian farmers. Answer the following: ",
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMimeType(file.type);
      setSelectedImage(URL.createObjectURL(file));
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(",")[1];
        setImageBase64(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setImageBase64(null);
    setMimeType("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if ((!query.trim() && !imageBase64) || loading) return;

    const userQuery = query.trim() || "Analyze this image.";
    setMessages((prev) => [
      ...prev,
      { role: "user", text: userQuery, image: selectedImage },
    ]);
    setQuery("");
    setLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey)
        throw new Error(
          "Gemini API key is missing. Please check your .env file.",
        );

      let parts = [{ text: activeModule.prompt + userQuery }];
      if (imageBase64) {
        parts.push({
          inlineData: {
            data: imageBase64,
            mimeType: mimeType,
          },
        });
      }

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: parts }],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 1000,
            },
          }),
        },
      );

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error.message);
      }

      const reply = data.candidates[0].content.parts[0].text;
      setMessages((prev) => [...prev, { role: "ai", text: reply }]);
      clearImage();
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "error", text: "Prediction failed: " + error.message },
      ]);
      clearImage();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 flex flex-col min-h-[calc(100vh-100px)]">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link
          to="/farmer/dashboard"
          className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div
          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${activeModule.color} flex items-center justify-center text-xl text-white shadow-lg`}
        >
          {activeModule.icon}
        </div>
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            {activeModule.title}
            <span className="bg-purple-100 text-purple-700 text-[10px] uppercase font-black px-2 py-0.5 rounded-full tracking-widest flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Gemini Powered
            </span>
          </h1>
          <p className="text-gray-500 font-medium text-sm">
            {activeModule.desc}
          </p>
        </div>
      </div>

      {/* Chat Box */}
      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col mb-6">
        {/* Messages */}
        <div className="flex-1 p-6 overflow-y-auto bg-gray-50/50 flex flex-col gap-6">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
              <Bot className="w-16 h-16 text-gray-400 mb-4" />
              <p className="font-bold text-gray-600 text-lg">
                Send a message to receive a prediction.
              </p>
              <p className="text-sm font-medium mt-2 max-w-sm">
                Powered by Google Gemini 2.5 Flash.
              </p>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-5 ${
                  msg.role === "user"
                    ? "bg-agri-green text-white rounded-br-sm shadow-md"
                    : msg.role === "error"
                      ? "bg-red-50 text-red-600 border border-red-100"
                      : "bg-white border border-gray-100 shadow-sm rounded-bl-sm text-gray-800"
                }`}
              >
                {msg.role === "ai" && (
                  <div className="flex items-center gap-2 text-xs font-bold text-purple-600 uppercase tracking-widest mb-3 border-b border-gray-100 pb-2">
                    <Sparkles className="w-4 h-4" /> AI Prediction
                  </div>
                )}
                {msg.image && (
                  <img
                    src={msg.image}
                    alt="User Upload"
                    className="max-w-full h-auto rounded-xl mb-3 max-h-64 object-cover"
                  />
                )}
                <div className="font-medium leading-relaxed custom-markdown-renderer">
                  {formatText(msg.text)}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-sm p-5 text-gray-500 flex items-center gap-3">
                <Loader2 className="w-5 h-5 animate-spin text-agri-green" />
                <span className="font-medium">
                  Analyzing parameters and generating prediction...
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-gray-50 flex flex-col gap-3">
          {selectedImage && (
            <div className="relative w-24 h-24 rounded-xl border-2 border-agri-green overflow-hidden shadow-md shrink-0">
              <img
                src={selectedImage}
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <button
                onClick={clearImage}
                type="button"
                className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 hover:bg-black/80 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          <form
            onSubmit={handleSubmit}
            className="flex items-end gap-3 relative"
          >
            {module === "disease-detection" && (
              <div className="pb-1">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-12 h-12 rounded-xl bg-gray-50 text-gray-500 flex items-center justify-center hover:bg-agri-light hover:text-agri-green transition shadow-sm border border-gray-200"
                  title="Upload Photo"
                >
                  <Camera className="w-6 h-6" />
                </button>
              </div>
            )}
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                module === "disease-detection"
                  ? "Upload a photo or describe the symptoms..."
                  : "E.g. What will be the estimated yield of 2 acres of cotton if planted in June?"
              }
              className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl py-4 pl-5 pr-12 resize-none focus:outline-none focus:ring-2 focus:ring-agri-green/20 focus:border-agri-green transition-all"
              rows={2}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
            <button
              type="submit"
              disabled={(!query.trim() && !imageBase64) || loading}
              className="absolute right-4 bottom-4 w-10 h-10 rounded-xl bg-agri-green text-white flex items-center justify-center hover:bg-agri-dark transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5 ml-1" />
            </button>
          </form>
          <p className="text-center text-[10px] text-gray-400 mt-1 font-medium uppercase tracking-widest">
            AI can make mistakes. Verify important agricultural advice.
          </p>
        </div>
      </div>
    </div>
  );
}
