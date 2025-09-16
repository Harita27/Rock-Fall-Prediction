import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

export default function TrendChart({ data }) {
	const safeData = Array.isArray(data) && data.length > 0 ? data : [
		{ date: "T-2", rainfall: 6, displacement: 0.3 },
		{ date: "T-1", rainfall: 9, displacement: 0.45 },
		{ date: "Now", rainfall: 10, displacement: 0.5 }
	];
	const isPlaceholder = !Array.isArray(data) || data.length === 0;

	return (
		<div className="card" style={{ padding: 12 }}>
			<h3 style={{ marginTop:0 }}>Forecast Trends</h3>
			<div style={{ width: "100%", height: 220 }}>
				{isPlaceholder && (
					<div style={{ fontSize: 12, color: "#6b7280", marginBottom: 6 }}>Showing demo data</div>
				)}
				<ResponsiveContainer>
					<LineChart data={safeData} margin={{ left: 6, right: 12, top: 6, bottom: 6 }}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="date" />
						<YAxis />
						<Tooltip />
						<Line type="monotone" dataKey="rainfall" name="Rainfall (mm)" stroke="#8884d8" strokeWidth={2} dot={{ r: 3 }} />
						<Line type="monotone" dataKey="displacement" name="Displacement" stroke="#82ca9d" strokeWidth={2} dot={{ r: 3 }} />
					</LineChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
}
