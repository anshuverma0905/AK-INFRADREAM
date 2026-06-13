import React, { useState } from "react";
import { 
  FileText, Download, Eye, X, ZoomIn, ZoomOut, RotateCw, 
  HelpCircle, ShieldCheck, Printer, CheckCircle2, ChevronLeft, ChevronRight 
} from "lucide-react";
import { CORPO_DETAILS } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface DownloadDoc {
  id: string;
  title: string;
  category: "Legal Certificate" | "Brochure" | "Corporate Document";
  size: string;
  description: string;
  pages: string[];
}

const DOCUMENTS_LIST: DownloadDoc[] = [
  {
    id: "co-profile",
    title: "AK Infradream Corporate Profile 2026",
    category: "Corporate Document",
    size: "4.8 MB",
    description: "The complete organizational blueprint of A. K. Infradream Limited detailing our historical landmarks since 2018, multi-state branch matrices, growth story, associate networking metrics, and visual layout specs.",
    pages: [
      "PAGE 1: BRAND MANIFESTO\n\nA. K. Infradream Limited (AK Dream City)\nIncorporated in 2018 under Corporate Identity Number (CIN): U45201UP2018PLC102542.\n\nBuilding Tomorrow's Landmarks Today.\n\nOur journey is an ongoing narrative of transforming land into generational wealth assets. Operating across Uttar Pradesh, Bihar, and Madhya Pradesh, AK Infradream guarantees gold-standard legal clearances, rapid mutations, interlocking layouts, water management, custom infrastructure planning, and lifelong appreciation.",
      "PAGE 2: STRATEGIC GROWTH\n\n- Year 2018: Incorporated in Prayagraj. Initial core group layout consisting of 40 acres.\n- Year 2020: Bihar extension (Patna branch launched) with Bihta Highway plots development.\n- Year 2022: Expansion into Madhya Pradesh (Rewa & Satna offices established).\n- Year 2024: Associate group crosses 10,000+ members. Multi-state layout standardization.\n- Year 2026: Digital asset management, AI concierge investment counseling, and green energy plotting.",
      "PAGE 3: EXECUTIVES & GOVERNANCE\n\nMD & Owner: Mr. Anshu Verma\nDir, Acqusitons: Mr. Ajay Pratap Singh\nDir, Outreach: Mrs. Priya Sharma\n\nCorporate Office Address:\n22-F 1st Floor, Jawaharlal Nehru Road, Tagore Town, Prayagraj, UP (IN), Pin 211002.\nRegistered Office Address:\nBada Chaka, Naini, Prayagraj, UP (IN), Pin 211008."
    ]
  },
  {
    id: "rera-up",
    title: "Uttar Pradesh RERA Title Registration Portfolio",
    category: "Legal Certificate",
    size: "1.2 MB",
    description: "Certified documentation highlighting official RERA registration (UPRERAPRJ882194) for our Naini, Prayagraj and Varanasi expressway projects, validating clear legal ownership titles and 100% boundary allocation security.",
    pages: [
      "PAGE 1: LAND ALLOTMENT SECURITY CERTIFICATE\n\nSTATE REAL ESTATE REGULATORY AUTHORITY, UTTAR PRADESH\n\nAuthorization Hash: UPRERAPRJ882194\nHolder Entity: A. K. Infradream Limited\nProject Location: Naini, Prayagraj Ring Road Corridor\n\nThis certifies that the gated plotting layout has been inspected, boundary coordinates are fixed, and 100% legal clearance has been documented. Immediate mutation is officially approved for plot allotments.",
      "PAGE 2: BOUNDARY INTEGRITY DETAILS\n\nVerified Coordinates: Latitude 25.4358° N, Longitude 81.8463° E.\nSurvey Blocks: Section B-2 to E-10.\n\nCertified wide internal roads (40ft and 33ft width specifications) and green parks allocations have been successfully registered under town planning guidelines. Mutation registry is fast-tracked."
    ]
  },
  {
    id: "rera-up-corp",
    title: "AK Dream City Prayagraj Prime Brochure",
    category: "Brochure",
    size: "8.2 MB",
    description: "Detailed premium physical layout booklet for our Prayagraj Prime gated layout. Outlining plot matrices (1,200 to 3,600 Sq. Ft.), complete price metrics, immediate allotment maps, and executive amenities.",
    pages: [
      "PAGE 1: AK DREAM CITY PRAYAGRAJ PRIME\n\nLush, Secure, and Elite. Spanning 120 prime acres near Naini bypass.\n\nOur exclusive gated villa-plotting community focuses on bringing Dubai's metropolitan infrastructure and standard of living to Uttar Pradesh.\n\nSpecifications Highlights:\n- 40 feet interlocking blacktop roads\n- Underground electricity cabling grid (Three-Phase)\n- 24/7 armed sentry security patrols\n- Custom landscaping, Jogging lanes, and Royal Play Park.",
      "PAGE 2: UNIT INVENTORIES & PRICING\n\nBlock Royal Gold:\n- Dimensions: 3,000 to 3,600 SqFt\n- Valuation Rates: From ₹1,800 / SqFt\n- Easy EMIs starting from ₹28,500/month\n\nBlock Elite Silver:\n- Dimensions: 1,200 to 1,500 SqFt\n- Valuation Rates: From ₹1,500 / SqFt\n- EMIs starting from ₹14,200/month"
    ]
  }
];

