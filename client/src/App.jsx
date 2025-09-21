// App.jsx
import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import VotingApp from "./components/VotingApp.jsx";
import ResultsPage from "./components/ResultsDashboard.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow px-6 py-3 flex justify-between items-center">
        <Link to="/" className="text-lg font-bold text-blue-600">
          NUBS Voting
        </Link>
        <div className="space-x-4">
          <Link to="/" className="text-gray-700 hover:text-blue-600">
            Vote
          </Link>
          <Link to="/results" className="text-gray-700 hover:text-blue-600">
            Results
          </Link>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<VotingApp />} />
        <Route path="/results" element={<ResultsPage />} />
      </Routes>
    </div>
  );
}
