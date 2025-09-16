import React from "react";

export default function RiskGauge({ score }) {
  const s = Number(score) || 0;
  const color = s > 70 ? "#ef4444" : s > 40 ? "#f59e0b" : "#10b981";
  const style = { fontSize: 40, fontWeight: 700, color, textAlign: "center" };

  return (
    <div className="card" style={{ padding: 16, textAlign: "center" }}>
      <div style={{ fontSize: 14, fontWeight: 600 }}>Risk Score</div>
      <div style={style}>{s}%</div>
      <div style={{ marginTop: 8 }}><small>Probability-based score</small></div>
    </div>
  );
}
