import React from "react";
import { useLocation, Link } from "react-router-dom";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from "recharts";

export default function GraphStats() {
  const location = useLocation();
  const { result, payload } = location.state || {};

  if (!result || !payload) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-lg text-center">
          <div className="text-red-500 text-2xl mb-3">📊</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">No Chart Data</h2>
          <Link to="/main" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Back to Main
          </Link>
        </div>
      </div>
    );
  }

  const lineData = [{ name: "Current Reading", ...payload, risk_score: result.risk_score }];
  const barData = Object.entries(payload).map(([key, value]) => ({
    parameter: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    value: parseFloat(value) || 0,
    key: key
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border rounded-lg shadow-lg">
          <p className="font-semibold text-gray-800 text-sm">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-xs">
              {entry.dataKey.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-6 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-t-2xl text-center">
            <h2 className="text-2xl font-bold mb-1">Graphical Statistics</h2>
            <p className="text-indigo-100 text-sm">Visual Analysis of Parameters</p>
          </div>

          <div className="p-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {[
                { value: result.risk_score?.toFixed(2), label: "Risk Score", color: "blue" },
                { value: payload.rainfall_mm, label: "Rainfall (mm)", color: "green" },
                { value: payload.displacement, label: "Displacement", color: "orange" },
                { value: payload.vibration, label: "Vibration", color: "purple" }
              ].map((metric, i) => (
                <div key={i} className={`bg-${metric.color}-50 p-4 rounded-lg text-center border border-${metric.color}-100 hover:shadow-md transition-all`}>
                  <div className={`text-2xl font-bold text-${metric.color}-600 mb-1`}>{metric.value}</div>
                  <div className={`text-${metric.color}-800 text-sm font-medium`}>{metric.label}</div>
                </div>
              ))}
            </div>

            {/* Line Chart */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2 text-sm">📈</span>Parameter Trends
              </h3>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={lineData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ paddingTop: '15px', fontSize: '12px' }} />
                    <Line type="monotone" dataKey="rainfall_mm" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} name="Rainfall" />
                    <Line type="monotone" dataKey="vibration" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} name="Vibration" />
                    <Line type="monotone" dataKey="displacement" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} name="Displacement" />
                    <Line type="monotone" dataKey="risk_score" stroke="#ef4444" strokeWidth={3} dot={{ r: 5 }} name="Risk Score" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2 text-sm">📊</span>Parameter Values
              </h3>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                <ResponsiveContainer width="100%" height={270}>
                  <BarChart data={barData} margin={{ bottom: 50 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
                    <XAxis dataKey="parameter" angle={-45} textAnchor="end" height={60} interval={0} tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link 
                to="/result" 
                state={{ result, payload }}
                className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 hover:shadow-lg"
              >
                <span className="mr-2 text-sm">📋</span>Back to Results
              </Link>
              
              <Link 
                to="/main"
                className="inline-flex items-center justify-center px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors duration-300 hover:shadow-lg"
              >
                <span className="mr-2 text-sm">🔄</span>New Prediction
              </Link>
              
              <button 
                onClick={() => window.print()}
                className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors duration-300 hover:shadow-lg"
              >
                <span className="mr-2 text-sm">🖨️</span>Print
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}