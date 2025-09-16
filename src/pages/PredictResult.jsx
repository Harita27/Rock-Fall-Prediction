import React from "react";
import { useLocation, Link } from "react-router-dom";

export default function PredictResult() {
  const location = useLocation();
  const { result, payload } = location.state || {};

  if (!result || !payload) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-lg text-center">
          <div className="text-red-500 text-2xl mb-3">⚠️</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">No Data Available</h2>
          <Link to="/main" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Back to Main
          </Link>
        </div>
      </div>
    );
  }

  const getRiskColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRiskIcon = (level) => {
    switch (level?.toLowerCase()) {
      case 'low': return '✅';
      case 'medium': return '⚠️';
      case 'high': return '🚨';
      default: return '❓';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-2xl text-center">
            <h2 className="text-2xl font-bold mb-1">Prediction Result</h2>
            <p className="text-blue-100 text-sm">Rockfall Risk Assessment Complete</p>
          </div>
          
          <div className="p-6">
            {/* Main Results */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="text-center bg-gradient-to-br from-slate-50 to-blue-50 p-6 rounded-xl border border-slate-200">
                <div className="text-3xl font-bold text-gray-800 mb-2">
                  {result.risk_score?.toFixed(2) || 'N/A'}
                </div>
                <div className="text-gray-600 font-medium">Risk Score</div>
                <div className="mt-4 w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-green-400 to-red-500 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min((result.risk_score || 0) * 10, 100)}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="text-center bg-gradient-to-br from-slate-50 to-indigo-50 p-6 rounded-xl border border-slate-200">
                <div className={`inline-flex items-center px-4 py-2 rounded-full font-semibold ${getRiskColor(result.risk_level)}`}>
                  <span className="mr-2 text-sm">{getRiskIcon(result.risk_level)}</span>
                  {result.risk_level || 'Unknown'} Risk
                </div>
                <div className="text-gray-600 mt-3 text-sm font-medium">Risk Level</div>
              </div>
            </div>

            {result.predicted_label !== undefined && result.predicted_label !== null && (
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 mb-4 border border-gray-100">
                <h3 className="text-md font-semibold text-gray-800 mb-1">Prediction Label</h3>
                <div className="text-lg font-medium text-blue-600">{result.predicted_label}</div>
              </div>
            )}

            {result.top_reasons && result.top_reasons.length > 0 && (
              <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-5 mb-6 border border-orange-100">
                <h3 className="text-md font-semibold text-gray-800 mb-3 flex items-center">
                  <span className="mr-2 text-sm">🔍</span>Top Contributing Factors
                </h3>
                <div className="space-y-3">
                  {result.top_reasons.map((reason, idx) => (
                    <div key={idx} className="flex items-start bg-white rounded-lg p-3 border border-orange-100">
                      <span className="bg-orange-200 text-orange-800 text-xs font-bold px-2 py-1 rounded-full mr-3 mt-0.5 min-w-[20px] text-center">
                        {idx + 1}
                      </span>
                      <span className="text-gray-700 text-sm flex-1 leading-relaxed">{reason}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link 
                to="/graph" 
                state={{ result, payload }}
                className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="mr-2 text-sm">📊</span>View Charts
              </Link>
              
              <Link 
                to="/main"
                className="inline-flex items-center justify-center px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors duration-300 hover:shadow-lg"
              >
                <span className="mr-2 text-sm">🔄</span>New Prediction
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}