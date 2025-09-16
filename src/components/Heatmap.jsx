import React from "react";

export default function Heatmap({ level }) {
	const normalized = (level || "Low").toString().toLowerCase();
	const colorScale = {
		low: "#10b981",
		medium: "#f59e0b",
		high: "#ef4444"
	};
	const activeColor = colorScale[normalized] || colorScale.low;

	const cells = new Array(60).fill(0).map((_, i) => i);

	return (
		<div className="card" style={{ padding: 12 }}>
			<h3 style={{ marginTop:0 }}>Area Risk Heatmap</h3>
			<div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 4 }}>
				{cells.map((i) => {
					const intensity = (i % 12) / 11; // simple gradient across columns
					const bg = normalized === "low"
						? `rgba(16,185,129,${0.15 + 0.5*intensity})`
						: normalized === "medium"
						? `rgba(245,158,11,${0.15 + 0.5*intensity})`
						: `rgba(239,68,68,${0.15 + 0.5*intensity})`;
					return (
						<div key={i} style={{ background: bg, height: 16, borderRadius: 3 }} />
					);
				})}
			</div>
			<div style={{ display: "flex", alignItems:"center", justifyContent:"space-between", marginTop: 10 }}>
				<div style={{ display:"flex", alignItems:"center", gap:8 }}>
					<span style={{ width: 10, height: 10, background: "#10b981", borderRadius: 2 }} />
					<small>Low</small>
					<span style={{ width: 10, height: 10, background: "#f59e0b", borderRadius: 2, marginLeft:8 }} />
					<small>Medium</small>
					<span style={{ width: 10, height: 10, background: "#ef4444", borderRadius: 2, marginLeft:8 }} />
					<small>High</small>
				</div>
				<div style={{ fontWeight:600, color: activeColor }}>Current: {level || "Low"}</div>
			</div>
		</div>
	);
}
