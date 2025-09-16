import React from "react";

export default function Resources() {
	return (
		<div className="container page-wrapper">
			<div className="card">
				<div className="card-header">
					<h2>Project Resources</h2>
					<p className="text-gray-600">Learn more about the problem, our approach, and reference materials.</p>
				</div>

				<div className="grid grid-cols-1 gap-6">
					<div className="card card-compact">
						<h3 className="flex items-center mb-3">
							<span className="mr-2">🎯</span>Problem Statement
						</h3>
						<p className="text-gray-700">
							Rockfall events pose significant risk to lives and infrastructure in hilly terrains. The goal is to
							predict rockfall risk proactively using multi-source environmental signals.
						</p>
					</div>

					<div className="card card-compact">
						<h3 className="flex items-center mb-3">
							<span className="mr-2">⚙️</span>Solution Approach
						</h3>
						<ul className="text-gray-700 space-y-2">
							<li className="flex items-start">
								<span className="text-blue-600 mr-2">•</span>
								Feature engineering from rainfall, displacement, vibration, and slope geometry
							</li>
							<li className="flex items-start">
								<span className="text-blue-600 mr-2">•</span>
								Gradient-boosted model with calibrated risk score
							</li>
							<li className="flex items-start">
								<span className="text-blue-600 mr-2">•</span>
								Explainability via top contributing factors
							</li>
							<li className="flex items-start">
								<span className="text-blue-600 mr-2">•</span>
								Dashboard for monitoring and alerts
							</li>
						</ul>
					</div>

					<div className="card card-compact">
						<h3 className="flex items-center mb-3">
							<span className="mr-2">📊</span>Data Sources
						</h3>
						<ul className="text-gray-700 space-y-2">
							<li className="flex items-start">
								<span className="text-green-600 mr-2">•</span>
								Historical rainfall and derived 7-day aggregates
							</li>
							<li className="flex items-start">
								<span className="text-green-600 mr-2">•</span>
								Sensor displacement and displacement trend
							</li>
							<li className="flex items-start">
								<span className="text-green-600 mr-2">•</span>
								On-site measurements: vibration, pore pressure, crack intensity, texture score
							</li>
						</ul>
					</div>

					<div className="card card-compact">
						<h3 className="flex items-center mb-3">
							<span className="mr-2">🔗</span>Useful Links
						</h3>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-3">
							<a href="#" target="_blank" rel="noreferrer" className="flex items-center p-3 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors">
								<span className="mr-2">📄</span>
								<span className="text-blue-700 font-medium">Methodology Overview</span>
							</a>
							<a href="#" target="_blank" rel="noreferrer" className="flex items-center p-3 bg-purple-50 hover:bg-purple-100 rounded-lg border border-purple-200 transition-colors">
								<span className="mr-2">🏗️</span>
								<span className="text-purple-700 font-medium">System Architecture</span>
							</a>
							<a href="#" target="_blank" rel="noreferrer" className="flex items-center p-3 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition-colors">
								<span className="mr-2">📋</span>
								<span className="text-green-700 font-medium">Risk Guidelines</span>
							</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}