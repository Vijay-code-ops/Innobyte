import React, { useEffect, useState } from 'react';

const FuturisticBackground: React.FC = () => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 4,
      }));
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 cyber-grid opacity-30"></div>
      
      {/* Matrix Digital Rain Effect */}
      <div className="absolute inset-0">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={`rain-${i}`}
            className="absolute w-px bg-gradient-to-b from-transparent via-green-400 to-transparent animate-digital-rain"
            style={{
              left: `${(i * 6.67)}%`,
              height: '100px',
              animationDelay: `${i * 0.2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Floating Data Streams */}
      <div className="absolute inset-0">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={`stream-${i}`}
            className="absolute text-xs font-mono text-cyan-400 opacity-20 animate-data-stream"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + i * 8}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            {'01'.repeat(Math.floor(Math.random() * 10) + 5)}
          </div>
        ))}
      </div>

      {/* Scanning Line Effect */}
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan-line opacity-60"></div>

      {/* Holographic Particles */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-particle-float opacity-40"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
              boxShadow: '0 0 6px #00ffff',
            }}
          />
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-purple-600/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-red-500/20 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-gradient-to-br from-indigo-400/15 via-cyan-400/15 to-blue-500/15 rounded-full blur-3xl animate-pulse delay-1000"></div>

      {/* Neon Circuit Lines */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-20" viewBox="0 0 1200 800">
          <defs>
            <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00ffff" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#ff00ff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ffff00" stopOpacity="0.4" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Animated Circuit Paths */}
          <path 
            d="M50,100 Q200,50 350,100 T650,100 Q800,50 950,100" 
            stroke="url(#neonGradient)" 
            strokeWidth="2" 
            fill="none" 
            filter="url(#glow)"
            className="animate-pulse"
          />
          <path 
            d="M100,300 Q300,250 500,300 T900,300" 
            stroke="url(#neonGradient)" 
            strokeWidth="1.5" 
            fill="none" 
            filter="url(#glow)"
            className="animate-pulse"
            style={{animationDelay: '1s'}}
          />
          <path 
            d="M0,500 Q150,450 300,500 T600,500 Q750,450 900,500" 
            stroke="url(#neonGradient)" 
            strokeWidth="1" 
            fill="none" 
            filter="url(#glow)"
            className="animate-pulse"
            style={{animationDelay: '2s'}}
          />
          
          {/* Circuit Nodes */}
          <circle cx="200" cy="100" r="3" fill="#00ffff" className="animate-pulse">
            <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="500" cy="300" r="3" fill="#ff00ff" className="animate-pulse">
            <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite" begin="0.5s"/>
          </circle>
          <circle cx="750" cy="500" r="3" fill="#ffff00" className="animate-pulse">
            <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite" begin="1s"/>
          </circle>
        </svg>
      </div>

      {/* Hexagonal Grid Overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          {Array.from({ length: 8 }).map((_, row) =>
            Array.from({ length: 12 }).map((_, col) => (
              <polygon
                key={`hex-${row}-${col}`}
                points="30,15 45,25 45,45 30,55 15,45 15,25"
                fill="none"
                stroke="#00ffff"
                strokeWidth="0.5"
                transform={`translate(${col * 100},${row * 86}) ${col % 2 === 1 ? 'translate(50,43)' : ''}`}
                className="animate-pulse"
                style={{animationDelay: `${(row + col) * 0.1}s`}}
              />
            ))
          )}
        </svg>
      </div>

      {/* Glowing Corner Accents */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-cyan-400/30 to-transparent rounded-br-full blur-xl"></div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-400/30 to-transparent rounded-bl-full blur-xl"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-pink-400/30 to-transparent rounded-tr-full blur-xl"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-blue-400/30 to-transparent rounded-tl-full blur-xl"></div>
    </div>
  );
};

export default FuturisticBackground;
