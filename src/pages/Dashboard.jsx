import React, { useEffect, useState } from "react";
import { getSampleCases, predictRisk, healthCheck } from "../services/apis";
import RiskGauge from "../components/RiskGauge";
import TrendChart from "../components/TrendChart";
import Heatmap from "../components/Heatmap";

export default function Dashboard() {
  const [input, setInput] = useState({
    rainfall_mm: 10, temp_C: 25, slope_angle_deg: 20, terrain_roughness: 0.2,
    vibration: 0.1, displacement: 0.5, pore_pressure: 1.0,
    crack_intensity: 0.05, texture_score: 0.1,
    rainfall_7d_sum: 20, displacement_trend: 0.01, month: 6, dayofyear: 150
  });
  const [result, setResult] = useState(null);
  const [trend, setTrend] = useState([
    { date: "T-2", rainfall: 8, displacement: 0.4 },
    { date: "T-1", rainfall: 10, displacement: 0.5 },
    { date: "Now", rainfall: 10, displacement: 0.5 }
  ]);
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [backendOk, setBackendOk] = useState(true);

  const defaultCases = [
    { name: "Low Risk", rainfall_mm: 5, temp_C: 20, slope_angle_deg: 15, terrain_roughness: 0.1, vibration: 0.05, displacement: 0.2, pore_pressure: 0.8, crack_intensity: 0.02, texture_score: 0.1, rainfall_7d_sum: 12, displacement_trend: 0.005, month: 5, dayofyear: 130 },
    { name: "Medium Risk", rainfall_mm: 30, temp_C: 28, slope_angle_deg: 35, terrain_roughness: 0.4, vibration: 0.3, displacement: 1.2, pore_pressure: 1.1, crack_intensity: 0.08, texture_score: 0.2, rainfall_7d_sum: 40, displacement_trend: 0.02, month: 7, dayofyear: 190 },
    { name: "High Risk", rainfall_mm: 120, temp_C: 33, slope_angle_deg: 60, terrain_roughness: 0.8, vibration: 0.9, displacement: 5.5, pore_pressure: 2.2, crack_intensity: 0.2, texture_score: 0.5, rainfall_7d_sum: 180, displacement_trend: 0.08, month: 9, dayofyear: 250 }
  ];

  useEffect(() => {
    async function load() {
      try {
        const health = await healthCheck();
        setBackendOk(!!health?.status);
      } catch {
        setBackendOk(false);
      }
      try {
        const cs = await getSampleCases();
        setCases(cs || defaultCases);
      } catch {
        setCases(defaultCases);
      }
    }
    load();
  }, []);

  function updateField(e) {
    const { name, value } = e.target;
    setInput(prev => ({ ...prev, [name]: value === "" ? "" : Number(value) }));
  }

  function localPredict(payload) {
    // Simple heuristic fallback when backend is offline
    const w = {
      rainfall_mm: 0.25,
      displacement: 0.25,
      vibration: 0.15,
      slope_angle_deg: 0.15,
      rainfall_7d_sum: 0.1,
      displacement_trend: 0.1
    };
    const raw =
      (payload.rainfall_mm || 0) * w.rainfall_mm +
      (payload.displacement || 0) * w.displacement +
      (payload.vibration || 0) * w.vibration +
      (payload.slope_angle_deg || 0) * w.slope_angle_deg +
      (payload.rainfall_7d_sum || 0) * w.rainfall_7d_sum +
      (payload.displacement_trend || 0) * w.displacement_trend;
    const score = Math.max(0, Math.min(100, Math.round(raw)));
    let risk_level = "Low";
    if (score > 70) risk_level = "High"; else if (score > 40) risk_level = "Medium";
    const top_reasons = ["High rainfall impact", "Slope angle contribution", "Recent displacement trend"];
    return { risk_score: score, risk_level, top_reasons, predicted_label: risk_level };
  }

  async function handlePredict() {
    setLoading(true);
    setError(null);
    try {
      let res;
      if (backendOk) {
        res = await predictRisk(input);
      } else {
        res = localPredict(input);
      }
      setResult(res);
      setTrend([
        { date: "T-2", rainfall: Math.round(input.rainfall_mm * 0.4), displacement: +(input.displacement * 0.5).toFixed(2) },
        { date: "T-1", rainfall: Math.round(input.rainfall_mm * 0.7), displacement: +(input.displacement * 0.8).toFixed(2) },
        { date: "Now", rainfall: input.rainfall_mm, displacement: input.displacement }
      ]);
    } catch (e) {
      // As a last resort, try local fallback once
      try {
        const res = localPredict(input);
        setResult(res);
      } catch {
        setError("Prediction failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  function useSample(c) {
    setInput({ ...c });
    setTimeout(() => handlePredict(), 150);
  }

  const kpis = [
    { label: "Rainfall (mm)", value: input.rainfall_mm, color: "#3b82f6" },
    { label: "Displacement", value: input.displacement, color: "#f59e0b" },
    { label: "Vibration", value: input.vibration, color: "#10b981" },
    { label: "Slope Angle", value: input.slope_angle_deg, color: "#8b5cf6" }
  ];

  return (
    <div className="container page-wrapper">
      {!backendOk && (
        <div className="card mb-4" style={{ background: "#fff7ed", border: "1px solid #fed7aa" }}>
          <div className="text-sm text-yellow-600">
            ⚠️ Backend is offline. Using demo data and local scoring.
          </div>
        </div>
      )}

      <div className="mb-6">
        <h1>AI Rockfall Prediction Dashboard</h1>
        <p className="text-gray-600">Enter values or choose a sample scenario to predict rockfall risk.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 mb-6">
        {kpis.map((k, i) => (
          <div key={i} className="card card-compact" style={{ borderLeft: `4px solid ${k.color}` }}>
            <div className="text-xs text-gray-500 mb-1">{k.label}</div>
            <div className="text-2xl font-bold" style={{ color: k.color }}>{k.value}</div>
          </div>
        ))}
      </div>

      <div className="grid" style={{ gridTemplateColumns: "2fr 1fr", gap: "2rem" }}>
        <div className="flex flex-col gap-6">
          <div className="card">
            <div className="card-header">
              <h3>Input Parameters</h3>
              <p className="text-sm text-gray-600">Adjust environmental and geological parameters</p>
            </div>
            <div className="grid grid-cols-3 mb-6">
              {Object.keys(input).map(key => (
                <div key={key} className="flex flex-col">
                  <label className="text-xs font-medium text-gray-700 mb-2">{key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</label>
                  <input 
                    name={key} 
                    value={input[key]} 
                    onChange={updateField} 
                    type="number" 
                    step="any" 
                    className={`${loading ? 'opacity-50' : ''}`}
                    disabled={loading} 
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button 
                onClick={handlePredict} 
                disabled={loading}
                className={loading ? 'opacity-70' : ''}
              >
                {loading ? (
                  <>
                    <div className="loading-spinner"></div>
                    Predicting...
                  </>
                ) : (
                  <>
                    🔍 Predict Risk
                  </>
                )}
              </button>
              {(cases.length ? cases : defaultCases).map((c, i) => (
                <button 
                  key={i} 
                  onClick={() => useSample(c)} 
                  disabled={loading}
                  className={`btn-secondary ${
                    c.name === 'Low Risk' ? 'btn-success' :
                    c.name === 'Medium Risk' ? 'btn-warning' :
                    'btn-danger'
                  }`}
                >
                  {c.name}
                </button>
              ))}
              {error && <span className="text-red-600 text-sm">⚠️ {error}</span>}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Site Overview</h3>
              <p className="text-sm text-gray-600">Visual monitoring of risk conditions and trends</p>
            </div>
            <div className="mb-6">
              <Heatmap level={result?.risk_level} />
            </div>
            <div>
              <TrendChart data={trend} />
            </div>
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-header">
              <h3>Risk Assessment</h3>
              <p className="text-sm text-gray-600">Current prediction results</p>
            </div>
            {result ? (
              <div className="flex flex-col gap-4">
                <RiskGauge score={result.risk_score} />
                <div className={`p-4 rounded-lg text-center font-semibold ${
                  result.risk_level === 'Low' ? 'status-low' :
                  result.risk_level === 'Medium' ? 'status-medium' :
                  'status-high'
                }`}>
                  Risk Level: {result.risk_level}
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Contributing Factors:</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    {result.top_reasons?.map((r, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <button 
                  onClick={() => alert("Simulated alert sent to manager.")}
                  className="btn-warning"
                >
                  📢 Send Alert
                </button>
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <div className="text-4xl mb-2">📊</div>
                <p>No prediction yet</p>
                <p className="text-sm">Enter parameters and click Predict</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
