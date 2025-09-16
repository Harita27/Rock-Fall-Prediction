import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { predict } from "../api";

export default function Main() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    rainfall_mm: "", temp_C: "", slope_angle_deg: "",
    terrain_roughness: "", vibration: "", displacement: ""
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const fieldLabels = {
    rainfall_mm: { label: "Rainfall (mm)", icon: "🌧️", min: 0, max: 1000 },
    temp_C: { label: "Temperature (°C)", icon: "🌡️", min: -50, max: 60 },
    slope_angle_deg: { label: "Slope Angle (°)", icon: "📐", min: 0, max: 90 },
    terrain_roughness: { label: "Terrain Roughness", icon: "🏔️", min: 0, max: 1, step: 0.01 },
    vibration: { label: "Vibration Level", icon: "📳", min: 0, max: 10, step: 0.01 },
    displacement: { label: "Displacement", icon: "📏", min: 0, max: 100, step: 0.01 }
  };

  const sampleData = [
    { name: "Low Risk", rainfall_mm: 5, temp_C: 20, slope_angle_deg: 15, terrain_roughness: 0.1, vibration: 0.05, displacement: 0.2 },
    { name: "Medium Risk", rainfall_mm: 25, temp_C: 30, slope_angle_deg: 35, terrain_roughness: 0.5, vibration: 0.3, displacement: 1.5 },
    { name: "High Risk", rainfall_mm: 80, temp_C: 40, slope_angle_deg: 60, terrain_roughness: 0.8, vibration: 0.8, displacement: 5.0 }
  ];

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: null });
  }

  function validateForm() {
    const newErrors = {};
    Object.keys(form).forEach(key => {
      const value = parseFloat(form[key]);
      const config = fieldLabels[key];
      if (form[key] === "" || isNaN(value)) {
        newErrors[key] = "Required";
      } else if (value < config.min || value > config.max) {
        newErrors[key] = `Range: ${config.min}-${config.max}`;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      const payload = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, parseFloat(v) || 0]));
      const result = await predict(payload);
      navigate("/result", { state: { payload, result } });
    } catch (error) {
      console.error("Prediction failed:", error);
      alert(`Prediction failed: ${error?.message || 'Please try again.'}`);
    } finally {
      setLoading(false);
    }
  }

  function loadSample(sample) {
    setForm(Object.keys(form).reduce((acc, key) => ({ ...acc, [key]: sample[key] || "" }), {}));
    setErrors({});
  }

  const completion = Math.round((Object.values(form).filter(v => v !== "").length / Object.keys(form).length) * 100);
  const isFormValid = Object.keys(form).every(key => form[key] !== "" && !errors[key]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-6 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl text-center">
            <h2 className="text-2xl font-bold mb-1">Rockfall Risk Assessment</h2>
            <p className="text-blue-100 text-sm">Enter environmental parameters for prediction</p>
          </div>

          <div className="p-6">
            {/* Sample Data Buttons */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                <span className="mr-2 text-sm">🎯</span>Quick Start
              </h3>
              <div className="flex flex-wrap gap-2">
                {sampleData.map((sample, i) => (
                  <button
                    key={i}
                    onClick={() => loadSample(sample)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all hover:shadow-md ${
                      sample.name === 'Low Risk' ? 'bg-green-100 text-green-700 hover:bg-green-200 border border-green-200' :
                      sample.name === 'Medium Risk' ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200 border border-yellow-200' :
                      'bg-red-100 text-red-700 hover:bg-red-200 border border-red-200'
                    }`}
                  >
                    {sample.name}
                  </button>
                ))}
                <button onClick={() => { setForm(Object.keys(form).reduce((acc, key) => ({ ...acc, [key]: "" }), {})); setErrors({}); }}
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200 transition-all hover:shadow-md">
                  Clear
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {Object.keys(form).map(key => {
                  const config = fieldLabels[key];
                  return (
                    <div key={key} className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700 flex items-center">
                        <span className="mr-1 text-xs">{config.icon}</span>
                        {config.label}
                      </label>
                      <input
                        type="number"
                        step={config.step || "any"}
                        name={key}
                        value={form[key]}
                        onChange={handleChange}
                        min={config.min}
                        max={config.max}
                        className={`w-full px-3 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm ${
                          errors[key] ? 'border-red-300 bg-red-50' : 
                          form[key] ? 'border-green-300 bg-green-50' : 
                          'border-gray-300 hover:border-gray-400'
                        }`}
                        placeholder={`${config.min}-${config.max}`}
                      />
                      {errors[key] && (
                        <p className="text-red-500 text-xs flex items-center">
                          <span className="mr-1 text-xs">⚠️</span>{errors[key]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Progress */}
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span className="font-medium">Form Completion</span>
                  <span className="font-medium">{completion}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
                       style={{ width: `${completion}%` }}></div>
                </div>
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  disabled={!isFormValid || loading}
                  className={`px-10 py-3 rounded-lg font-semibold transition-all transform ${
                    isFormValid && !loading
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 hover:scale-105 shadow-lg hover:shadow-xl'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Analyzing...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <span className="mr-2 text-sm">🔍</span>Predict Risk
                    </span>
                  )}
                </button>
              </div>
            </form>

            {/* Info Panel */}
            <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-md font-semibold text-blue-800 mb-2 flex items-center">
                <span className="mr-2 text-sm">💡</span>How it Works
              </h3>
              <p className="text-blue-700 text-sm leading-relaxed">
                Our AI analyzes environmental factors to assess rockfall risk. Use sample data to explore different scenarios or enter your own measurements for accurate predictions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}