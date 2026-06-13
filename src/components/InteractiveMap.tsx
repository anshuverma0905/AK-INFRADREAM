import React, { useState } from "react";
import { Project } from "../types";
import { REAL_ESTATE_PROJECTS } from "../data";
import { MapPin, ZoomIn, ZoomOut, Compass, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Mock coordinate grids for key cities to draw on our stylish vector stage
const MAP_COORDINATES: Record<string, { x: number; y: number; label: string; state: string }> = {
  "Prayagraj": { x: 38, y: 32, label: "Prayagraj HQ (U.P.)", state: "Uttar Pradesh" },
  "Varanasi": { x: 48, y: 34, label: "Varanasi Ring Road (U.P.)", state: "Uttar Pradesh" },
  "Patna": { x: 70, y: 36, label: "Patna Smart Central (Bihar)", state: "Bihar" },
  "Gaya": { x: 72, y: 46, label: "Bodhgaya Palms (Bihar)", state: "Bihar" },
  "Rewa": { x: 28, y: 55, label: "Rewa Outer Link (M.P.)", state: "Madhya Pradesh" },
  "Satna": { x: 20, y: 53, label: "Satna Highway (M.P.)", state: "Madhya Pradesh" },
};

export default function InteractiveMap() {
  const [selectedState, setSelectedState] = useState<"All" | "Uttar Pradesh" | "Bihar" | "Madhya Pradesh">("All");
  const [hoveredPin, setHoveredPin] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(REAL_ESTATE_PROJECTS[0]);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleZoom = (direction: "in" | "out") => {
    if (direction === "in" && zoomLevel < 2) setZoomLevel((prev) => prev + 0.25);
    if (direction === "out" && zoomLevel > 0.75) setZoomLevel((prev) => prev - 0.25);
  };

  const handleReset = () => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    setSelectedState("All");
  };

  // Filter coordinates based on state choice
  const activeCities = Object.keys(MAP_COORDINATES).filter((city) => {
    if (selectedState === "All") return true;
    return MAP_COORDINATES[city].state === selectedState;
  });

  const getCityProject = (cityName: string): Project | undefined => {
    return REAL_ESTATE_PROJECTS.find(p => p.city.toLowerCase().includes(cityName.toLowerCase()));
  };

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8" id="interactive-map-sec">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-4">
        <div>
          <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 animate-spin" /> Interactive Land Geoscape
          </span>
          <h3 className="font-serif text-2xl md:text-3xl text-white mt-1">
            Dynamic Growth & Project Mapping
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            Interactive routing across high-appreciation corridors of North & Central India
          </p>
        </div>

        {/* State filters */}
        <div className="flex flex-wrap gap-2">
          {(["All", "Uttar Pradesh", "Bihar", "Madhya Pradesh"] as const).map((st) => (
            <button
              key={st}
              onClick={() => setSelectedState(st)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all border ${
                selectedState === st
                  ? "bg-[#D4AF37] text-black border-[#D4AF37] shadow-lg shadow-amber-500/10"
                  : "bg-black/40 text-gray-400 border-white/5 hover:border-[#D4AF37]/40 hover:text-white"
              }`}
            >
              {st === "All" ? "All States Presence" : st}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Dynamic Cartography Stage */}
        <div className="lg:col-span-8 bg-black/60 rounded-xl relative border border-white/5 overflow-hidden h-[340px] md:h-[450px] flex items-center justify-center">
          
          {/* Subtle Grid overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#d4af37_0.6px,transparent_0.6px)] [background-size:24px_24px] opacity-15" />
          
          {/* Compass Rose */}
          <div className="absolute right-4 bottom-4 text-white/10 pointer-events-none flex flex-col items-center">
            <Compass className="w-16 h-16" />
            <span className="text-[10px] uppercase font-mono tracking-widest">N 25.4358° E 81.8463°</span>
          </div>

          {/* Zoom controls */}
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-1 bg-black/80 border border-white/10 rounded-lg p-1">
            <button onClick={() => handleZoom("in")} className="p-2 text-gray-400 hover:text-white hover:bg-neutral-800 rounded transition-all" title="Zoom In">
              <ZoomIn className="w-4 h-4" />
            </button>
            <button onClick={() => handleZoom("out")} className="p-2 text-gray-400 hover:text-white hover:bg-neutral-800 rounded transition-all" title="Zoom Out">
              <ZoomOut className="w-4 h-4" />
            </button>
            <button onClick={handleReset} className="text-[10px] px-2 py-1 text-amber-500 hover:text-amber-400 font-mono" title="Reset View">
              RESET
            </button>
          </div>

          <div className="absolute top-4 right-4 text-[10px] font-mono text-gray-500 bg-black/60 border border-white/5 px-3 py-1 rounded-full flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
            {activeCities.length} ACTIVE CLUSTER POINTS
          </div>

          {/* Golden Interactive Geoscape Map Container */}
          <div 
            className="w-full h-full relative transition-transform duration-500 ease-out"
            style={{
              transform: `scale(${zoomLevel})`,
              transformOrigin: "center center",
            }}
          >
            {/* Highly customized gold-lined abstract map of UP-Bihar-MP regions */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-neutral-800 opacity-90 select-none pointer-events-none">
              {/* Abstract Uttar Pradesh boundary representation */}
              <motion.path 
                d="M15,20 L30,12 L50,18 L60,15 L65,28 L55,42 L45,45 L35,40 L25,44 L15,35 Z"
                fill={selectedState === "Uttar Pradesh" ? "rgba(212, 175, 55, 0.08)" : "rgba(255, 255, 255, 0.02)"}
                stroke={selectedState === "Uttar Pradesh" ? "#D4AF37" : "rgba(212, 175, 55, 0.25)"}
                strokeWidth={selectedState === "Uttar Pradesh" ? 0.6 : 0.3}
                className="transition-all duration-300"
              />
              {/* Abstract Bihar boundary representation */}
              <motion.path 
                d="M58,22 L72,20 L88,18 L92,30 L85,48 L75,54 L62,45 L60,35 Z"
                fill={selectedState === "Bihar" ? "rgba(212, 175, 55, 0.08)" : "rgba(255, 255, 255, 0.02)"}
                stroke={selectedState === "Bihar" ? "#D4AF37" : "rgba(212, 175, 55, 0.25)"}
                strokeWidth={selectedState === "Bihar" ? 0.6 : 0.3}
                className="transition-all duration-300"
              />
              {/* Abstract Madhya Pradesh boundary representation */}
              <motion.path 
                d="M10,48 L22,46 L38,42 L52,44 L58,48 L62,55 L58,72 L42,78 L26,75 L8,65 Z"
                fill={selectedState === "Madhya Pradesh" ? "rgba(212, 175, 55, 0.08)" : "rgba(255, 255, 255, 0.02)"}
                stroke={selectedState === "Madhya Pradesh" ? "#D4AF37" : "rgba(212, 175, 55, 0.25)"}
                strokeWidth={selectedState === "Madhya Pradesh" ? 0.6 : 0.3}
                className="transition-all duration-300"
              />

              {/* State labels */}
              <text x="32" y="22" fill="rgba(255,255,255,0.2)" fontSize="2.5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.1">UTTAR PRADESH</text>
              <text x="70" y="27" fill="rgba(255,255,255,0.2)" fontSize="2.5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.1">BIHAR</text>
              <text x="24" y="62" fill="rgba(255,255,255,0.2)" fontSize="2.5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.1">MADHYA PRADESH</text>
            </svg>

            {/* Render Pulsating City Points */}
            {activeCities.map((city) => {
              const coord = MAP_COORDINATES[city];
              const project = getCityProject(city);
              const isHovered = hoveredPin === city;
              const isCurrentlyActive = activeProject?.city === city;

              return (
                <div
                  key={city}
                  className="absolute pointer-events-auto cursor-pointer"
                  style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
                  onMouseEnter={() => setHoveredPin(city)}
                  onMouseLeave={() => setHoveredPin(null)}
                  onClick={() => project && setActiveProject(project)}
                >
                  {/* Bouncing Gold Pin */}
                  <div className="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2 group">
                    {/* Pulsing glow halos */}
                    <div className={`absolute w-8 h-8 rounded-full bg-amber-500/25 animate-ping transition-all ${
                      isCurrentlyActive ? "opacity-100 scale-125" : "opacity-40"
                    }`} />
                    <div className={`absolute w-4 h-4 rounded-full bg-amber-500/40 animate-pulse transition-all`} />

                    {/* Pin element */}
                    <div className={`relative p-1 rounded-full border transition-all ${
                      isCurrentlyActive 
                        ? "bg-[#D4AF37] text-black scale-125 shadow-lg shadow-amber-500/40 border-white" 
                        : "bg-black text-[#D4AF37] border-amber-500/30 group-hover:bg-[#D4AF37] group-hover:text-black group-hover:scale-110"
                    }`}>
                      <MapPin className="w-3.5 h-3.5" />
                    </div>

                    {/* Popover label */}
                    <div className={`absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-neutral-900/95 border border-[#D4AF37]/30 text-white text-[10px] py-1 px-2.5 rounded shadow-xl transition-all duration-200 ${
                      isHovered || isCurrentlyActive ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-1"
                    }`}>
                      <span className="font-semibold block text-center text-amber-400">{city}</span>
                      <span className="text-[8px] text-gray-400">{coord.label}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Project Quick Readout Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {activeProject ? (
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="glass-panel rounded-xl p-5 flex-grow flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 rounded-lg overflow-hidden border border-white/15 mb-4 group">
                    <img 
                      src={activeProject.droneImage} 
                      alt={activeProject.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <span className="absolute bottom-2 left-2 text-[10px] font-mono tracking-wider uppercase text-amber-400 bg-black/80 px-2 py-0.5 rounded border border-amber-400/20">
                      {activeProject.state}
                    </span>
                    <span className={`absolute top-2 right-2 text-[9px] font-mono px-2 py-0.5 rounded font-bold ${
                      activeProject.status === "New Launch" ? "bg-red-950/95 text-red-400 border border-red-500/20" :
                      activeProject.status === "Sold Out" ? "bg-neutral-800 text-gray-400" : "bg-emerald-950/95 text-emerald-400 border border-emerald-500/20"
                    }`}>
                      {activeProject.status}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono tracking-widest uppercase text-amber-500 font-semibold">
                    {activeProject.category} DEVELOPMENT
                  </span>
                  <h4 className="font-serif text-[19px] leading-snug text-white mt-1">
                    {activeProject.name}
                  </h4>
                  <p className="text-gray-400 text-xs mt-2 line-clamp-3">
                    {activeProject.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-[10px] text-gray-500 block">Pricing Guide</span>
                      <span className="text-xs font-bold text-amber-400 block mt-0.5">{activeProject.pricing.priceRange}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 block">Expected Growth</span>
                      <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 mt-0.5">
                        +{activeProject.investmentRoi.expectedAppreciationYearlyPercent}% <span className="text-[9px] text-gray-500 font-normal">ROI / yr</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4">
                  <a
                    href="#portfolio-sect"
                    className="w-full text-center py-2.5 rounded font-mono text-[10px] tracking-widest uppercase font-bold text-black bg-[#D4AF37] hover:bg-amber-400 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-amber-500/20"
                  >
                    View Project Dossier <Sparkles className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ) : (
              <div className="flex-grow flex items-center justify-center text-center text-gray-500 bg-black/20 rounded-xl p-8 border border-dashed border-white/10">
                <p className="text-xs font-mono">Hover or tap on interactive coordinates to fetch localized investment cards</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
