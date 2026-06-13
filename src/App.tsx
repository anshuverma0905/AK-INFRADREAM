import React, { useState, useEffect, useRef } from "react";
import { 
  Building, Shield, FileCheck, Coins, HelpCircle, Phone, Mail, 
  Award, Users, MapPin, Calendar, ArrowUpRight, Compass, Sparkles, 
  MessageSquare, Menu, X, Landmark, Globe, Check, Star, CheckCircle
} from "lucide-react";

// Import custom extracted elements
import InteractiveMap from "./components/InteractiveMap";
import InvestmentCalculator from "./components/InvestmentCalculator";
import SiteVisitBooking from "./components/SiteVisitBooking";
import AiConcierge from "./components/AiConcierge";
import ProjectPortfolio from "./components/ProjectPortfolio";
import DownloadCenter from "./components/DownloadCenter";

// Import structured lists and details
import { 
  REAL_ESTATE_PROJECTS, TIMELINE_EVENTS, LUXURY_AWARDS, 
  EXECUTIVE_LEADERS, CLIENT_REVIEWS, CORPORATE_NEWS, CORPO_DETAILS, PREMIUM_IMAGES 
} from "./data";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  
  // Custom cursor layout coordinates state
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: -100, y: -100 });
  const [isDesktop, setIsDesktop] = useState<boolean>(false);
  const [cursorHovering, setCursorHovering] = useState<boolean>(false);

  // Dynamic state for auto-cycling drone Still Photos (Hero Background simulation)
  const [heroBgIndex, setHeroBgIndex] = useState<number>(0);
  const heroBackgrounds = [
    PREMIUM_IMAGES.heroDrone,
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600",
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1600"
  ];

  // Selected Timeline event
  const [activeTimelineIndex, setActiveTimelineIndex] = useState<number>(0);

  // Spotlight awards state coordinates
  const [spotlightCoords, setSpotlightCoords] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-playing reviews carousel index
  const [activeReviewIndex, setActiveReviewIndex] = useState<number>(0);

  // Incremental counters animation trigger (simulated simply with robust Interval)
  const [counterEstablished, setCounterEstablished] = useState<number>(2018);
  const [counterAssociates, setCounterAssociates] = useState<number>(100);
  const [counterBranches, setCounterBranches] = useState<number>(1);
  const [counterStates, setCounterStates] = useState<number>(1);
  const [counterCustomers, setCounterCustomers] = useState<number>(500);

  useEffect(() => {
    // Detect desktop browser securely
    const checkViewport = () => {
      setIsDesktop(window.innerWidth > 1024 && ("ontouchstart" in window === false));
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);

    // Track cursor movements
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    if (window.innerWidth > 1024) {
      window.addEventListener("mousemove", handleMouseMove);
    }

    // Interval: Auto-cycle Hero visual drone stills
    const heroInterval = setInterval(() => {
      setHeroBgIndex((prev) => (prev + 1) % heroBackgrounds.length);
    }, 8000);

    // Interval: Auto-cycle Customer Success reviews
    const reviewInterval = setInterval(() => {
      setActiveReviewIndex((prev) => (prev + 1) % CLIENT_REVIEWS.length);
    }, 7000);

    // Interval: Slow increment metrics simulation to feel remarkably dynamic
    const countInterval = setInterval(() => {
      setCounterAssociates((prev) => (prev < 10000 ? Math.min(10000, prev + 245) : 10000));
      setCounterBranches((prev) => (prev < 18 ? prev + 1 : 18));
      setCounterStates((prev) => (prev < 3 ? prev + 1 : 3));
      setCounterCustomers((prev) => (prev < 3500 ? Math.min(3500, prev + 98) : 3500));
    }, 40);

    return () => {
      window.removeEventListener("resize", checkViewport);
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(heroInterval);
      clearInterval(reviewInterval);
      clearInterval(countInterval);
    };
  }, []);

  const handleSpotlightMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlightCoords({ x, y });
  };

  return (
    <div className="min-h-screen text-[#F8F8F8] font-sans antialiased overflow-x-hidden selection:bg-[#D4AF37] selection:text-black">
      
      {/* Desktop lag-following custom cursor outline */}
      {isDesktop && (
        <div 
          className="fixed w-7 h-7 rounded-full border border-amber-500/30 pointer-events-none z-50 transition-all duration-100 ease-out"
          style={{
            left: `${mousePos.x - 14}px`,
            top: `${mousePos.y - 14}px`,
            transform: cursorHovering ? 'scale(1.5)' : 'scale(1)',
            borderColor: cursorHovering ? '#D4AF37' : 'rgba(245,158,11,0.3)',
            backgroundColor: cursorHovering ? 'rgba(212,175,55,0.08)' : 'transparent',
          }}
        />
      )}

      {/* Floating Global Contact Widget */}
      <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-2">
        <a 
          href={CORPO_DETAILS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 rounded-full bg-emerald-600 text-white shadow-xl hover:scale-105 transition-all text-xs font-mono font-bold flex items-center justify-center gap-2 border border-white/10"
        >
          <Compass className="w-4 h-4 text-white animate-spin" /> Site Visit Direct Chat
        </a>
      </div>

      {/* Luxury Header/Navbar Layout */}
      <header className="fixed top-0 inset-x-0 z-40 bg-black/60 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Brand Logo and CIN context */}
          <div className="flex items-center gap-2">
            <div className="flex flex-col">
              <span className="font-serif text-lg md:text-xl font-bold tracking-widest text-[#D4AF37]">
                A. K. INFRADREAM
              </span>
              <span className="text-[8px] font-mono tracking-widest text-gray-500 leading-none">
                AK DREAM CITY • ESTD. 2018
              </span>
            </div>
            <span className="hidden lg:inline-block text-[8px] font-mono text-[#D4AF37] border border-[#D4AF37]/30 px-2.5 py-1 rounded">
              CIN: {CORPO_DETAILS.cin}
            </span>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-mono tracking-wider uppercase">
            <a href="#about-sec" className="text-gray-400 hover:text-[#D4AF37] transition-all">About Agency</a>
            <a href="#portfolio-sec" className="text-gray-400 hover:text-[#D4AF37] transition-all">Portfolio estates</a>
            <a href="#interactive-map-sec" className="text-gray-400 hover:text-[#D4AF37] transition-all">Geomaps</a>
            <a href="#calculator-sec" className="text-gray-400 hover:text-[#D4AF37] transition-all">Wealth ROI</a>
            <a href="#download-sect" className="text-gray-400 hover:text-[#D4AF37] transition-all">Dossiers</a>
            <a href="#contact-sec" className="text-gray-400 hover:text-[#D4AF37] transition-all">Offices</a>
          </nav>

          {/* Premium Site Visit CTA button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#visit-sec"
              className="px-5 py-2.5 rounded border border-[#D4AF37]/30 bg-black text-[#D4AF37] text-xs font-mono font-bold tracking-wider uppercase hover:bg-[#D4AF37] hover:text-black transition-all"
            >
              VIP SITE TOUR
            </a>
          </div>

          {/* Mobile menu trigger */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-gray-400 hover:text-white"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Slide Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-[#070707] z-50 flex flex-col p-6 space-y-8">
          <div className="flex justify-between items-center">
            <span className="font-serif text-lg font-bold text-[#D4AF37]">AK DREAM CITY</span>
            <button onClick={() => setMobileMenuOpen(false)} className="text-gray-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col space-y-6 text-sm font-mono uppercase tracking-wider">
            <a href="#about-sec" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#D4AF37]">About Agency</a>
            <a href="#portfolio-sect" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#D4AF37]">Portfolio estates</a>
            <a href="#interactive-map-sec" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#D4AF37]">Geomaps</a>
            <a href="#calculator-sec" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#D4AF37]">Wealth ROI</a>
            <a href="#download-sect" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#D4AF37]">Dossiers</a>
            <a href="#contact-sec" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#D4AF37]">Offices</a>
          </div>

          <a
            href="#visit-sec"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center py-3 rounded bg-[#D4AF37] text-black text-xs font-mono font-bold uppercase tracking-wider"
          >
            VIP Site Tour
          </a>
        </div>
      )}

      {/* Section 1: Premium Hero Section with HUD drone overlay */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black text-white pt-20">
        
        {/* Cinematic drone Still slide visual panel */}
        <div className="absolute inset-0 z-0">
          {heroBackgrounds.map((bg, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                heroBgIndex === idx ? "opacity-35" : "opacity-0"
              }`}
            >
              <img src={bg} alt="Luxury Plot" className="w-full h-full object-cover scale-105" />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-[#050505]" />
        </div>

        {/* Dynamic golden HUD overlays to simulate drone cameras */}
        <div className="absolute inset-x-8 inset-y-24 border border-[#D4AF37]/5 pointer-events-none hidden md:flex flex-col justify-between p-6 z-10 text-[9px] font-mono text-gray-500">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <div>REC AUTOPILOT inspection active</div>
              <div className="text-amber-500 animate-pulse">● STABLE FEED AT 1080P_70FPS</div>
            </div>
            <div className="text-right space-y-1">
              <div>LATITUDE: 25.4358° N</div>
              <div>LONGITUDE: 81.8463° E</div>
            </div>
          </div>
          
          {/* Central Target bracket */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-white/10 font-bold">
            <div className="w-20 h-20 border-2 border-dashed border-[#D4AF37]/10 rounded-full flex items-center justify-center animate-spin" />
            <span className="absolute text-[8px] uppercase tracking-widest text-[#D4AF37]/45">OPTIMAL APPRECIATION ZONE</span>
          </div>

          <div className="flex justify-between items-end">
            <div>
              <div>SPEED: 4.2 KNOTS/H</div>
              <div>ALTITUDE: +120m DEPLOYED</div>
            </div>
            <div className="text-right">
              <div>A. K. INFRADREAM LIMITED CORE</div>
              <div>PRE_LAUNCH PLOTTING INVENTORY OK</div>
            </div>
          </div>
        </div>

        {/* Animated Gold particles overlay container */}
        <div className="absolute inset-0 bg-[radial-gradient(#d4af37_0.8px,transparent_0.8px)] [background-size:32px_32px] opacity-10 pointer-events-none" />

        {/* Central visual text content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-6">
          <span className="text-xs md:text-sm font-semibold tracking-widest text-[#D4AF37] uppercase flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" /> ESTABLISHED IN 2018
          </span>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-tight text-white tracking-tight">
            Building Tomorrow's <br />
            <span className="font-serif font-semibold italic text-[#D4AF37] gold-glimmer">Landmarks Today</span>
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Trusted Real Estate Development Across Uttar Pradesh, Bihar & Madhya Pradesh Since 2018. Over 10k associates securing clear mutation landmarks.
          </p>
          
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#portfolio-sect"
              className="w-full sm:w-auto px-8 py-3.5 rounded bg-[#D4AF37] text-black font-mono text-xs font-bold tracking-widest uppercase hover:bg-amber-400 active:scale-95 transition-all shadow-lg hover:shadow-amber-500/20"
            >
              Explore Projects
            </a>
            <a
              href="#visit-sec"
              className="w-full sm:w-auto px-8 py-3.5 rounded border border-white/20 hover:border-[#D4AF37] text-xs font-mono font-bold tracking-widest text-white hover:text-amber-400 uppercase transition-all"
            >
              Schedule Site Visit
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Trust & Credibility Section */}
      <section className="py-20 bg-[#0b0b0b] border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Animated Gold Sparkle indicators Counters */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 border-b border-white/5 pb-16 items-center">
            
            <div className="text-center md:text-left space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400">Incorporation</span>
              <div className="text-3xl md:text-4xl lg:text-5xl font-serif text-amber-500 font-extrabold">{counterEstablished}</div>
              <p className="text-xs text-gray-500">Established Agency</p>
            </div>

            <div className="text-center md:text-left space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400">Ecosystem Network</span>
              <div className="text-3xl md:text-4xl lg:text-5xl font-serif text-amber-500 font-extrabold">{counterAssociates.toLocaleString()}+</div>
              <p className="text-xs text-gray-500">Trusted Associates</p>
            </div>

            <div className="text-center md:text-left space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400">Branch Bureau</span>
              <div className="text-3xl md:text-4xl lg:text-5xl font-serif text-amber-500 font-extrabold">{counterBranches}+</div>
              <p className="text-xs text-gray-500">Regional Offices</p>
            </div>

            <div className="text-center md:text-left space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400">Operational Reach</span>
              <div className="text-3xl md:text-4xl lg:text-5xl font-serif text-amber-500 font-extrabold">{counterStates} States</div>
              <p className="text-xs text-gray-500">UP, Bihar & MP Hubs</p>
            </div>

            <div className="text-center md:text-left col-span-2 md:col-span-1 space-y-1 border-t md:border-t-0 border-white/5 pt-4 md:pt-0">
              <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400">Wealth Beneficiaries</span>
              <div className="text-3xl md:text-4xl lg:text-5xl font-serif text-amber-500 font-extrabold">{counterCustomers.toLocaleString()}+</div>
              <p className="text-xs text-gray-500">Happy Customers</p>
            </div>

          </div>

          {/* Corporate Legal Identifiers Block */}
          <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase block">Authority & Law</span>
              <h3 className="font-serif text-2xl md:text-3xl text-white mt-1 leading-tight">
                RERA Certified & Corporate Accountability
              </h3>
              <p className="text-gray-400 text-xs mt-3 leading-relaxed">
                A. K. Infradream Limited operates as an institutional-class developer under strict regulatory oversight. Every single land block is legally scanned, boundary-allocated, title assured, and registered with independent mutations.
              </p>
            </div>

            {/* Verification Numbers Panel */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 glass-panel p-6 rounded-xl gold-glow-hover">
              <div className="space-y-1 border-l-2 border-amber-500/40 pl-4">
                <span className="text-[9px] text-gray-500 font-mono block">CORPORATE identity NO.</span>
                <span className="text-xs font-bold text-white block">{CORPO_DETAILS.cin}</span>
                <span className="text-[9px] text-gray-500 font-mono block">UP Ministry of Corporate Affairs</span>
              </div>

              <div className="space-y-1 border-l-2 border-amber-500/40 pl-4">
                <span className="text-[9px] text-gray-500 font-mono block">UP RERA CLEARANCE REGISTER</span>
                <span className="text-xs font-bold text-white block">{CORPO_DETAILS.reraUp}</span>
                <span className="text-[9px] text-gray-500 font-mono block">State Government Approved</span>
              </div>

              <div className="space-y-1 border-l-2 border-amber-500/40 pl-4">
                <span className="text-[9px] text-gray-500 font-mono block">BIHAR RERA CLEARANCE REGISTER</span>
                <span className="text-xs font-bold text-white block">{CORPO_DETAILS.reraBihar}</span>
                <span className="text-[9px] text-gray-500 font-mono block">Fast-Track Allotment Certification</span>
              </div>

              <div className="space-y-1 border-l-2 border-amber-500/40 pl-4 sm:pt-4 border-t sm:border-t-0 border-white/5">
                <span className="text-[9px] text-gray-500 font-mono block">MP RERA CLEARANCE REGISTER</span>
                <span className="text-xs font-bold text-white block">{CORPO_DETAILS.reraMp}</span>
                <span className="text-[9px] text-gray-500 font-mono block">Central State Authorized</span>
              </div>

              <div className="space-y-1 border-l-2 border-amber-500/40 pl-4 pt-4 border-t sm:border-t-0 border-white/5">
                <span className="text-[9px] text-gray-500 font-mono block">INCOMETAX ACCOUNT PAN / TAN</span>
                <span className="text-xs font-bold text-white block">{CORPO_DETAILS.pan} / {CORPO_DETAILS.tan}</span>
                <span className="text-[9px] text-gray-500 font-mono block">Institutional Tax Compliance</span>
              </div>

              <div className="space-y-1 border-l-2 border-amber-500/40 pl-4 pt-4 border-t sm:border-t-0 border-white/5 text-[#D4AF37] font-mono text-[9px]">
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>ISO 9001:2015 REGISTERED</span>
                </div>
                <div className="mt-1 text-gray-500">Quality Management land Systems standards approved.</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Section 3: About Company & Timeline */}
      <section className="py-20 bg-[#050505] relative" id="about-sec">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Visual double split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase block">Luxe Storytelling</span>
              <h2 className="font-serif text-3xl md:text-4xl text-white font-light leading-snug">
                Pioneering Gated Plotting <br />
                <span className="font-serif italic font-semibold text-[#D4AF37]">Wealth Since 2018</span>
              </h2>
              <p className="text-gray-400 text-xs leading-relaxed">
                Historically, land acquisition in Uttar Pradesh, Bihar, and Madhya Pradesh faced security loops and title uncertainty. A. K. Infradream Limited was founded to reverse this, bringing strict institutional security, ready layout infrastructure, wider interlocking pitch roads, water networks, and rapid registered land deeds under owner-executive focus.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Vision Card */}
              <div className="glass-panel p-6 rounded-xl premium-card-transition space-y-3">
                <div className="p-3 bg-amber-500/10 rounded-lg text-[#D4AF37] w-fit">
                  <Globe className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-base font-bold text-white uppercase tracking-wider">Our Sovereign Vision</h4>
                <p className="text-gray-400 text-xs leading-relaxed">
                  To establish ourselves as Central India’s most trusted real estate developer, ensuring that every citizen holding an AK layout block commands a secure, highly appreciative generational wealth asset.
                </p>
              </div>

              {/* Mission Card */}
              <div className="glass-panel p-6 rounded-xl premium-card-transition space-y-3">
                <div className="p-3 bg-amber-500/10 rounded-lg text-[#D4AF37] w-fit">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-base font-bold text-white uppercase tracking-wider">Our Rigorous Mission</h4>
                <p className="text-gray-400 text-xs leading-relaxed">
                  To combine 100% legal registry security, immediate mutation protocols, wider interlocking corridors, and lush green family-centric common parks, making layout acquisition standard and premium.
                </p>
              </div>

            </div>
          </div>

          {/* Premium Timeline Section with state-based content shift */}
          <div className="bg-[#111111]/70 border border-white/5 rounded-2xl p-6 md:p-8 space-y-8">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-amber-500 font-semibold">Our Organizational Milestones</span>
                <h4 className="font-serif text-lg text-white">Interactive Corporate Chronicle</h4>
              </div>
              <span className="text-[9px] font-mono text-gray-500 hidden sm:block">SELECT YEAR TO AUDIT</span>
            </div>

            {/* Horizontal Timeline navigation track */}
            <div className="flex border-b border-white/5 justify-between relative px-2 gap-2 overflow-x-auto pb-4 scrollbar-none snap-x">
              {TIMELINE_EVENTS.map((evt, idx) => (
                <button
                  key={evt.year}
                  onClick={() => setActiveTimelineIndex(idx)}
                  className={`flex-shrink-0 snap-center px-4 py-2 font-mono text-sm tracking-wider font-bold transition-all border-b-2 ${
                    activeTimelineIndex === idx 
                      ? "text-[#D4AF37] border-[#D4AF37] scale-110" 
                      : "text-gray-500 border-transparent hover:text-white"
                  }`}
                >
                  {evt.year}
                </button>
              ))}
            </div>

            {/* Selected timeline text */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-panel p-6 rounded-xl shadow-lg">
              <div className="lg:col-span-8 space-y-3">
                <span className="text-xs font-serif font-semibold italic text-amber-500 block">
                  Chapter {activeTimelineIndex + 1}: {TIMELINE_EVENTS[activeTimelineIndex].title}
                </span>
                <p className="text-white text-sm leading-relaxed sm:text-base">
                  {TIMELINE_EVENTS[activeTimelineIndex].description}
                </p>
              </div>

              <div className="lg:col-span-4 rounded overflow-hidden h-32 relative border border-white/5">
                <img src={PREMIUM_IMAGES.heroDrone} alt="ChronologyVisual" className="w-full h-full object-cover opacity-40 mix-blend-screen" />
                <div className="absolute inset-x-3 bottom-3 text-[9px] font-mono text-[#D4AF37]">AK REGISTERED RECORD SEC_00{activeTimelineIndex}</div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Section 4: Premium Project Portfolio – (Extracted into file `/src/components/ProjectPortfolio.tsx`) */}
      <section className="py-20 bg-[#0b0b0b]">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase flex items-center justify-center gap-1.5 animate-pulse">
              <Landmark className="w-4 h-4 text-amber-500" /> Executive layout Estates
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light">
              Our Premium <span className="font-serif italic font-semibold text-[#D4AF37]">Project Portfolio</span>
            </h2>
            <p className="text-gray-400 text-xs max-w-xl mx-auto leading-relaxed">
              Scan exquisite plotting townships spanning emerging high-appreciation highways across U.P., Bihar, and Madhya Pradesh. Explore blueprint plans, physical drone reviews, and secure allocations.
            </p>
          </div>

          <ProjectPortfolio />

        </div>
      </section>

      {/* Section 5: Interactive India Map – (Extracted into file `/src/components/InteractiveMap.tsx`) */}
      <section className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <InteractiveMap />
        </div>
      </section>

      {/* Section 6: Why Choose AK Infradream */}
      <section className="py-20 bg-[#0b0b0b] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase">The Sovereign Advantage</span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light">
              Why Real Estate Institutionalists <br />
              <span className="font-serif italic font-semibold text-[#D4AF37]">Choose AK Infradream</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
            
            {/* 1 */}
            <div className="glass-panel p-5 rounded-xl premium-card-transition space-y-4">
              <div className="p-3 bg-amber-500/10 rounded-lg text-[#D4AF37] w-fit">
                <Shield className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">100% Legal Security</h4>
              <p className="text-gray-400 text-xs leading-relaxed">
                Zero boundary disputes. Every asset listed in our portfolio has clear legal records, undergoes title audit catalogs and immediate registration.
              </p>
            </div>

            {/* 2 */}
            <div className="glass-panel p-5 rounded-xl premium-card-transition space-y-4">
              <div className="p-3 bg-amber-500/10 rounded-lg text-[#D4AF37] w-fit">
                <FileCheck className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Clear Documentation</h4>
              <p className="text-gray-400 text-xs leading-relaxed">
                All mutations represent absolute ownership deeds. ISO-9001 certified documentation guarantees swift RERA registries without bureau blockages.
              </p>
            </div>

            {/* 3 */}
            <div className="glass-panel p-5 rounded-xl premium-card-transition space-y-4">
              <div className="p-3 bg-amber-500/10 rounded-lg text-[#D4AF37] w-fit">
                <Building className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Prime Locations</h4>
              <p className="text-gray-400 text-xs leading-relaxed">
                Located specifically near multi-lane state outers, upcoming local airports, and expressway hubs to secure rapid city growth benefits.
              </p>
            </div>

            {/* 4 */}
            <div className="glass-panel p-5 rounded-xl premium-card-transition space-y-4">
              <div className="p-3 bg-amber-500/10 rounded-lg text-[#D4AF37] w-fit">
                <Coins className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Appreciation Potential</h4>
              <p className="text-gray-400 text-xs leading-relaxed">
                Compounding land values with historical metrics tracking between 19% to 31% average yearly appreciation across Allahabad and Bihta.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Section 7: Awards & Recognition with Interactive Spotlight */}
      <section 
        className="py-20 bg-black cursor-crosshair relative" 
        id="recognition-sec"
        ref={containerRef}
        onMouseMove={handleSpotlightMove}
      >
        {/* Dynamic spot-light circular gold glowing overlay backdrop */}
        <div 
          className="absolute inset-0 pointer-events-none hidden lg:block opacity-30 transition-all duration-75"
          style={{
            background: `radial-gradient(circle 240px at ${spotlightCoords.x}% ${spotlightCoords.y}%, rgba(212,175,55,0.18) 0%, transparent 100%)`
          }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6">
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase flex items-center gap-1">
                <Award className="w-4 h-4" /> Global Hall of laurels
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-white font-light mt-1">
                Awards & <span className="font-serif italic font-semibold text-[#D4AF37]">National Recognition</span>
              </h2>
            </div>
            <p className="text-gray-500 font-mono text-[10px] uppercase self-start md:self-auto tracking-widest">
              *Hover cursor to focus the royal spotlight
            </p>
          </div>

          {/* Awards wall */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {LUXURY_AWARDS.map((aw) => (
              <div 
                key={aw.id}
                className="glass-panel rounded-xl p-6 premium-card-transition group relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[9px] font-mono text-amber-500 uppercase tracking-widest">{aw.category}</span>
                  <span className="text-xs font-mono font-bold text-[#D4AF37]">{aw.year}</span>
                </div>

                <h4 className="font-serif text-[17px] leading-snug text-white group-hover:text-amber-400 transition-all">
                  {aw.title}
                </h4>
                <p className="text-gray-400 text-xs mt-3 leading-relaxed">
                  {aw.description}
                </p>
                
                <span className="text-[9px] font-mono text-gray-500 block mt-4 uppercase">
                  Conferred by • {aw.organization}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 8: Leadership Section */}
      <section className="py-20 bg-[#0b0b0b]">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase">The Governing Council</span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light">
              Executive Board of <span className="font-serif italic font-semibold text-[#D4AF37]">Directorship</span>
            </h2>
            <p className="text-gray-400 text-xs max-w-lg mx-auto leading-relaxed">
              Commanded by prominent real estate strategies and land legal counsel to keep family investment legacies entirely transparent.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-6">
            
            {/* Owner MD Mr Anshu Verma card large */}
            <div className="lg:col-span-6 glass-panel-gold p-6 md:p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-center justify-between gold-glow-hover">
              <div className="w-full md:w-52 h-64 rounded-xl overflow-hidden border border-white/10 shrink-0">
                <img src={PREMIUM_IMAGES.leaderMD} alt="Mr. Anshu Verma" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
              </div>

              <div className="space-y-4 flex-grow">
                <div>
                  <span className="text-[10px] text-[#D4AF37] font-mono uppercase tracking-widest block font-bold">FOUNDER & OWNER</span>
                  <h3 className="font-serif text-2xl text-white font-bold leading-none mt-1">Mr. Anshu Verma</h3>
                  <span className="text-xs text-gray-400 block mt-1.5 font-medium">Managing Director, A. K. Infradream Limited</span>
                </div>

                <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
                  Mr. Anshu Verma directs the tactical vision, ethical standards, and grand scale development projects. Under his stewardship, the concern has grown into an upscale real estate powerhouse operating across Uttar Pradesh, Bihar, and Madhya Pradesh.
                </p>

                <div className="space-y-1.5 border-t border-white/5 pt-3.5 text-[10px] font-mono text-gray-500">
                  <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" /> Master of Business Administration</div>
                  <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" /> 12+ Years Enterprise real estate development</div>
                </div>

                {/* Simulated luxury golden pen signature */}
                <div className="pt-4 flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase font-bold text-[#D4AF37] tracking-widest">Anshu Verma</span>
                  <span className="text-[8px] font-mono text-gray-600 block">MANAGING STAMP ORIGINAL SIGN</span>
                </div>
              </div>
            </div>

            {/* Other Directors columns */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
              {EXECUTIVE_LEADERS.filter(l => l.id !== "md-anshu").map((led) => (
                <div 
                  key={led.id}
                  className="glass-panel rounded-xl p-5 flex flex-col justify-between premium-card-transition"
                >
                  <div className="space-y-3.5">
                    <div className="w-20 h-20 rounded-lg overflow-hidden border border-white/5">
                      <img src={led.image} alt={led.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <span className="text-[9px] text-amber-500 font-mono block uppercase">{led.role}</span>
                      <h4 className="font-serif text-base text-white font-bold mt-0.5">{led.name}</h4>
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed line-clamp-4">
                      {led.bio}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 text-[9px] font-mono text-gray-500">
                    {led.qualifications[0]}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* Section 9: Customer Success Stories Testimonials */}
      <section className="py-20 bg-black border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="flex flex-col md:flex-row justify-between items-end gap-4">
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase flex items-center gap-1.5">
                <Users className="w-4 h-4 text-amber-500" /> Land Ownership Legacies
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-white font-light mt-1">
                Client Success <span className="font-serif italic font-semibold text-[#D4AF37]">Stories</span>
              </h2>
            </div>
            
            {/* Testimonials indicator track */}
            <div className="flex gap-1">
              {CLIENT_REVIEWS.map((_, rIdx) => (
                <button
                  key={rIdx}
                  onClick={() => setActiveReviewIndex(rIdx)}
                  className={`w-8 h-1 rounded transition-all ${
                    activeReviewIndex === rIdx ? "bg-[#D4AF37]" : "bg-neutral-800"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Testimonial Active Display Card with stagger effect */}
          <div className="glass-panel rounded-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center gold-glow-hover">
            
            <div className="lg:col-span-8 space-y-5 text-left">
              <div className="flex gap-1 text-amber-500">
                {[...Array(CLIENT_REVIEWS[activeReviewIndex].rating)].map((_, starI) => (
                  <Star key={starI} className="w-4 h-4 fill-amber-500" />
                ))}
              </div>

              <blockquote className="font-serif text-lg sm:text-xl md:text-2xl italic font-light text-white leading-relaxed">
                "{CLIENT_REVIEWS[activeReviewIndex].text}"
              </blockquote>

              <div className="pt-4 border-t border-white/5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-[#D4AF37]/30">
                  <img src={CLIENT_REVIEWS[activeReviewIndex].avatarUrl} alt={CLIENT_REVIEWS[activeReviewIndex].name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold text-white uppercase tracking-wider">{CLIENT_REVIEWS[activeReviewIndex].name}</h4>
                  <span className="text-[10px] text-gray-500 font-mono">{CLIENT_REVIEWS[activeReviewIndex].occupation}</span>
                </div>
              </div>
            </div>

            {/* Asset verification box info right */}
            <div className="lg:col-span-4 bg-black/40 border border-[#D4AF37]/10 p-5 rounded-xl space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase block font-semibold">Asset verification card</span>
              
              <div>
                <span className="text-[10px] text-gray-500 block">PROPERTY ALLOTTED</span>
                <span className="text-xs font-bold text-white block mt-0.5">{CLIENT_REVIEWS[activeReviewIndex].projectBought}</span>
              </div>

              <div>
                <span className="text-[10px] text-gray-500 block">RECORDED FINANCIAL APPRECIATION</span>
                <span className="text-xs font-bold text-emerald-400 block mt-0.5">{CLIENT_REVIEWS[activeReviewIndex].investmentGrowthText}</span>
              </div>

              <div className="text-[9px] font-mono text-gray-500 border-t border-white/5 pt-3">
                *Verified client records held at Prayagraj corporate registers. ISO legal scanner certified.
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Section 10: Site Visit Booking System */}
      <section className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <SiteVisitBooking />
        </div>
      </section>

      {/* Section 11: Investment Calculator */}
      <section className="py-20 bg-[#0b0b0b]">
        <div className="max-w-7xl mx-auto px-6">
          <InvestmentCalculator />
        </div>
      </section>

      {/* Section 12: Download Center */}
      <section className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <DownloadCenter />
        </div>
      </section>

      {/* Section 13: News & Media */}
      <section className="py-20 bg-[#0b0b0b] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase">Organizational Avenues</span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light">
              News & <span className="font-serif italic font-semibold text-[#D4AF37]">Corporate Media</span>
            </h2>
            <p className="text-gray-400 text-xs max-w-sm mx-auto leading-relaxed">
              Find live bulletins detailing state-by-state plotting launches, award records, and infrastructure announcements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            {CORPORATE_NEWS.map((news) => (
              <div 
                key={news.id}
                className="glass-panel rounded-xl overflow-hidden premium-card-transition group flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 relative overflow-hidden bg-black/40">
                    <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" />
                    <span className="absolute top-3 left-3 text-[9px] font-mono uppercase bg-black text-[#D4AF37] px-2 py-0.5 rounded border border-amber-500/10">
                      {news.category}
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex justify-between items-center text-[10px] font-mono text-gray-500">
                      <span>{news.date}</span>
                      <span>{news.reads}</span>
                    </div>

                    <h4 className="font-serif text-base text-white font-bold tracking-snug group-hover:text-amber-400 transition-all leading-snug">
                      {news.title}
                    </h4>
                    <p className="text-gray-400 text-xs line-clamp-3">
                      {news.summary}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-white/5 mt-4 flex items-center justify-between text-[11px] font-mono text-[#D4AF37]">
                  <span>READ EDITORIAL BULLETIN</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 14: Contact Section & Interactive Google Map */}
      <section className="py-20 bg-[#050505] border-t border-white/5" id="contact-sec">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase">Contact of Authority</span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light">
              Connect with <span className="font-serif italic font-semibold text-[#D4AF37]">Our Offices</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-6">
            
            {/* Contact numbers visual column */}
            <div className="lg:col-span-4 glass-panel p-6 md:p-8 rounded-2xl space-y-8 flex flex-col justify-between gold-glow-hover">
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-serif text-lg text-white font-bold uppercase tracking-wider">A. K. Infradream HQ</h4>
                  <p className="text-xs text-gray-500 leading-none mt-1">CIN: {CORPO_DETAILS.cin}</p>
                </div>

                <div className="space-y-4 text-xs">
                  
                  {/* Telephone calls */}
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded bg-amber-500/10 text-[#D4AF37] mt-0.5">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-500 font-mono block">Speed Dial Registers</span>
                      <a href={`tel:${CORPO_DETAILS.phone1}`} className="text-white hover:text-amber-400 block mt-0.5">{CORPO_DETAILS.phone1}</a>
                      <a href={`tel:${CORPO_DETAILS.phone2}`} className="text-white hover:text-amber-400 block mt-0.5">{CORPO_DETAILS.phone2}</a>
                    </div>
                  </div>

                  {/* Mail address */}
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded bg-amber-500/10 text-[#D4AF37] mt-0.5">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-500 font-mono block">Relationship Registry Desk</span>
                      <a href={`mailto:${CORPO_DETAILS.email}`} className="text-white hover:text-amber-400 block mt-0.5">{CORPO_DETAILS.email}</a>
                    </div>
                  </div>

                  {/* Corporate physical Address */}
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded bg-amber-500/10 text-[#D4AF37] mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-500 font-mono block">Corporate HQ (Tagore Town)</span>
                      <p className="text-gray-300 leading-relaxed mt-0.5">{CORPO_DETAILS.corporateOffice}</p>
                    </div>
                  </div>

                  {/* Registered physical Address */}
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded bg-amber-500/10 text-[#D4AF37] mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-500 font-mono block">Registered Office (Naini)</span>
                      <p className="text-gray-300 leading-relaxed mt-0.5">{CORPO_DETAILS.registeredOffice}</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Regional Branches index chips */}
              <div className="border-t border-white/5 pt-5 space-y-2">
                <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest block">Active Operations Hubs</span>
                <div className="flex flex-wrap gap-1.5">
                  {CORPO_DETAILS.branches.map((br, brIdx) => (
                    <span 
                      key={brIdx}
                      className="text-[9px] font-mono bg-black/50 border border-white/5 px-2.5 py-1 rounded text-gray-400"
                    >
                      {br.name}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Simulated dark luxury Google map block coordinate system dashboard */}
            <div className="lg:col-span-8 bg-black/40 rounded-2xl relative border border-white/5 overflow-hidden h-[340px] md:h-auto flex items-center justify-center">
              
              {/* Slate dark styling grids */}
              <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
              
              {/* Radar pulse radar map lines */}
              <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full border border-amber-500/10 animate-ping absolute" />
                <div className="w-12 h-12 rounded-full border border-amber-500/25 animate-pulse absolute" />
                <div className="p-2 bg-[#D4AF37] text-black rounded-full shadow-lg shadow-amber-500/30 relative">
                  <Building className="w-4 h-4" />
                </div>
                <div className="absolute top-full mt-2 bg-neutral-900/95 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-mono py-1 px-3 rounded whitespace-nowrap shadow-xl">
                  TAGORE TOWN CAMPUS EST. 2018
                </div>
              </div>

              {/* Second pointer at Naini */}
              <div className="absolute top-2/3 left-2/3 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border border-amber-500/10 animate-ping absolute" />
                <div className="p-1 px-2.5 bg-black border border-[#D4AF37]/30 text-white rounded shadow-lg text-[9px] font-mono tracking-tight whitespace-nowrap">
                  📍 NAINI EXP. OFFICE
                </div>
              </div>

              {/* Vector Compass elements */}
              <div className="absolute bottom-4 right-4 bg-black/80 text-[10px] font-mono text-gray-500 border border-white/5 p-3 rounded-lg flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-500 animate-spin" />
                <span>N 25.4358° E 81.8463° Prayagraj GPS coordinate Lock ok</span>
              </div>

              <div className="absolute inset-x-0 top-4 text-center">
                <span className="text-[9px] bg-black/80 text-gray-400 border border-amber-500/10 px-4 py-1.5 rounded-full uppercase tracking-widest">
                  COMPLIMENTARY TRANSPORT PICKUPS INTEGRATED IN ALL BOOKINGS
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Section 15: Ultra Premium Footer */}
      <footer className="bg-[#0b0b0b] border-t border-white/5 pt-16 pb-8 relative">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Owner MD summary */}
            <div className="space-y-4">
              <span className="font-serif text-lg font-bold text-[#D4AF37] tracking-widest uppercase">AK Dream City</span>
              <p className="text-gray-500 text-xs leading-relaxed">
                Pioneering institutional gated communities and layout wealth portfolios across Uttar Pradesh, Bihar, and Madhya Pradesh since 2018. ISO 9001:2015 certified governance.
              </p>
              <div className="text-[9px] font-mono text-gray-600">
                CIN: {CORPO_DETAILS.cin} <br />
                RERA PRJ: {CORPO_DETAILS.reraUp}
              </div>
            </div>

            {/* Quick land portfolios Links */}
            <div className="space-y-4">
              <h5 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Regional Territories</h5>
              <ul className="space-y-2 text-xs font-mono text-gray-400">
                <li><a href="#portfolio-sect" className="hover:text-amber-400 transition-all">Prayagraj Prime layouts</a></li>
                <li><a href="#portfolio-sect" className="hover:text-amber-400 transition-all">Varanasi meadow plots</a></li>
                <li><a href="#portfolio-sect" className="hover:text-amber-400 transition-all">Patna highway commercial</a></li>
                <li><a href="#portfolio-sect" className="hover:text-amber-400 transition-all">Sovereign Satna layouts</a></li>
                <li><a href="#portfolio-sect" className="hover:text-amber-400 transition-all">Rewa Airport Bypass plot</a></li>
              </ul>
            </div>

            {/* Digital tools links */}
            <div className="space-y-4">
              <h5 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Wealth Desk Systems</h5>
              <ul className="space-y-2 text-xs font-mono text-gray-400">
                <li><a href="#calculator-sec" className="hover:text-amber-400 transition-all">Plot Value Growth curves</a></li>
                <li><a href="#interactive-map-sec" className="hover:text-amber-400 transition-all">Geoscape tracking tools</a></li>
                <li><a href="#visit-sec" className="hover:text-amber-400 transition-all">VIP Site Besuch Calendar</a></li>
                <li><a href="#download-sect" className="hover:text-amber-400 transition-all">Save PDF layout certificates</a></li>
                <li><a href="#recognition-sec" className="hover:text-amber-400 transition-all">Legends of Prayagraj awards</a></li>
              </ul>
            </div>

            {/* Legal Footnotes */}
            <div className="space-y-4">
              <h5 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Institutional Ethics</h5>
              <p className="text-gray-500 text-xs leading-relaxed">
                All plotted allotments require physical mutation registry logs. Future ROI and asset values fluctuate based on statutory high-growth corridor infrastructure deadlines.
              </p>
              <div className="flex gap-4 text-xs font-mono text-amber-500">
                <a href="#visit-sec" className="hover:underline">Legal Terminals</a>
                <a href="#visit-sec" className="hover:underline">Privacy Policy</a>
              </div>
            </div>

          </div>

          {/* Copyright signature */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left text-[11px] font-mono text-gray-500">
            <div>
              A. K. Infradream Limited (AK Dream City) © 2018 - 2026. Designed under owner stewardship of Mr. Anshu Verma. All Rights Reserved.
            </div>
            <div className="text-gray-600">
              U.P. • BIHAR • M.P. OPERATIONAL CORE
            </div>
          </div>

        </div>
      </footer>

      {/* Floating AI Concierge chatbot sliding system drawer */}
      <AiConcierge />

    </div>
  );
}
