import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import About from "./pages/About";
import Login from "./pages/Login";
import Main from "./pages/Main";
import PredictResult from "./pages/PredictResult";
import GraphStats from "./pages/GraphStats";
import Dashboard from "./pages/Dashboard";

function Nav(){
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-xl font-bold text-indigo-600">Rockfall AI</Link>
          <Link to="/main" className="text-slate-600 hover:text-indigo-600">Predict</Link>
          <Link to="/graph" className="text-slate-600 hover:text-indigo-600">Graph Stats</Link>
          <Link to="/dashboard" className="text-slate-600 hover:text-indigo-600">Dashboard</Link>
        </div>
        <div>
          <Link to="/login" className="px-3 py-1 border rounded text-sm bg-indigo-50 hover:bg-indigo-100">Login</Link>
        </div>
      </div>
    </nav>
  );
}

export default function App(){
  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />
      <main className="max-w-6xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/main" element={<Main />} />
          <Route path="/result" element={<PredictResult />} />
          <Route path="/graph" element={<GraphStats />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
    </div>
  );
}
