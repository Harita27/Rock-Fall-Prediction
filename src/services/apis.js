import axios from "axios";
const BASE = "http://127.0.0.1:8000";

export async function getSampleCases() {
  const res = await axios.get(`${BASE}/sample_cases`);
  return res.data.cases;
}

export async function predictRisk(payload) {
  const res = await axios.post(`${BASE}/predict`, payload);
  return res.data;
}

export async function healthCheck() {
  const res = await axios.get(`${BASE}/health`);
  return res.data;
}
