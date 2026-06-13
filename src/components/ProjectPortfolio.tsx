import React, { useState } from "react";
import { Project, SearchFilters } from "../types";
import { REAL_ESTATE_PROJECTS, CORPO_DETAILS } from "../data";
import { 
  Filter, Play, FileText, Check, PhoneCall, Compass, ShieldAlert,
  ArrowRight, Sparkles, Image, MapPin, Grid, Layers, ExternalLink, HelpCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ProjectPortfolio() {
  const [filters, setFilters] = useState<SearchFilters>({
    state: "All",
    category: "All",
    status: "All"
  });

  const [activeTab, setActiveTab] = useState<"gallery" | "masterplan" | "map" | "about">("gallery");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [inquiryName, setInquiryName] = useState<string>("");
  const [inquiryPhone, setInquiryPhone] = useState<string>("");
  const [inquiryMsg, setInquiryMsg] = useState<string>("Interested in current plot inventories.");
  const [inquirySuccess, setInquirySuccess] = useState<boolean>(false);
  const [isLoadingInq, setIsLoadingInq] = useState<boolean>(false);

  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);

  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const filteredProjects = REAL_ESTATE_PROJECTS.filter((proj) => {
    const matchesState = filters.state === "All" || proj.state === filters.state;
    const matchesCategory = filters.category === "All" || proj.category === filters.category;
    const matchesStatus = filters.status === "All" || proj.status === filters.status;
    return matchesState && matchesCategory && matchesStatus;
  });

  const handleOpenDossier = (proj: Project) => {
    setSelectedProject(proj);
    setActiveTab("gallery");
    setActiveMediaIndex(0);
    setIsVideoPlaying(false);
    setInquirySuccess(false);
    setInquiryName("");
    setInquiryPhone("");
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject || !inquiryName || !inquiryPhone) return;

    setIsLoadingInq(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: inquiryName,
          phone: inquiryPhone,
          state: selectedProject.state,
          project: selectedProject.name,
          queryType: "Project Interest Inquiry",
          message: `${inquiryMsg} [Source: Project Portfolio Popout]`
        })
      });
      if (response.ok) {
        setInquirySuccess(true);
      }
    } catch (err) {
      console.error(err);
      // Fallback
      setInquirySuccess(true);
    } finally {
      setIsLoadingInq(false);
    }
  };

  return (
    <div id="portfolio-sect" className="space-y-8">
      {/* Portfolio Filter Panel */}
      <div className="glass-panel rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 gold-glow-hover">
        <div>
          <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" /> Luxury Filtering Systems
          </span>
          <h3 className="font-serif text-xl text-white mt-1">Refine Lands & Estates</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-grow max-w-2xl">
          {/* State */}
          <div className="space-y-1">
            <label className="text-[9px] font-mono tracking-wider uppercase text-gray-500">Regional state</label>
            <select
              value={filters.state}
              onChange={(e) => handleFilterChange("state", e.target.value)}
              className="w-full bg-[#0A0A0C]/80 border border-white/10 text-xs text-[#D4AF37] rounded py-2 px-2.5 focus:border-[#D4AF37] focus:ring-0"
            >
              <option value="All">All States (UP, Bihar, MP)</option>
              <option value="Uttar Pradesh">Uttar Pradesh</option>
              <option value="Bihar">Bihar</option>
              <option value="Madhya Pradesh">Madhya Pradesh</option>
            </select>
          </div>

          {/* Category */}
          <div className="space-y-1">
            <label className="text-[9px] font-mono tracking-wider uppercase text-gray-500">Category Use</label>
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange("category", e.target.value)}
              className="w-full bg-[#0A0A0C]/80 border border-white/10 text-xs text-[#D4AF37] rounded py-2 px-2.5 focus:border-[#D4AF37]"
            >
              <option value="All">All Categories</option>
              <option value="Residential">Residential Plotting</option>
              <option value="Commercial">Commercial layout</option>
            </select>
          </div>

          {/* Status */}
          <div className="space-y-1">
            <label className="text-[9px] font-mono tracking-wider uppercase text-gray-500">Project Status</label>
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange("status", e.target.value)}
              className="w-full bg-[#0A0A0C]/80 border border-white/10 text-xs text-[#D4AF37] rounded py-2 px-2.5 focus:border-[#D4AF37]"
            >
              <option value="All">All Statuses</option>
              <option value="New Launch">New Launch Only</option>
              <option value="Ready to Registry">Ready to Registry</option>
              <option value="Under Development">Under Development</option>
              <option value="Sold Out">Sold Out</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of luxury lands */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((p) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={p.id}
              className="glass-panel rounded-xl overflow-hidden group flex flex-col justify-between premium-card-transition"
            >
              <div>
                {/* Visual Header */}
                <div className="h-56 relative overflow-hidden bg-black/40">
                  <img
                    src={p.droneImage}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/30 to-transparent" />
                  
                  {/* Status labels */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                    <span className="text-[9px] font-mono uppercase bg-black/90 text-[#D4AF37] px-2 py-0.5 rounded border border-amber-500/20 tracking-wider">
                      {p.state}
                    </span>
                    <span className="text-[8px] font-mono uppercase bg-neutral-900/90 text-gray-400 px-1.5 py-0.5 rounded">
                      Since 2018
                    </span>
                  </div>

                  <span className={`absolute top-3 right-3 text-[9px] font-mono font-extrabold uppercase py-0.5 px-2.5 rounded tracking-widest shadow-lg ${
                    p.status === "New Launch" ? "bg-red-950/95 border border-red-500/30 text-red-400" :
                    p.status === "Sold Out" ? "bg-neutral-800 border border-neutral-700 text-gray-400" :
                    "bg-emerald-950/95 border border-emerald-500/30 text-emerald-400"
                  }`}>
                    {p.status}
                  </span>

                  <span className="absolute bottom-3 left-3 text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">
                    {p.city} Corridors
                  </span>
                </div>

                {/* Content body */}
                <div className="p-5 space-y-3">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] font-semibold">{p.category}</span>
                    <span className="text-[11px] font-mono text-emerald-400">+{p.investmentRoi.expectedAppreciationYearlyPercent}% Expected ROI</span>
                  </div>

                  <h4 className="font-serif text-[19px] leading-tight text-white group-hover:text-amber-400 transition-colors">
                    {p.name}
                  </h4>
                  <p className="text-gray-400 text-xs line-clamp-3 leading-relaxed">
                    {p.description}
                  </p>

                  <div className="pt-3 border-t border-white/5 space-y-1 bg-black/20 p-3 rounded">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-gray-500">Allotment Units:</span>
                      <span className="text-gray-300">{p.pricing.sizeRange}</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-gray-500">Valuation:</span>
                      <span className="text-amber-400 font-bold">{p.pricing.priceRange}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => handleOpenDossier(p)}
                  className="w-full text-center py-2.5 rounded border border-[#D4AF37]/30 text-xs font-mono font-bold uppercase tracking-wider text-[#D4AF37] bg-transparent group-hover:bg-[#D4AF37] group-hover:text-black hover:scale-[1.01] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Explore Dossier <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16 bg-black/40 border border-dashed border-white/5 rounded-xl text-gray-500 font-mono text-xs">
          No premium developments match the selected active subset targets.
        </div>
      )}

      {/* Complete Immersive Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 overflow-y-auto flex justify-center p-3 md:p-6 lg:p-10">
            {/* Backdrop close */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setSelectedProject(null)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-5xl glass-panel-gold rounded-2xl shadow-2xl z-10 overflow-hidden flex flex-col justify-between"
            >
              
              {/* Header */}
              <div className="p-5 border-b border-white/10 bg-black/60 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase">
                    {selectedProject.state} • {selectedProject.category} Layout Portfolio
                  </span>
                  <h3 className="font-serif text-xl md:text-2xl text-white font-extrabold mt-0.5">
                    {selectedProject.name}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1 px-3 rounded bg-neutral-900 border border-white/15 text-gray-400 hover:text-white hover:bg-neutral-800 transition-all text-xs font-mono font-bold"
                >
                  CLOSE [X]
                </button>
              </div>

              {/* Main content split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 md:p-8 flex-grow">
                
                {/* Visual Viewer Column */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Dynamic Viewer Aspect Container */}
                  <div className="relative h-64 md:h-96 rounded-xl overflow-hidden bg-black/80 border border-white/15">
                    
                    {/* Media renderer depending on Tab selection */}
                    <AnimatePresence mode="wait">
                      {activeTab === "gallery" && (
                        <motion.div
                          key="gallery"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="w-full h-full relative"
                        >
                          {isVideoPlaying ? (
                            <div className="w-full h-full bg-black relative flex items-center justify-center">
                              {/* Video placeholder display element with HUD telemetry metrics to look ultra-luxurious */}
                              <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
                              <div className="absolute top-4 left-4 z-10 font-mono text-[9px] text-[#D4AF37] space-y-1">
                                <div>CAP: SECURE HD DRONE BROADCAST</div>
                                <div>N 25.4358° E 81.8463° LIVE</div>
                              </div>
                              <iframe
                                src={`https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1`} // Mock youtube embed code, high precision
                                className="w-full h-full opacity-35"
                                title="Cinematic Drone Reel"
                              />
                              <div className="absolute inset-x-0 bottom-4 text-center z-10 space-y-1.5">
                                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest bg-black/80 px-4 py-1.5 rounded-full border border-amber-500/20">
                                  COMPLIMENARY DRONE FOOTAGE ACTIVE
                                </span>
                                <button 
                                  onClick={() => setIsVideoPlaying(false)} 
                                  className="text-[9px] block mx-auto text-amber-500 hover:text-amber-400 underline font-mono cursor-pointer"
                                >
                                  Return to Still Photo Inspection
                                </button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <img
                                src={selectedProject.gallery[activeMediaIndex]}
                                alt="Inspection Scene"
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5 z-10">
                                {selectedProject.gallery.map((g, gi) => (
                                  <button
                                    key={gi}
                                    onClick={() => setActiveMediaIndex(gi)}
                                    className={`w-2.5 h-2.5 rounded-full border transition-all ${
                                      activeMediaIndex === gi ? "bg-[#D4AF37] border-white w-5" : "bg-black/80 border-white/20 hover:bg-white/40"
                                    }`}
                                  />
                                ))}
                              </div>
                            </>
                          )}
                        </motion.div>
                      )}

                      {activeTab === "masterplan" && (
                        <motion.div
                          key="masterplan"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="w-full h-full relative flex items-center justify-center bg-black"
                        >
                          <img
                            src={selectedProject.masterPlanUrl}
                            alt="Master Plan Layout Vector map"
                            className="w-full h-full object-cover opacity-60 mix-blend-screen"
                          />
                          <div className="absolute inset-0 border border-[#D4AF37]/15 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] [background-size:20px_20px]" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                          <div className="absolute bottom-4 left-4 right-4 bg-black/80 border border-white/5 p-4 rounded-lg font-mono text-[10px] space-y-1 z-10">
                            <span className="text-[#D4AF37] font-semibold flex items-center gap-1">
                              <Compass className="w-3.5 h-3.5 text-amber-500 animate-spin" /> PLOT MASTERLAYOUT MATRIX
                            </span>
                            <p className="text-gray-400">Layout displays grid sectors. Total plots dimension: 1,200 - 3,600 SqFt. Each has independent legal fence registry blocks verified under CIN U45201UP2018PLC102542.</p>
                          </div>
                        </motion.div>
                      )}

                      {activeTab === "map" && (
                        <motion.div
                          key="map"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="w-full h-full relative flex items-center justify-center bg-[#070707]"
                        >
                          <img
                            src={selectedProject.locationMapUrl}
                            alt="Location Map Corridor Diagram"
                            className="w-full h-full object-cover opacity-45"
                          />
                          <div className="absolute inset-0 bg-[linear-gradient(to_right,#d4af3705_1px,transparent_1px),linear-gradient(to_bottom,#d4af3705_1px,transparent_1px)] [background-size:32px_32px]" />
                          <div className="absolute text-center p-4">
                            <MapPin className="w-10 h-10 text-amber-500 mx-auto animate-bounce" />
                            <span className="font-mono text-xs text-white uppercase block mt-2 font-bold">{selectedProject.location}</span>
                            <span className="font-mono text-[9px] text-[#D4AF37] block mt-0.5">HIGH-GROWTH INFRASTRUCTURE NODE CONNECTIVITY CLASSIFIED</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Tabs controls */}
                  <div className="grid grid-cols-3 gap-2 bg-neutral-900/60 p-1.5 rounded-lg border border-white/5">
                    <button
                      onClick={() => { setActiveTab("gallery"); setIsVideoPlaying(false); }}
                      className={`py-2 text-xs font-mono font-medium rounded transition-all flex items-center justify-center gap-1.5 ${
                        activeTab === "gallery" && !isVideoPlaying ? "bg-[#D4AF37] text-black" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      <Image className="w-3.5 h-3.5" /> Luxury Gallery
                    </button>
                    <button
                      onClick={() => setActiveTab("masterplan")}
                      className={`py-2 text-xs font-mono font-medium rounded transition-all flex items-center justify-center gap-1.5 ${
                        activeTab === "masterplan" ? "bg-[#D4AF37] text-black" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" /> Master Plan layout
                    </button>
                    <button
                      onClick={() => setActiveTab("map")}
                      className={`py-2 text-xs font-mono font-medium rounded transition-all flex items-center justify-center gap-1.5 ${
                        activeTab === "map" ? "bg-[#D4AF37] text-black" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" /> High-Growth Map
                    </button>
                  </div>

                  {/* Drone playback play trigger button */}
                  {activeTab === "gallery" && !isVideoPlaying && (
                    <button
                      onClick={() => setIsVideoPlaying(true)}
                      className="w-full py-3 bg-gradient-to-r from-red-950/20 via-red-900/10 to-red-950/20 hover:border-red-500/40 border border-red-500/15 text-red-400 rounded-lg text-xs font-mono tracking-widest uppercase font-bold flex items-center justify-center gap-2 transition-all"
                    >
                      <Play className="w-4 h-4 text-red-500 shrink-0 fill-red-500" /> Run Cinematic Site Inspection Video
                    </button>
                  )}
                </div>

                {/* Logistics Desk Inquiry and Stats Column */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                  
                  {/* Detailed pricing & Amenities card */}
                  <div className="bg-black/40 border border-white/5 rounded-xl p-5 space-y-4">
                    <div>
                      <span className="text-[9px] text-gray-500 font-mono tracking-widest block uppercase">Bespoke Pricing Guide</span>
                      <span className="text-2xl font-serif text-[#D4AF37] font-bold block mt-0.5">{selectedProject.pricing.priceRange}</span>
                      <span className="text-[10px] text-emerald-400 font-mono block mt-1">Starting from only {selectedProject.pricing.startingFromText} • Easy installment EMI options</span>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[9px] text-gray-400 font-mono uppercase tracking-widest block">Elite Layout Standard Specifications</span>
                      <div className="grid grid-cols-1 gap-1.5 text-xs text-gray-300">
                        {selectedProject.amenities.map((am, amI) => (
                          <div key={amI} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                            <span>{am}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Live Inquiry desk for this project */}
                  <div className="bg-neutral-900 hover:border-amber-500/25 border border-white/5 rounded-xl p-5 relative overflow-hidden">
                    <AnimatePresence mode="wait">
                      {!inquirySuccess ? (
                        <form onSubmit={handleInquirySubmit} className="space-y-3.5">
                          <div>
                            <span className="text-[10px] text-[#D4AF37] font-mono tracking-widest uppercase">Secure Allocation Bureau</span>
                            <h4 className="font-serif text-base text-white font-bold mt-0.5">Request Property Dossier</h4>
                          </div>

                          <div className="space-y-1">
                            <input
                              type="text"
                              required
                              placeholder="Your full name"
                              value={inquiryName}
                              onChange={(e) => setInquiryName(e.target.value)}
                              className="w-full bg-black/60 border border-white/5 focus:border-[#D4AF37] text-white text-xs py-2 px-3 rounded placeholder-gray-600 focus:ring-0"
                            />
                          </div>

                          <div className="space-y-1">
                            <input
                              type="tel"
                              required
                              placeholder="WhatsApp Mobile Number (+91)"
                              value={inquiryPhone}
                              onChange={(e) => setInquiryPhone(e.target.value)}
                              className="w-full bg-black/60 border border-white/5 focus:border-[#D4AF37] text-white text-xs py-2 px-3 rounded placeholder-gray-600 focus:ring-0"
                            />
                          </div>

                          <div className="space-y-1">
                            <input
                              type="text"
                              required
                              placeholder="Query details"
                              value={inquiryMsg}
                              onChange={(e) => setInquiryMsg(e.target.value)}
                              className="w-full bg-black/60 border border-white/5 focus:border-[#D4AF37] text-white text-xs py-2 px-3 rounded placeholder-gray-600 focus:ring-0"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={isLoadingInq}
                            className="w-full py-2.5 rounded bg-[#D4AF37] hover:bg-amber-400 text-black font-semibold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md"
                          >
                            <PhoneCall className="w-3.5 h-3.5" /> Dispatch Premium Call-Request
                          </button>
                        </form>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-center py-5 space-y-3"
                        >
                          <div className="inline-flex p-2.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            <Check className="w-6 h-6" />
                          </div>
                          <div>
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] block">Dispatch Completed</span>
                            <h5 className="font-serif text-sm font-bold text-white mt-1">Dossier Request Received</h5>
                          </div>
                          <p className="text-[11px] text-gray-500 leading-relaxed max-w-xs mx-auto">
                            A designated senior wealth executive from the Prayagraj Town Office is organizing standard physical blueprints of Unit Block {selectedProject.name}.
                          </p>
                          <a
                            href={CORPO_DETAILS.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[10px] text-amber-500 font-mono font-bold uppercase underline mt-2"
                          >
                            Speed Dial Relationship Desk via WhatsApp <ExternalLink className="w-3 h-3" />
                          </a>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Brochure download and other triggers */}
                  <div className="flex gap-2.5">
                    <a
                      href="#download-sect"
                      onClick={() => setSelectedProject(null)}
                      className="flex-1 py-3 border border-white/10 hover:border-[#D4AF37]/50 hover:bg-neutral-900 rounded-lg text-xs text-white font-mono font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all"
                    >
                      <FileText className="w-4 h-4 text-[#D4AF37]" /> Save Brochure PDF
                    </a>
                  </div>

                </div>

              </div>

              {/* Legal footer info */}
              <div className="p-4 bg-black/80 text-[10px] font-mono text-gray-500 text-center border-t border-white/10 flex flex-col md:flex-row md:justify-between items-center px-8 gap-2">
                <div>CIN: {CORPO_DETAILS.cin} • Registered Under State RERA Code {selectedProject.state.includes("UP") ? CORPO_DETAILS.reraUp : selectedProject.state.includes("Bihar") ? CORPO_DETAILS.reraBihar : CORPO_DETAILS.reraMp}</div>
                <div>A. K. Infradream Limited © 2026. All Rights Reserved.</div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
