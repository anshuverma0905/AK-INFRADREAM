import React, { useState, useEffect } from "react";
import { TrendingUp, Award, DollarSign, Calculator, HelpCircle, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function InvestmentCalculator() {
  const [initialInvestment, setInitialInvestment] = useState<number>(1500000); // 15 Lakhs
  const [years, setYears] = useState<number>(5);
  const [appreciationRate, setAppreciationRate] = useState<number>(22); // 22% standard high growth for land

  const [futureValue, setFutureValue] = useState<number>(0);
  const [netGain, setNetGain] = useState<number>(0);
  const [roiPercentage, setRoiPercentage] = useState<number>(0);
  const [multiplier, setMultiplier] = useState<number>(1);

  // Compound Interest Calculation: A = P(1 + r)^t
  useEffect(() => {
    const rate = appreciationRate / 100;
    const compoundAmount = initialInvestment * Math.pow(1 + rate, years);
    const gain = compoundAmount - initialInvestment;
    const roi = (gain / initialInvestment) * 100;
    const mult = compoundAmount / initialInvestment;

    setFutureValue(Math.round(compoundAmount));
    setNetGain(Math.round(gain));
    setRoiPercentage(Math.round(roi));
    setMultiplier(parseFloat(mult.toFixed(2)));
  }, [initialInvestment, years, appreciationRate]);

  // Format money into Indian Lakhs / Crores
  const formatIndianCurrency = (num: number) => {
    if (num >= 10000000) {
      return `₹${(num / 10000000).toFixed(2)} Crore`;
    } else if (num >= 100000) {
      return `₹${(num / 100000).toFixed(1)} Lakh`;
    }
    return `₹${num.toLocaleString("en-IN")}`;
  };

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8" id="calculator-sec">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-5 border-b border-white/5">
        <div>
          <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-amber-500" /> Wealth Projection Engine
          </span>
          <h3 className="font-serif text-2xl md:text-3xl text-white mt-1">
            Plot Valuation & ROI Calculator
          </h3>
        </div>
        <div className="mt-3 md:mt-0 flex items-center gap-2 text-xs font-mono text-gray-500 bg-black/40 px-3 py-1.5 rounded-full border border-white/5">
          <Calculator className="w-3.5 h-3.5 text-amber-500" /> INSTITUTIONAL PROJECTION ALGORITHM
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Sliders Configuration */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Initial Investment Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                Capital Commitment (Initial Capital)
              </label>
              <span className="font-mono text-base font-bold text-amber-400">
                {formatIndianCurrency(initialInvestment)}
              </span>
            </div>
            <input
              type="range"
              min={500000} // 5 Lakhs
              max={20000000} // 2 Crore
              step={100000} // 1 Lakh steps
              value={initialInvestment}
              onChange={(e) => setInitialInvestment(Number(e.target.value))}
              className="w-full h-1 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
            />
            <div className="flex justify-between text-[10px] font-mono text-gray-600">
              <span>₹5 Lakhs</span>
              <span>₹50 Lakhs</span>
              <span>₹1 Crore</span>
              <span>₹2 Crores</span>
            </div>
          </div>

          {/* Duration in Years */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                Holding Horizon (Investment Period)
              </label>
              <span className="font-mono text-base font-bold text-amber-400">
                {years} {years === 1 ? "Year" : "Years"}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={15}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full h-1 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
            />
            <div className="flex justify-between text-[10px] font-mono text-gray-600">
              <span>1 Year</span>
              <span>5 Years</span>
              <span>10 Years</span>
              <span>15 Years</span>
            </div>
          </div>

          {/* Expected Annual Appreciation */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                Expected Annual Appreciation %
              </label>
              <span className="font-mono text-base font-bold text-[#D4AF37]">
                {appreciationRate}% <span className="text-[10px] text-emerald-400 font-normal">(High-Yield Corridor)</span>
              </span>
            </div>
            <input
              type="range"
              min={8}
              max={35}
              step={1}
              value={appreciationRate}
              onChange={(e) => setAppreciationRate(Number(e.target.value))}
              className="w-full h-1 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
            />
            <div className="flex justify-between text-[10px] font-mono text-gray-600">
              <span>8% (Conservative)</span>
              <span>18% (Varanasi Ringroad typical)</span>
              <span>25% (Prayagraj Smart City)</span>
              <span>35% (Pre-Launch Maximum)</span>
            </div>
          </div>

          {/* Premium Advice notice */}
          <div className="p-4 bg-black/60 rounded-xl border border-[#D4AF37]/15 flex items-start gap-4">
            <div className="p-2 rounded-lg bg-amber-500/10 text-[#D4AF37] mt-0.5">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-sans text-xs font-bold text-white uppercase tracking-wider">
                Why Land Plots Outperform Standard MF & Gold Investments?
              </h5>
              <p className="text-gray-400 text-[11px] mt-1 leading-relaxed">
                Since 2018, A.K. Infradream gated plotting layouts have averaged a yearly appreciation rate of{" "}
                <strong className="text-amber-500 font-mono">19% to 26%</strong>. High infrastructural developments around Prayagraj Outer Ring Road and Patna’s Bihta Corridor ensure high asset liquidity.
              </p>
            </div>
          </div>
        </div>

        {/* Live Calculation Results */}
        <div className="lg:col-span-5 glass-panel rounded-xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
          {/* Decorative geometric shine background */}
          <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-br from-[#D4AF37] to-transparent opacity-5 blur-2xl pointer-events-none" />

          <div className="space-y-6">
            <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" /> Compound Return Matrix
            </span>

            {/* Display future value */}
            <div>
              <span className="text-xs text-gray-500 block uppercase tracking-wider">Total Projected Land Value</span>
              <div className="text-3xl md:text-4xl font-serif font-bold text-white tracking-tight mt-1 flex items-baseline gap-2">
                {formatIndianCurrency(futureValue)}
                <span className="text-xs font-mono font-medium text-emerald-400">
                  ({multiplier}x Gain)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
              <div>
                <span className="text-[10px] text-gray-500 block uppercase tracking-wider">Net Wealth Profit</span>
                <span className="text-lg font-mono font-bold text-amber-500 block mt-1">
                  +{formatIndianCurrency(netGain)}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-gray-500 block uppercase tracking-wider">Absolute ROI</span>
                <span className="text-lg font-mono font-bold text-emerald-400 block mt-1">
                  +{roiPercentage}%
                </span>
              </div>
            </div>

            {/* Simulated Yearly Growth Trend graph */}
            <div className="space-y-2 mt-4 pt-4 border-t border-white/5">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Appreciation Trajectory Curve</span>
              <div className="h-10 flex items-end gap-1.5 pt-2">
                {[...Array(6)].map((_, idx) => {
                  const chunkRate = (idx / 5) * 100;
                  const factor = Math.pow(1 + appreciationRate / 100, (years / 5) * idx);
                  const isLast = idx === 5;
                  return (
                    <div key={idx} className="flex-grow flex flex-col items-center">
                      <div 
                        className={`w-full rounded-t-sm transition-all duration-500 ${
                          isLast ? "bg-amber-500" : "bg-neutral-800 hover:bg-neutral-700"
                        }`}
                        style={{ height: `${Math.max(15, Math.min(100, 15 + factor * 15))}%` }}
                      />
                      <span className="text-[8px] font-mono text-gray-600 mt-1">Yr {Math.round((years / 5) * idx)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-white/5">
            <a
              href="#visit-sec"
              className="w-full text-center py-3 bg-gradient-to-r from-amber-600 via-[#D4AF37] to-amber-600 text-black font-mono text-xs font-bold tracking-widest uppercase rounded flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 hover:brightness-110 active:scale-[0.98] transition-all"
            >
              Lock Land Block At Current Rate <ArrowRight className="w-4 h-4" />
            </a>
            <span className="text-[9px] text-gray-500 text-center block mt-2 font-sans">
              *Projections are computed using typical Compound CAGR standard indicators as observed across UP-MP developments.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
