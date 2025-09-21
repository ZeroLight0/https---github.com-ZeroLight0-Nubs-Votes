import React, { useEffect, useRef, useState } from "react";
import { FaCheckCircle, FaUser } from "react-icons/fa";
import { BsFillCircleFill } from "react-icons/bs";
import gsap from "gsap";

const CATEGORIES = [
  "President",
  "Vice President",
  "Secretary",
  "Assistant Secretary",
  "Financial Secretary",
  "Director of Socials",
  "Treasurer",
  "Director of Welfare",
  "Public Relations Officer 1",
  "Public Relations Officer 2",
  "Provost 1",
  "Provost 2",
];

export default function VotingApp() {
  const [candidates, setCandidates] = useState({});
  const [selections, setSelections] = useState({});
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const containerRef = useRef(null);

  // Animate on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".card", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.06,
        ease: "power3.out",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // Fetch candidates from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/candidates")
      .then((res) => res.json())
      .then((data) => {
        const grouped = {};
        data.forEach((c) => {
          if (!grouped[c.category]) grouped[c.category] = [];
          grouped[c.category].push(c);
        });
        setCandidates(grouped);
      })
      .catch((err) => console.error("Error fetching candidates:", err));
  }, []);

  function handleVote(category, candidateId) {
    setSelections((prev) => ({ ...prev, [category]: candidateId }));
  }

  function clearSelection(category) {
    setSelections((prev) => {
      const copy = { ...prev };
      delete copy[category];
      return copy;
    });
  }

  function validate() {
    return name.trim() && location.trim() && Object.keys(selections).length > 0;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      alert("Please complete all fields and make selections.");
      return;
    }

    setSubmitting(true);

    const voteData = {
      fullName: name,
      location,
      selections,
    };

    try {
      const res = await fetch("http://localhost:5000/api/votes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(voteData),
      });
      const data = await res.json();

      if (res.ok) {
        setSubmitted(true);
        console.log("Vote submitted:", data);
      } else {
        alert(data.message || "Error submitting vote.");
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert("Network error submitting vote.");
    } finally {
      setSubmitting(false);
    }
  };

  function downloadSummary() {
    const summary = {
      voter: { name, location },
      selections,
      timestamp: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(summary, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nubs-vote-summary.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-white to-blue-50 p-6"
      ref={containerRef}
    >
      <header className="max-w-6xl mx-auto mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white shadow flex items-center justify-center">
              <FaUser className="text-blue-600 w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">
                National Union of Bonny Students — Voting
              </h1>
              <p className="text-sm text-gray-600">
                Pick one candidate per category, confirm with your full name and
                location, then submit.
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-700">
              Selections:{" "}
              <span className="font-semibold text-blue-600">
                {Object.keys(selections).length}
              </span>
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
        <section className="lg:col-span-3">
          {CATEGORIES.map((category) => (
            <div key={category} className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-semibold">{category}</h2>
                {selections[category] && (
                  <button
                    onClick={() => clearSelection(category)}
                    className="ml-2 inline-flex items-center gap-2 text-sm px-2 py-1 border rounded hover:bg-white"
                  >
                    <BsFillCircleFill className="w-3 h-3 text-red-400" /> Clear
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {(candidates[category] || []).map((c) => (
                  <div
                    key={c._id}
                    className="card bg-white rounded-2xl shadow p-4 flex flex-col hover:-translate-y-1 transition"
                  >
                    <div className="relative h-40 rounded-lg overflow-hidden mb-3">
                      <img
                        src={c.photo}
                        alt={c.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute left-3 top-3 bg-white/70 px-2 py-1 rounded">
                        {c.level}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{c.name}</h3>
                      <p className="text-sm text-gray-500 mb-3">{c.level}</p>
                      <button
                        onClick={() => handleVote(category, c._id)}
                        className={`w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg font-medium shadow-sm transition-all ${
                          selections[category] === c._id
                            ? "bg-green-600 text-white"
                            : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                        }`}
                      >
                        {selections[category] === c._id ? (
                          <FaCheckCircle />
                        ) : (
                          "Vote"
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <aside className="bg-white p-6 rounded-2xl shadow-lg">
          <h3 className="text-lg font-semibold mb-3">Confirm & Submit</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Full name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Location</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2"
              />
            </div>
            <button
              type="submit"
              disabled={!validate() || submitting}
              className="w-full px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Votes"}
            </button>
          </form>
          {submitted && (
            <div className="mt-4 bg-green-50 p-3 rounded">
              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-green-600 w-6 h-6" />
                <div>
                  <div className="font-semibold">Vote submitted</div>
                  <div className="text-sm text-gray-600">
                    Thanks {name}. Your choices have been recorded.
                  </div>
                </div>
              </div>
              <button
                onClick={downloadSummary}
                className="mt-3 px-3 py-2 rounded bg-white border"
              >
                Download Summary
              </button>
            </div>
          )}
        </aside>
      </main>
    </div>
  );
}
