// frontend/src/api.js
const BASE = "http://127.0.0.1:8000";

export async function predict(payload) {
  const res = await fetch(`${BASE}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(()=>({detail: "Unknown"}));
    throw new Error(err.detail || JSON.stringify(err));
  }
  return res.json();
}

export async function getStats() {
  const res = await fetch(`${BASE}/stats`);
  if (!res.ok) throw new Error("Failed to fetch stats");
  return res.json();
}

export async function getSampleCases() {
  const res = await fetch(`${BASE}/sample_cases`);
  if (!res.ok) throw new Error("Failed to fetch sample cases");
  return res.json();
}
