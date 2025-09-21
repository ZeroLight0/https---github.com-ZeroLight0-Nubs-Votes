import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

export default function ResultsDashboard() {
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/votes/results")
      .then((res) => res.json())
      .then((data) => {
        setResults(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching results:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-medium text-gray-600">Loading results...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="max-w-6xl mx-auto mb-6">
        <h1 className="text-3xl font-bold text-center text-blue-700">
          Election Results Dashboard
        </h1>
        <p className="text-center text-gray-600 mt-1">
          Live vote tallies for all positions
        </p>
      </header>

      <main className="max-w-6xl mx-auto space-y-10">
        {Object.keys(results).map((category) => {
          // Convert object into array for Recharts
          const chartData = Object.entries(results[category]).map(
            ([name, votes]) => ({ name, votes })
          );

          return (
            <div
              key={category}
              className="bg-white shadow rounded-2xl p-6 border"
            >
              <h2 className="text-xl font-semibold mb-4">{category}</h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="votes" fill="#2563eb" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Table format below chart */}
              <div className="mt-6">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="p-2 border">Candidate</th>
                      <th className="p-2 border">Votes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {chartData.map((row) => (
                      <tr key={row.name}>
                        <td className="p-2 border">{row.name}</td>
                        <td className="p-2 border font-medium">{row.votes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}
