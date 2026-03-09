import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Mandi from "./pages/Mandi";
import SmartSelling from "./pages/SmartSelling";
import AIAssistant from "./pages/AIAssistant";
import Community from "./pages/Community";

export default function FarmerApp() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="mandi" element={<Mandi />} />
        <Route path="smart-selling" element={<SmartSelling />} />
        <Route path="community" element={<Community />} />
        <Route path="ai/:module" element={<AIAssistant />} />
      </Route>
    </Routes>
  );
}
