import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User, Sparkles, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CORPO_DETAILS } from "../data";

interface ChatMessage {
  role: "user" | "concierge";
  text: string;
}

export default function AiConcierge() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [userInput, setUserInput] = useState<string>("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      role: "concierge",
      text: "Welcome to A. K. Infradream. I am your elite Property Investment Concierge. How may I assist you with securing legally clear land layouts or calculating appreciation in Uttar Pradesh, Bihar, or Madhya Pradesh today?"
    }
  ]);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const endOfChatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      endOfChatRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, isOpen, loading]);

  const presetInquiries = [
    "What is the average ROI in Prayagraj?",
    "Tell me about Patna Smart Central.",
    "Why is immediate land mutation important?",
    "How does site booking work?"
  ];

  const handleSend = async (messageToSend: string) => {
    if (!messageToSend.trim() || loading) return;

    setErrorText(null);
    const newHistory = [...chatHistory, { role: "user" as const, text: messageToSend }];
    setChatHistory(newHistory);
    setUserInput("");
    setLoading(true);

    try {
      // Map history to server's expected payload (role conversion: concierge -> model)
      const formattedHistory = chatHistory.map((m) => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: messageToSend,
          chatHistory: formattedHistory
        })
      });

      if (res.ok) {
        const data = await res.json();
        setChatHistory((prev) => [...prev, { role: "concierge", text: data.text }]);
      } else {
        const data = await res.json();
        throw new Error(data.error || "Failed to contact concierge hub.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorText(err.message || "Concierge is momentarily offline.");
      setChatHistory((prev) => [
        ...prev,
        {
          role: "concierge",
          text: "I apologize, our regional secure signal is experiencing high workload. Please feel free to call Mr. Anshu Verma directly at +91 7081228384 or submit an appointment booking below for instant assistance."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Concierge Bubble Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="p-4 rounded-full bg-gradient-to-tr from-amber-600 via-[#D4AF37] to-amber-400 text-black shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center gap-2 group border border-white/20"
        >
          <MessageSquare className="w-5 h-5 animate-pulse" />
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300">
            AI INVESTMENT CONCIERGE
          </span>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-black animate-ping" />
        </button>
      </div>

      {/* Slide-out Overlay drawer container */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end">
            
            {/* Backdrop click to close */}
            <div className="absolute inset-0" onClick={() => setIsOpen(false)} />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative w-full max-w-md h-full glass-panel border-l border-white/10 flex flex-col justify-between shadow-2xl z-20"
            >
              {/* Header */}
              <div className="p-4 border-b border-white/10 bg-black/40 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-full bg-amber-500/10 border border-[#D4AF37]/30 text-[#D4AF37]">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-white flex items-center gap-1.5 leading-none">
                      AK Wealth Concierge <Sparkles className="w-3 h-3 text-amber-500" />
                    </h4>
                    <span className="text-[9px] font-mono text-emerald-400 tracking-wider">SECURE GEN-AI CORE V3.5</span>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-full hover:bg-neutral-800 text-gray-500 hover:text-white transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Chat log output container */}
              <div className="flex-grow overflow-y-auto p-4 space-y-4">
                {chatHistory.map((msg, idx) => {
                  const isConcierge = msg.role === "concierge";
                  return (
                    <div
                      key={idx}
                      className={`flex ${isConcierge ? "justify-start" : "justify-end"} items-start gap-2.5`}
                    >
                      {isConcierge && (
                        <div className="p-1 rounded bg-[#D4AF37] text-black text-[10px] font-serif font-bold mt-1 shadow-md">
                          AK
                        </div>
                      )}
                      <div
                        className={`max-w-[78%] rounded-xl p-3 text-xs leading-relaxed ${
                          isConcierge
                            ? "bg-neutral-900 border border-white/5 text-gray-300"
                            : "bg-[#D4AF37] text-black font-medium"
                        }`}
                      >
                        {msg.text}
                      </div>

                      {!isConcierge && (
                        <div className="p-1 bg-neutral-800 text-gray-300 rounded font-mono text-[10px] mt-1 border border-white/5">
                          VIP
                        </div>
                      )}
                    </div>
                  );
                })}

                {loading && (
                  <div className="flex justify-start items-center gap-2.5">
                    <div className="p-1 rounded bg-[#D4AF37] text-black text-[10px] font-serif font-semibold shadow-md">
                      AK
                    </div>
                    <div className="bg-neutral-950 border border-white/5 p-3 rounded-lg flex items-center gap-2 text-[10px] text-gray-500 font-mono">
                      <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce delay-100" />
                      <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce delay-200" />
                      <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce delay-300" />
                      Analyzing investment projections...
                    </div>
                  </div>
                )}

                {errorText && (
                  <div className="flex items-center gap-1.5 p-2 bg-red-950/20 border border-red-500/20 rounded text-red-400 text-[10px] font-mono">
                    <AlertCircle className="w-3.5 h-3.5" /> {errorText}
                  </div>
                )}

                <div ref={endOfChatRef} />
              </div>

              {/* Presets and entry */}
              <div className="p-4 border-t border-white/10 bg-black/40 space-y-3">
                {/* Preset Chips */}
                {chatHistory.length < 3 && (
                  <div className="space-y-1.5">
                    <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest block">Suggested VIP Queries</span>
                    <div className="flex flex-wrap gap-1.5">
                      {presetInquiries.map((q, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSend(q)}
                          className="bg-neutral-900 hover:bg-neutral-800 text-[10px] text-amber-500 border border-white/5 py-1 px-2 rounded-full transition-all text-left"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Entry Field */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={userInput}
                    onKeyDown={(e) => e.key === "Enter" && handleSend(userInput)}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Enter your investment question..."
                    className="flex-grow bg-neutral-900 border border-white/5 focus:border-[#D4AF37] text-white text-xs py-2.5 px-3 rounded text-left placeholder-gray-600 focus:ring-0"
                  />
                  <button
                    onClick={() => handleSend(userInput)}
                    disabled={!userInput.trim() || loading}
                    className="p-2 px-3 rounded bg-[#D4AF37] hover:bg-amber-400 disabled:opacity-40 text-black hover:scale-105 active:scale-95 transition-all text-sm font-bold flex items-center justify-center border border-white/10"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-center text-[8px] text-gray-600">
                  Information and layouts are verified since 2018. CIN: {CORPO_DETAILS.cin}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
