import { useState } from "react";
import WeatherModule from "./components/WeatherModule";
import CurrencyConverter from "./components/CurrencyConverter";
import QuoteGenerator from "./components/QuoteGenerator";

function App() {
  const [activeTab, setActiveTab] = useState("Weather");

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-center">
      <h1 className="text-3xl font-bold mb-6">🌐 InfoHub</h1>
      <div className="space-x-3">
        <button className="btn" onClick={() => setActiveTab("Weather")}>Weather</button>
        <button className="btn" onClick={() => setActiveTab("Currency")}>Currency</button>
        <button className="btn" onClick={() => setActiveTab("Quote")}>Quote</button>
      </div>

      <div className="mt-6">
        {activeTab === "Weather" && <WeatherModule />}
        {activeTab === "Currency" && <CurrencyConverter />}
        {activeTab === "Quote" && <QuoteGenerator />}
      </div>
    </div>
  );
}

export default App;