export default function DownloadCenter() {
  const [selectedDoc, setSelectedDoc] = useState<DownloadDoc | null>(null);
  const [pdfPage, setPdfPage] = useState<number>(0);
  const [pdfZoom, setPdfZoom] = useState<number>(100);
  const [pdfRotation, setPdfRotation] = useState<number>(0);
  const [downloadSuccessText, setDownloadSuccessText] = useState<string | null>(null);

  const handleOpenPdf = (doc: DownloadDoc) => {
    setSelectedDoc(doc);
    setPdfPage(0);
    setPdfZoom(100);
    setPdfRotation(0);
    setDownloadSuccessText(null);
  };

  const handleDownload = (doc: DownloadDoc) => {
    setDownloadSuccessText(`Document "${doc.title}" downloaded successfully!`);
    setTimeout(() => {
      setDownloadSuccessText(null);
    }, 4000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8" id="download-sect">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-5 border-b border-white/5 gap-4">
        <div>
          <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-amber-500" /> Digital Document Center
          </span>
          <h3 className="font-serif text-2xl md:text-3xl text-white mt-1">
            Download Resources & Legal Documents
          </h3>
          <p className="text-gray-400 text-xs mt-1">
            Access transparent legal certificates, high-definition brochures, and land registrations anytime.
          </p>
        </div>
        <div className="text-[10px] bg-black/40 border border-[#D4AF37]/20 text-[#D4AF37] px-3.5 py-1.5 rounded-full font-mono tracking-wider flex items-center gap-1.5 self-start md:self-auto">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" /> ISO 9001:2015 CERTIFIED INSTITUTION
        </div>
      </div>

      {downloadSuccessText && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-emerald-950/25 border border-emerald-500/20 rounded text-emerald-400 text-xs font-mono text-center flex items-center justify-center gap-2 mb-6"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" /> {downloadSuccessText}
        </motion.div>
      )}

      {/* Grid of downlaodable items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DOCUMENTS_LIST.map((doc) => (
          <div
            key={doc.id}
            className="glass-panel p-5 rounded-xl premium-card-transition group flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[9px] font-mono uppercase bg-neutral-900 text-[#D4AF37] border border-amber-500/10 px-2 py-0.5 rounded">
                  {doc.category}
                </span>
                <span className="text-[10px] font-mono text-gray-500">{doc.size}</span>
              </div>

              <h4 className="font-serif text-base text-white group-hover:text-amber-400 transition-colors leading-snug">
                {doc.title}
              </h4>
              <p className="text-gray-400 text-xs mt-3 leading-relaxed">
                {doc.description}
              </p>
            </div>

            <div className="pt-6 flex gap-3">
              <button
                onClick={() => handleOpenPdf(doc)}
                className="flex-1 py-2 rounded bg-neutral-900 hover:bg-neutral-800 text-xs text-white font-mono font-bold tracking-widest uppercase border border-white/5 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <Eye className="w-4 h-4 text-[#D4AF37] shrink-0" /> View Live
              </button>
              <button
                onClick={() => handleDownload(doc)}
                className="py-2 px-3 rounded bg-[#D4AF37] hover:bg-amber-400 text-black text-xs font-bold transition-all flex items-center justify-center shadow-md hover:shadow-amber-500/10"
                title="Direct Download"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Extensive PDF Viewer Modal overlay */}
      <AnimatePresence>
        {selectedDoc && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-3 md:p-6 lg:p-10">
            {/* Backdrop close */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setSelectedDoc(null)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-4xl h-[90vh] bg-[#0c0c0c] border border-amber-500/20 rounded-2xl flex flex-col justify-between shadow-2xl z-10 overflow-hidden"
            >
              
              {/* PDF Header controls */}
              <div className="p-4 bg-neutral-950 border-b border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono uppercase bg-[#111111] border border-[#D4AF37]/30 text-[#D4AF37] px-2.5 py-1 rounded">PDF PREVIEW</span>
                  <h4 className="font-sans text-xs font-bold text-white tracking-wide truncate max-w-sm sm:max-w-xs">{selectedDoc.title}</h4>
                </div>

                {/* ZOOM, ROTATE, CONTROLS */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 border-r border-white/10 pr-3">
                    <button 
                      onClick={() => pdfZoom > 50 && setPdfZoom(prev => prev - 25)} 
                      className="p-1 rounded text-gray-400 hover:text-white hover:bg-neutral-800 transition-all"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="font-mono text-[9px] text-gray-300 w-10 text-center">{pdfZoom}%</span>
                    <button 
                      onClick={() => pdfZoom < 150 && setPdfZoom(prev => prev + 25)} 
                      className="p-1 rounded text-gray-400 hover:text-white hover:bg-neutral-800 transition-all"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1 border-r border-white/10 pr-3">
                    <button 
                      onClick={() => setPdfRotation(prev => (prev + 90) % 360)} 
                      className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-neutral-800 transition-all"
                      title="Rotate Page"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={handlePrint} 
                      className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-neutral-800 transition-all"
                      title="Print Document"
                    >
                      <Printer className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => setSelectedDoc(null)}
                    className="p-1.5 bg-red-950/20 border border-red-500/15 rounded-md text-red-400 text-xs font-mono px-3.5"
                  >
                    CLOSE [X]
                  </button>
                </div>
              </div>

              {/* PDF Screen Stage */}
              <div className="flex-grow p-4 md:p-8 bg-neutral-900/60 overflow-auto flex items-center justify-center relative">
                
                {/* Simulated page container with customizable Zoom and Rotation */}
                <motion.div
                  layout
                  className="bg-white text-black shadow-2xl p-6 md:p-10 w-full max-w-xl h-[480px] rounded-lg relative overflow-y-auto space-y-6 flex flex-col justify-between transition-all"
                  style={{
                    transform: `scale(${pdfZoom / 100}) rotate(${pdfRotation}deg)`,
                    transformOrigin: "center center"
                  }}
                >
                  {/* Page header seal mark */}
                  <div className="flex justify-between items-start border-b border-neutral-200 pb-3">
                    <div className="text-[10px] font-mono tracking-widest text-[#D4AF37] font-bold">A. K. INFRADREAM LIMITED • 2026</div>
                    <div className="text-[8px] font-mono text-gray-400">STATE RERA DOCUMENT REGISTERED</div>
                  </div>

                  {/* Simulated PDF print text */}
                  <div className="flex-grow whitespace-pre-wrap font-sans text-xs leading-relaxed text-black font-medium select-none pt-4">
                    {selectedDoc.pages[pdfPage]}
                  </div>

                  {/* Page footer */}
                  <div className="flex justify-between items-center border-t border-neutral-100 pt-3 text-[9px] font-mono text-gray-400">
                    <div>CIN: {CORPO_DETAILS.cin}</div>
                    <div>Page {pdfPage + 1} of {selectedDoc.pages.length}</div>
                  </div>
                </motion.div>
              </div>

              {/* PDF Bottom Page Select Row */}
              <div className="p-3.5 bg-neutral-950 border-t border-white/10 flex justify-between items-center">
                <span className="text-[10px] font-mono text-gray-500">Document Size: {selectedDoc.size} • Verified Signature OK</span>
                <div className="flex items-center gap-2">
                  <button
                    disabled={pdfPage === 0}
                    onClick={() => setPdfPage(prev => Math.max(0, prev - 1))}
                    className="p-1.5 bg-neutral-900 border border-white/5 rounded text-gray-400 hover:text-white hover:bg-neutral-800 disabled:opacity-40 transition-all flex items-center gap-1.5 text-xs font-mono cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> PREV
                  </button>
                  <span className="text-xs text-white font-mono">{pdfPage + 1} / {selectedDoc.pages.length}</span>
                  <button
                    disabled={pdfPage === selectedDoc.pages.length - 1}
                    onClick={() => setPdfPage(prev => Math.min(selectedDoc.pages.length - 1, prev + 1))}
                    className="p-1.5 bg-neutral-900 border border-white/5 rounded text-gray-400 hover:text-white hover:bg-neutral-800 disabled:opacity-40 transition-all flex items-center gap-1.5 text-xs font-mono cursor-pointer"
                  >
                    NEXT <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
