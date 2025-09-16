import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";

export default function About() {
  const { theme } = useTheme();
  return (
    <div className={`min-h-screen relative overflow-hidden ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900' 
        : 'bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-500'
    }`}>
      {/* Hero Image Section - Top of page under navbar */}
      <div className="relative h-25 overflow-hidden">
        <img 
          src="/assets/Cowal-open-pit.jpg" 
          alt="Open pit mining site - Rockfall monitoring location"
          className={`w-full h-full object-cover ${theme === 'dark' ? 'opacity-80' : ''}`}
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/50 to-blue-900/80"></div>
        
        {/* Floating monitoring indicators */}
        <div className={`absolute top-6 right-6 w-16 h-16 rounded-full backdrop-blur-sm flex items-center justify-center animate-pulse ${
          theme === 'dark' ? 'bg-blue-400/20' : 'bg-white/20'
        }`}>
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" strokeWidth="2" />
            <path strokeWidth="2" d="M12 8v8M8 12h8" />
          </svg>
        </div>
        
        {/* Connection line */}
        <div className={`absolute top-1/2 left-16 w-2 h-2 rounded-full animate-pulse delay-300 ${
          theme === 'dark' ? 'bg-blue-400' : 'bg-white'
        }`}></div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating elements */}
        <div className={`absolute top-1/4 right-1/4 w-64 h-64 rounded-full blur-3xl ${
          theme === 'dark' ? 'bg-blue-500/10' : 'bg-white/10'
        }`}></div>
        <div className={`absolute bottom-1/3 right-1/6 w-48 h-48 rounded-full blur-2xl ${
          theme === 'dark' ? 'bg-purple-500/15' : 'bg-white/15'
        }`}></div>
        <div className={`absolute top-1/2 right-1/8 w-32 h-32 rounded-full blur-xl ${
          theme === 'dark' ? 'bg-cyan-500/20' : 'bg-white/20'
        }`}></div>
        
        {/* Grid pattern */}
        <div className="absolute bottom-0 left-0 w-32 h-32 opacity-20">
          <div className="grid grid-cols-8 gap-1 h-full">
            {[...Array(64)].map((_, i) => (
              <div key={i} className={`rounded-sm ${
                theme === 'dark' ? 'bg-blue-400/30' : 'bg-white/30'
              }`}></div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 py-16">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              AI-Powered Rockfall<br />Risk Assessment
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
              Leverage the power of artificial intelligence to predict and prevent rockfall incidents. Our advanced system helps mining operations stay safe and efficient.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/main">
                <button className={`px-8 py-4 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg min-w-[160px] ${
                  theme === 'dark' 
                    ? 'bg-blue-500 text-white hover:bg-blue-600' 
                    : 'bg-white text-blue-600 hover:bg-gray-100'
                }`}>
                  Try Now
                </button>
              </Link>
              <Link to="/dashboard">
                <button className={`px-8 py-4 border-2 font-semibold rounded-lg transition-all duration-300 min-w-[160px] ${
                  theme === 'dark'
                    ? 'border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white'
                    : 'border-white text-white hover:bg-white hover:text-blue-600'
                }`}>
                  Get it now
                </button>
              </Link>
            </div>

            {/* Key Features Grid - Centered */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 max-w-4xl mx-auto">
              <div className="text-center space-y-2">
                <div className={`text-3xl font-bold ${theme === 'dark' ? 'text-blue-300' : 'text-white'}`}>99.2%</div>
                <div className={theme === 'dark' ? 'text-blue-300' : 'text-blue-200'}>Accuracy Rate</div>
              </div>
              <div className="text-center space-y-2">
                <div className={`text-3xl font-bold ${theme === 'dark' ? 'text-blue-300' : 'text-white'}`}>24/7</div>
                <div className={theme === 'dark' ? 'text-blue-300' : 'text-blue-200'}>Monitoring</div>
              </div>
              <div className="text-center space-y-2">
                <div className={`text-3xl font-bold ${theme === 'dark' ? 'text-blue-300' : 'text-white'}`}>10ms</div>
                <div className={theme === 'dark' ? 'text-blue-300' : 'text-blue-200'}>Response Time</div>
              </div>
              <div className="text-center space-y-2">
                <div className={`text-3xl font-bold ${theme === 'dark' ? 'text-blue-300' : 'text-white'}`}>100+</div>
                <div className={theme === 'dark' ? 'text-blue-300' : 'text-blue-200'}>Active Sites</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}