import React, { useState, useEffect } from "react";
import { Calendar, Clock, Phone, MapPin, CheckCircle, ArrowRight, Share2, MessageSquare, Loader2 } from "lucide-react";
import { CORPO_DETAILS } from "../data";
import { BookingResponse } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function SiteVisitBooking() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [selectedState, setSelectedState] = useState<string>("Uttar Pradesh");
  const [notes, setNotes] = useState<string>("");

  // Grid dates generator (next 7 days starting from today June 13, 2026)
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  const [datesList, setDatesList] = useState<{ day: string; dateStr: string; label: string }[]>([]);

  const [loading, setLoading] = useState<boolean>(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingResponse | null>(null);
  const [recentBookingsCount, setRecentBookingsCount] = useState<number>(14);

  const timeSlots = [
    "10:00 AM - 12:00 PM (Morning Premium)",
    "12:00 PM - 02:00 PM (Midday Luxury)",
    "02:00 PM - 04:00 PM (Afternoon Gold)",
    "04:00 PM - 06:00 PM (Sunset View)"
  ];

  useEffect(() => {
    // Generate dates: 2026-06-13 (Saturday) to 2026-06-20
    const list = [];
    const baseDate = new Date("2026-06-13T10:15:38-07:00");
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    
    for (let i = 0; i < 7; i++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i);
      const dateStr = d.toISOString().split("T")[0]; // YYYY-MM-DD
      const dayName = dayNames[d.getDay()];
      const dayNum = d.getDate();
      list.push({
        day: dayName,
        dateStr: dateStr,
        label: `${dayName}, June ${dayNum}`
      });
    }
    setDatesList(list);
    // set default of today
    setSelectedDate(list[0].dateStr);
    setSelectedTimeSlot(timeSlots[0]);
  }, []);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !selectedDate || !selectedTimeSlot) return;

    setLoading(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          location: selectedState,
          date: selectedDate,
          timeSlot: selectedTimeSlot,
          notes
        })
      });
      if (response.ok) {
        const data = await response.json();
        setConfirmedBooking(data.booking);
        setRecentBookingsCount(prev => prev + 1);
      } else {
        alert("Server booking failed. Redirecting to complimentary support desk.");
      }
    } catch (err) {
      console.error(err);
      // Fallback
      setConfirmedBooking({
        id: `BK-${Date.now()}`,
        name,
        email,
        phone,
        location: selectedState,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        notes,
        createdAt: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  };

  const getWhatsAppBookingUrl = (bk: BookingResponse) => {
    const text = `Greetings *AK Dream City Wealth Bureau*,\n\nI have successfully scheduled a complimentary site inspection.\n\n*Reference ID:* ${bk.id}\n*Client Name:* ${bk.name}\n*State Corridor:* ${bk.location}\n*Inspection Date:* ${bk.date}\n*Assigned Slots:* ${bk.timeSlot}\n\nPlease designate my chauffeur-driven suite service accordingly.\n\nThank you.\nCIN: ${CORPO_DETAILS.cin}`;
    return `https://wa.me/917081228384?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8" id="visit-sec">
      <AnimatePresence mode="wait">
        {!confirmedBooking ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Left information Column */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" /> Complintary Guest Service
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-white mt-1">
                  Complimentary Site Inspection
                </h3>
                <p className="text-gray-400 text-xs mt-3 leading-relaxed">
                  Experience our premium layouts first-hand with a private, chauffeur-driven, multi-site luxury transportation inspection package. No upfront obligation, 100% executive consulting included.
                </p>
                
                <ul className="space-y-3 mt-6 text-xs text-gray-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" /> Chauffeur-driven executive sedan pick & drop
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" /> Complimentary elite organic lunch & beverages
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" /> Multi-site layout mapping physical tour
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" /> RERA certified legal experts advisory deck
                  </li>
                </ul>
              </div>

              {/* Verified Badge and metrics */}
              <div className="p-4 bg-black/60 rounded-xl border border-white/5 space-y-2">
                <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono">
                  <span>TODAY'S TOUR RESERVATIONS</span>
                  <span className="text-[#D4AF37] font-bold">LIMITED AVAIALBILITY</span>
                </div>
                <div className="flex items-baseline gap-1.5 text-2xl font-serif text-white font-bold">
                  {recentBookingsCount}
                  <span className="text-xs font-mono font-normal text-emerald-400">Inspections Secured Today</span>
                </div>
                <div className="w-full bg-neutral-900 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[82%]" />
                </div>
              </div>
            </div>

            {/* Right Booking Form Column */}
            <form onSubmit={handleBookingSubmit} className="lg:col-span-8 bg-black/40 border border-white/5 p-6 rounded-xl space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g., Devendra Jaiswal"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/5 focus:border-[#D4AF37]/50 focus:ring-0 text-white placeholder-gray-600 text-sm py-2.5 px-3 rounded"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Contact Number</label>
                  <div className="flex bg-neutral-900 border border-white/5 rounded overflow-hidden">
                    <span className="bg-neutral-800 text-gray-400 text-xs px-3 flex items-center border-r border-white/5">+91</span>
                    <input
                      type="tel"
                      required
                      placeholder="98765 43210"
                      pattern="[0-9]{10}"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-transparent border-none text-white focus:ring-0 text-sm py-2.5 px-3 placeholder-gray-600"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Email Address (Optional)</label>
                  <input
                    type="email"
                    placeholder="name@personalwealth.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/5 focus:border-[#D4AF37]/50 focus:ring-0 text-white placeholder-gray-600 text-sm py-2.5 px-3 rounded"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Target State Corridor</label>
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/5 focus:border-[#D4AF37]/50 focus:ring-0 text-white text-sm py-2.5 px-3 rounded"
                  >
                    <option value="Uttar Pradesh">Uttar Pradesh (Prayagraj / Varanasi)</option>
                    <option value="Bihar">Bihar (Patna / Gaya)</option>
                    <option value="Madhya Pradesh">Madhya Pradesh (Rewa / Satna)</option>
                  </select>
                </div>
              </div>

              {/* Custom Calendar date select rows */}
              <div className="space-y-2">
                <label className="text-[10px] text-gray-400 font-mono uppercase tracking-wider flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-amber-500" /> Select Date Target (June 2026)
                </label>
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x">
                  {datesList.map((dt) => (
                    <button
                      key={dt.dateStr}
                      type="button"
                      onClick={() => setSelectedDate(dt.dateStr)}
                      className={`flex-shrink-0 w-20 py-2.5 px-1.5 rounded border text-center snap-center transition-all ${
                        selectedDate === dt.dateStr
                          ? "bg-[#D4AF37] border-[#D4AF37] text-black shadow-lg shadow-amber-500/10"
                          : "bg-neutral-900 border-white/5 text-gray-400 hover:border-[#D4AF37]/40"
                      }`}
                    >
                      <span className="text-[10px] font-mono block uppercase tracking-tight">{dt.day}</span>
                      <span className="text-sm font-bold block mt-0.5">{dt.dateStr.split("-")[2]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slots select */}
              <div className="space-y-2">
                <label className="text-[10px] text-gray-400 font-mono uppercase tracking-wider flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-500" /> Executive Time Slot
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {timeSlots.map((ts) => (
                    <button
                      key={ts}
                      type="button"
                      onClick={() => setSelectedTimeSlot(ts)}
                      className={`py-2 px-3 text-left border text-xs rounded transition-all flex items-center justify-between ${
                        selectedTimeSlot === ts
                          ? "bg-amber-950/40 border-[#D4AF37] text-white font-semibold"
                          : "bg-neutral-900 border-white/5 text-gray-400 hover:border-white/10"
                      }`}
                    >
                      <span>{ts}</span>
                      <span className={`w-2 h-2 rounded-full ${selectedTimeSlot === ts ? "bg-amber-500" : "bg-neutral-800"}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Special requirement message */}
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Limo Accommodations / Special Requests</label>
                <textarea
                  rows={2}
                  placeholder="Tell us if you require airport pick up, specific plotting unit checklists, or custom family requirements."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/5 focus:border-[#D4AF37]/50 focus:ring-0 text-white placeholder-gray-600 text-xs py-2 px-3 rounded resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded bg-[#D4AF37] hover:bg-amber-400 text-black font-mono text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-black" /> Processing VIP Charter Registry...
                    </>
                  ) : (
                    <>
                      Secure Complimentary Site visit Pass <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-neutral-950 border border-amber-500/20 p-6 md:p-8 rounded-2xl relative overflow-hidden"
          >
            {/* Elegant luxury ticket watermark shape */}
            <div className="absolute right-0 bottom-0 text-[120px] text-white/5 font-serif select-none pointer-events-none translate-y-20 translate-x-10 leading-none">
              AK
            </div>

            <div className="text-center space-y-4">
              <div className="inline-flex p-3 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase">Inspection Scheduled Successfully</span>
                <h4 className="font-serif text-2xl md:text-3xl text-white mt-1">Your Executive Boarding Pass is Active</h4>
              </div>

              <p className="text-xs text-gray-400 max-w-md mx-auto leading-relaxed">
                An executive relationship manager from our corporate offices is compiling your private dossier. You have been allotted a complimentary pick up transport.
              </p>
            </div>

            {/* Ticket receipt card */}
            <div className="my-6 border-y border-dashed border-white/10 py-5 grid grid-cols-2 gap-4 text-left font-mono text-xs bg-black/40 p-4 rounded-lg">
              <div>
                <span className="text-gray-500 block text-[9px] uppercase">PASS HOLDER</span>
                <span className="text-white font-bold block mt-0.5">{confirmedBooking.name}</span>
              </div>
              <div>
                <span className="text-gray-500 block text-[9px] uppercase">VIP ADMIT ID</span>
                <span className="text-amber-400 font-bold block mt-0.5">{confirmedBooking.id}</span>
              </div>
              <div>
                <span className="text-gray-500 block text-[9px] uppercase">INSPECTION CORRIDOR</span>
                <span className="text-white font-medium block mt-0.5">{confirmedBooking.location}</span>
              </div>
              <div>
                <span className="text-gray-500 block text-[9px] uppercase">APPOINTMENT HOUR</span>
                <span className="text-amber-500 font-medium block mt-0.5">{confirmedBooking.date} / {confirmedBooking.timeSlot.split(" (")[0]}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <a
                href={getWhatsAppBookingUrl(confirmedBooking)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 bg-[#D4AF37] hover:bg-amber-400 text-black font-mono text-[10px] tracking-widest font-bold uppercase rounded flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <MessageSquare className="w-4 h-4 text-black" /> Dispatch Instantly to WhatsApp
              </a>
              <button
                onClick={() => setConfirmedBooking(null)}
                className="py-3 px-6 bg-neutral-900 hover:bg-neutral-800 text-gray-400 hover:text-white font-mono text-[10px] tracking-widest font-bold uppercase rounded border border-white/5 transition-all"
              >
                Schedule Another
              </button>
            </div>

            <div className="text-center mt-5 text-[9px] text-gray-600">
              CIN: {CORPO_DETAILS.cin} • Registered Office: {CORPO_DETAILS.registeredOffice}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
