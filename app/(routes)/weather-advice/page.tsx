"use client";
import { useState } from "react";

export default function Home() {
  const [location, setLocation] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [advice, setAdvice] = useState("");
  const [expenses, setExpenses] = useState<{ name: string; cost: number }[]>([]);
  const [profits, setProfits] = useState<{ name: string; amount: number }[]>([]);
  const [loading, setLoading] = useState(false);

  const getWeatherAndAdvice = async () => {
    setLoading(true);
    const res = await fetch(`/api/weather-advice?location=${encodeURIComponent(location)}`);
    const data = await res.json();
    setWeather(data.weather);
    setAdvice(data.advice);
    setLoading(false);
  };

  const totalExpenses = expenses.reduce((sum, e) => sum + e.cost, 0);
  const totalProfits = profits.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="min-h-screen bg-green-50 p-6 font-sans">
      <h1 className="text-3xl font-bold text-green-700 mb-4 text-center">🌱 Expense Tracker and AI Weather Advisor</h1>

      {/* Weather + AI Advice */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="text-xl font-semibold text-green-600 mb-2">AI Weather Advisor</h2>
        <div className="flex gap-2 mb-4">
          <input
            className="flex-1 border border-gray-300 p-2 rounded"
            placeholder="Enter your location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <button
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            onClick={getWeatherAndAdvice}
            disabled={loading}
          >
            {loading ? "Loading..." : "Get Advice"}
          </button>
        </div>
        {weather && (
          <div className="mb-3">
            <p><strong>Temperature:</strong> {weather.temperature}°C</p>
            <p><strong>Condition:</strong> {weather.condition}</p>
          </div>
        )}
        {advice && (
          <div className="bg-green-100 p-3 rounded text-green-800">
            <strong>AI Advice:</strong> {advice}
          </div>
        )}
      </div>

      {/* Expense & Profit Tracker */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold text-green-600 mb-4">💰 Expense & Profit Tracker</h2>

        {/* Add Expenses */}
        <div className="mb-3">
          <h3 className="font-semibold">Add Expense</h3>
          <input placeholder="Item" id="expenseName" className="border p-1 mr-2" />
          <input placeholder="Cost" type="number" id="expenseCost" className="border p-1 mr-2" />
          <button
            className="bg-red-500 text-white px-3 py-1 rounded"
            onClick={() => {
              const name = (document.getElementById("expenseName") as HTMLInputElement).value;
              const cost = parseFloat((document.getElementById("expenseCost") as HTMLInputElement).value);
              if (name && !isNaN(cost)) {
                setExpenses([...expenses, { name, cost }]);
              }
            }}
          >
            Add
          </button>
        </div>

        {/* Add Profits */}
        <div className="mb-3">
          <h3 className="font-semibold">Add Profit</h3>
          <input placeholder="Item" id="profitName" className="border p-1 mr-2" />
          <input placeholder="Amount" type="number" id="profitAmount" className="border p-1 mr-2" />
          <button
            className="bg-green-500 text-white px-3 py-1 rounded"
            onClick={() => {
              const name = (document.getElementById("profitName") as HTMLInputElement).value;
              const amount = parseFloat((document.getElementById("profitAmount") as HTMLInputElement).value);
              if (name && !isNaN(amount)) {
                setProfits([...profits, { name, amount }]);
              }
            }}
          >
            Add
          </button>
        </div>

        {/* Summary */}
        <div className="mt-4">
          <p><strong>Total Expenses:</strong> ₹{totalExpenses}</p>
          <p><strong>Total Profits:</strong> ₹{totalProfits}</p>
          <p className={`font-bold ${totalProfits - totalExpenses >= 0 ? "text-green-600" : "text-red-600"}`}>
            Net: ₹{totalProfits - totalExpenses}
          </p>
        </div>
      </div>
    </div>
  );
}
