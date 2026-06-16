import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Snowflake as SnowflakeIcon, 
  RotateCcw,
  Sparkles,
  Navigation,
  Compass,
  Layers,
  ChevronRight
} from 'lucide-react';
import { SimulationType, Particle } from '../types';
import Snowflake from './Snowflake';
import Balloon from './Balloon';

export default function SimulationControls() {
  const [simulationType, setSimulationType] = useState<SimulationType>('none');
  const [secondsRemaining, setSecondsRemaining] = useState<number>(0);
  const [particles, setParticles] = useState<Particle[]>([]);

  // Smooth ticking timer for exact 5.0 seconds
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (simulationType !== 'none' && secondsRemaining > 0) {
      timer = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 0.1) {
            clearInterval(timer);
            setSimulationType('none');
            setParticles([]);
            return 0;
          }
          return Math.round((prev - 0.1) * 10) / 10;
        });
      }, 100);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [simulationType, secondsRemaining]);

  const resetSimulation = () => {
    setSimulationType('none');
    setSecondsRemaining(0);
    setParticles([]);
  };

  const startSnowflakes = () => {
    resetSimulation();
    
    // Set state
    setSimulationType('snowflakes');
    setSecondsRemaining(5.0);
    
    // Create random snowflakes
    const list: Particle[] = [];
    const snowflakeColors = [
      '#e0f2fe', // sky-100
      '#bae6fd', // sky-200
      '#93c5fd', // blue-300
      '#bfdbfe', // blue-200
      '#f0fdf4', // mint-tint
      '#ffffff', // pure white
    ];

    // Generate 35 snowflakes with distributed randomized entry coordinates and delays
    for (let i = 0; i < 35; i++) {
      const color = snowflakeColors[Math.floor(Math.random() * snowflakeColors.length)];
      list.push({
        id: `sf-${i}-${Date.now()}`,
        type: 'snowflake',
        x: 3 + Math.random() * 94, // 3% to 97% to stay inside bounds
        size: 18 + Math.random() * 12, // Medium size range (18px to 30px)
        speed: 3.2 + Math.random() * 1.6, // Speeds distributed to look natural
        delay: Math.random() * 3.8, // Distributed delays (leaves safety margins within 5s window)
        color,
        swayRange: 12 + Math.random() * 20, // 12px to 32px
        opacity: 0.65 + Math.random() * 0.35,
      });
    }

    setParticles(list);
  };

  const startBalloons = () => {
    resetSimulation();
    
    setSimulationType('balloons');
    setSecondsRemaining(5.0);
    
    // Custom executive balloon palette
    const elegantColors = [
      '#991b1b', // Burgundy Red
      '#1e3a8a', // Deep Royal Blue
      '#065f46', // Emerald Sage
      '#b45309', // Classic Amber / Ochre
      '#6b21a8', // Imperial Velvet Purple
      '#475569', // Slate Gray
      '#0f172a', // Charcoal Pearl
    ];

    const list: Particle[] = [];
    
    // Generate 30 balloons with distributed coordinates and delays
    for (let i = 0; i < 30; i++) {
      const color = elegantColors[Math.floor(Math.random() * elegantColors.length)];
      list.push({
        id: `bl-${i}-${Date.now()}`,
        type: 'balloon',
        x: 5 + Math.random() * 90, // 5% to 95%
        size: 46 + Math.random() * 12, // Medium balloons (46px to 58px width)
        speed: 3.5 + Math.random() * 1.5, // Natural ascent speed
        delay: Math.random() * 3.8, // Distributed loading delays
        color,
        swayRange: 15 + Math.random() * 25, // 15px to 40px
        opacity: 0.85 + Math.random() * 0.12,
      });
    }

    setParticles(list);
  };

  return (
    <div id="simulation-viewport" className="relative min-h-screen bg-stone-50 text-stone-800 font-sans overflow-hidden flex flex-col justify-between">
      {/* Dynamic Animated Particles Layer */}
      <div id="animation-canvas-layer" className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <AnimatePresence mode="popLayout">
          {particles.map((particle) => (
            particle.type === 'snowflake' ? (
              <Snowflake key={particle.id} particle={particle} />
            ) : (
              <Balloon key={particle.id} particle={particle} />
            )
          ))}
        </AnimatePresence>
      </div>

      {/* Elegant Header - Architectural Minimalist Style */}
      <header id="app-header" className="w-full max-w-7xl mx-auto px-6 py-6 md:py-8 flex justify-between items-center border-b border-stone-200/80 backdrop-blur-md bg-stone-50/70 z-20">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-stone-900 text-white rounded-lg transition-transform duration-300 hover:scale-105">
            <Compass className="w-5 height-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-stone-900">Dynamics Console</h1>
            <p className="text-xs text-stone-400 font-mono">MODEL.01 / ENVIRONMENT SIMULATOR</p>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center space-x-4 text-xs font-mono text-stone-500">
          <div className="flex items-center space-x-1.5">
            <span className={`w-2 h-2 rounded-full ${simulationType !== 'none' ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
            <span>SYS: {simulationType !== 'none' ? 'ACTIVE' : 'READY'}</span>
          </div>
          <span className="text-stone-300">|</span>
          <span>TIME: UTC {new Date().toISOString().substring(11, 19)}</span>
        </div>
      </header>

      {/* Main Workspace Frame */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-6 py-12 flex flex-col lg:flex-row items-center justify-center gap-12 z-20">
        
        {/* Left Section: Information Board and Instructions */}
        <div id="info-section" className="w-full lg:w-1/2 flex flex-col justify-center space-y-6 md:pr-6">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest font-mono text-stone-400 font-semibold">Interactive Fluid Dynamics</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-stone-900 leading-tight">
              A minimalist study in <span className="font-serif italic text-stone-700">physics-based</span> animation loops.
            </h2>
          </div>
          
          <p className="text-stone-600 text-sm leading-relaxed max-w-lg">
            This premium dashboard demonstrates seamless kinematic simulation using customized SVG vectors. 
            Select either fluid motion vectors to generate reactive models falling elegantly or rising into the upper atmospheric boundary.
          </p>

          {/* Technical Specifications Spec-sheet */}
          <div className="border border-stone-200 rounded-lg p-5 bg-white shadow-sm max-w-lg space-y-4">
            <h3 className="text-xs font-mono text-stone-400 uppercase tracking-widest border-b border-stone-100 pb-2">Technical Matrix Parameters</h3>
            
            <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-xs text-stone-600 font-mono">
              <div className="flex justify-between border-b border-stone-100/60 pb-1">
                <span className="text-stone-400">PARTICLE SCALE:</span> 
                <span className="text-stone-800 font-semibold">MEDIUM</span>
              </div>
              <div className="flex justify-between border-b border-stone-100/60 pb-1">
                <span className="text-stone-400">CYCLE INTERVAL:</span>
                <span className="text-stone-800 font-semibold">5.0 SECONDS</span>
              </div>
              <div className="flex justify-between border-b border-stone-100/60 pb-1 col-span-2">
                <span className="text-stone-400 font-mono">COEFFICIENT ENGINE:</span>
                <span className="text-emerald-600 font-semibold">HARDWARE-ACCELERATED</span>
              </div>
            </div>
            
            <div className="flex items-start gap-2.5 pt-1 text-xs text-stone-500">
              <Layers className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
              <span>Reset parameters can be triggered instantly at any point during active operations.</span>
            </div>
          </div>
        </div>

        {/* Right Section: Interactive Control Panel Module */}
        <div id="interactive-card-panel" className="w-full lg:w-1/2 flex justify-center">
          <div className="w-full max-w-md bg-white border border-stone-200 shadow-xl rounded-2xl p-6 md:p-8 relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-stone-300">
            {/* Elegant Top Border bar representing status */}
            <div className={`absolute top-0 left-0 right-0 h-1.5 transition-colors duration-500 ${
              simulationType === 'snowflakes' ? 'bg-sky-400' : 
              simulationType === 'balloons' ? 'bg-red-500' : 'bg-stone-300'
            }`} />

            <div className="space-y-6">
              {/* Telemetry Status Monitor LCD */}
              <div className="bg-stone-900 text-stone-100 rounded-xl p-5 font-mono relative overflow-hidden shadow-inner">
                <div className="absolute top-0 right-0 w-24 h-24 bg-stone-800/30 rounded-full blur-2xl pointer-events-none" />
                
                <div className="flex justify-between items-center text-stone-400 text-[10px] uppercase tracking-widest mb-4">
                  <span>TELEMETRY MONITOR</span>
                  <span className="flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${simulationType !== 'none' ? 'bg-amber-400 animate-ping' : 'bg-emerald-400'}`} />
                    {simulationType !== 'none' ? 'STREAMING' : 'IDLE_OFFLINE'}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-xs text-stone-400 block">CURRENT SELECTION STATUS</span>
                  <div className="text-xl font-medium tracking-tight text-white flex items-center justify-between">
                    <div>
                      {simulationType === 'none' && 'CONSOLE IDLE'}
                      {simulationType === 'snowflakes' && '❄️ DEPOSITED CRYSTALS'}
                      {simulationType === 'balloons' && '🎈 THERMAL BALLOONS'}
                    </div>
                    {secondsRemaining > 0 && (
                      <span className="text-amber-400 text-sm font-semibold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        {secondsRemaining.toFixed(1)}s left
                      </span>
                    )}
                  </div>
                </div>

                {/* Simulated Waveform Bar Gauge */}
                <div className="mt-4 pt-3 border-t border-stone-800 flex items-center gap-3">
                  <span className="text-[10px] text-stone-400 shrink-0">WAVE STACK</span>
                  <div className="flex-1 h-2 bg-stone-800 rounded overflow-hidden flex">
                    <motion.div
                      className={`h-full transition-all duration-300 ${
                        simulationType === 'snowflakes' ? 'bg-sky-400' : 
                        simulationType === 'balloons' ? 'bg-red-500' : 'bg-stone-700'
                      }`}
                      style={{ width: `${secondsRemaining * 20}%` }}
                      initial={{ width: '0%' }}
                      animate={{ width: `${(secondsRemaining / 5.0) * 100}%` }}
                      transition={{ ease: 'linear' }}
                    />
                  </div>
                </div>
              </div>

              {/* Simulation Action Controls Header */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono uppercase text-stone-400 tracking-wider">Execute Simulation Models</h3>
                <p className="text-xs text-stone-500">Initiate dynamic particles layers. Selected animation executes for exactly 5.0 seconds.</p>
              </div>

              {/* Action Buttons Stack */}
              <div className="grid grid-cols-2 gap-3.5">
                {/* Snowflakes Trigger */}
                <button
                  id="btn-snowflakes"
                  onClick={startSnowflakes}
                  disabled={simulationType === 'snowflakes'}
                  className={`relative overflow-hidden group flex flex-col justify-between items-start text-left p-4 rounded-xl border transition-all duration-300 ${
                    simulationType === 'snowflakes'
                      ? 'border-sky-300 bg-sky-50/40 text-sky-900'
                      : 'border-stone-200 hover:border-sky-300 hover:bg-stone-50/50 text-stone-800 cursor-pointer'
                  }`}
                >
                  <div className="absolute top-2 right-2 opacity-15 group-hover:scale-110 group-hover:opacity-40 transition-transform duration-300">
                    <SnowflakeIcon className="w-8 h-8 text-sky-900" />
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center mb-6">
                    <SnowflakeIcon className="w-4 h-4 text-sky-700" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider font-mono text-stone-400 font-semibold group-hover:text-stone-500">01. Crystals</span>
                    <h4 className="text-sm font-semibold tracking-tight block">Snowflakes</h4>
                  </div>
                </button>

                {/* Balloons Trigger */}
                <button
                  id="btn-balloons"
                  onClick={startBalloons}
                  disabled={simulationType === 'balloons'}
                  className={`relative overflow-hidden group flex flex-col justify-between items-start text-left p-4 rounded-xl border transition-all duration-300 ${
                    simulationType === 'balloons'
                      ? 'border-red-300 bg-red-50/40 text-red-900'
                      : 'border-stone-200 hover:border-red-300 hover:bg-stone-50/50 text-stone-800 cursor-pointer'
                  }`}
                >
                  <div className="absolute top-2 right-2 opacity-15 group-hover:scale-110 group-hover:opacity-40 transition-transform duration-300">
                    {/* Plain beautiful circular vector for balloon hint */}
                    <svg className="w-8 h-8 fill-red-800" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" />
                    </svg>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center mb-6">
                    {/* SVG balloon miniature */}
                    <svg className="w-4 h-4 fill-red-700 overflow-visible" viewBox="0 0 100 100">
                      <ellipse cx="50" cy="45" rx="35" ry="40" />
                      <polygon points="45,85 55,85 50,92" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider font-mono text-stone-400 font-semibold group-hover:text-stone-500">02. Thermal</span>
                    <h4 className="text-sm font-semibold tracking-tight block">Balloons</h4>
                  </div>
                </button>
              </div>

              {/* Reset Control Panel Button */}
              <div className="pt-2 border-t border-stone-100">
                <button
                  id="btn-reset"
                  onClick={resetSimulation}
                  className="w-full relative flex items-center justify-center gap-2 py-3 px-4 bg-stone-900 hover:bg-stone-800 text-stone-200 active:bg-black rounded-lg text-xs font-mono font-medium transition-all duration-300 shadow hover:shadow-md cursor-pointer group"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-stone-400 group-hover:rotate-45 transition-transform duration-300" />
                  <span>CESSATION / EMERGENCY RESET</span>
                </button>
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* Elegant Standard Slate Footer */}
      <footer id="app-footer" className="w-full max-w-7xl mx-auto px-6 py-5 border-t border-stone-200/80 shrink-0 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-3 z-20">
        <p className="text-[11px] font-mono text-stone-400">
          FORMAL ATMOSPHERE CONTROLLER © SYSTEM.09 // CLOUD PRESET PREVIEW
        </p>
        <div className="flex gap-4 text-[11px] font-mono text-stone-400">
          <span className="hover:text-stone-600 transition-colors cursor-default">TERMS</span>
          <span>•</span>
          <span className="hover:text-stone-600 transition-colors cursor-default">INTEGRATION DIRECTIVE</span>
        </div>
      </footer>
    </div>
  );
}
