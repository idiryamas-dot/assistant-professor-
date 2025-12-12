import React from "react";
import { Search } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6 font-sans">
      
      {/* Header */}
      <header className="bg-white shadow-xl p-4 rounded-2xl flex justify-between items-center mb-6 border border-indigo-200">
        <div className="text-2xl font-bold text-indigo-700 flex items-center gap-2">
          <span className="text-3xl">🧠</span> استاد مساعد
        </div>

        <nav className="flex gap-6 text-gray-700 font-medium">
          <button className="hover:text-indigo-600">Dashboard</button>
          <button className="hover:text-indigo-600">My Courses</button>
          <button className="hover:text-indigo-600">Challenges</button>
        </nav>

        <div className="flex items-center bg-indigo-100 px-3 py-2 rounded-xl w-64 border border-indigo-300">
          <Search size={18} className="text-indigo-600" />
          <input
            placeholder="Search"
            className="bg-transparent outline-none ml-2 w-full text-indigo-700"
          />
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* AI Coach Card */}
        <div className="bg-indigo-800 text-white shadow-2xl rounded-2xl border border-indigo-700 p-6">
          <h2 className="text-xl font-semibold mb-3">AI Study Coach</h2>
          <button className="bg-yellow-400 text-black font-semibold px-4 py-2 rounded-xl mb-4 hover:bg-yellow-300 shadow">
            Upload Homework & Get Instant Help!
          </button>

          <div className="mt-3 text-sm text-indigo-200">
            <p>✔ Recent Assist</p>
            <p>✔ Key Concepts</p>
            <p>✔ Recent Rewards</p>
          </div>
        </div>

        {/* Gamification Card */}
        <div className="bg-indigo-800 text-white shadow-2xl rounded-2xl border border-indigo-700 p-6">
          <h2 className="text-xl font-semibold mb-1">Gamification</h2>
          <p className="text-indigo-200 mb-3">Level 4 • Math Wizard</p>

          <p className="text-sm mb-1">Daily Challenge</p>

          <div className="w-full bg-indigo-600 h-2 rounded-xl mb-4">
            <div className="bg-yellow-400 h-2 w-1/3 rounded-xl"></div>
          </div>

          <p className="text-sm text-indigo-200">Recent Rewards</p>
        </div>

      </div>

      {/* Recent Activity */}
      <h2 className="text-lg font-semibold mt-8 mb-3 text-indigo-700">Recent Activity</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        
        <div className="p-4 flex flex-col items-center rounded-2xl shadow bg-white border border-indigo-200">
          <span className="text-5xl mb-2">🤖</span>
          <p className="font-semibold text-indigo-700">Algebra Basic</p>
        </div>

        <div className="p-4 flex flex-col items-center rounded-2xl shadow bg-white border border-indigo-200">
          <span className="text-5xl mb-2">😐</span>
          <p className="font-semibold text-indigo-700">Algorithms</p>
        </div>

        <div className="p-4 flex flex-col items-center rounded-2xl shadow bg-white border border-indigo-200">
          <span className="text-5xl mb-2">🚀</span>
          <p className="font-semibold text-indigo-700">Rocket Rhymes</p>
        </div>

      </div>

    </div>
  );
}
