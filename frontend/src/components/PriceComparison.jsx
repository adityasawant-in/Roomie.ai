import { motion } from "framer-motion";

const providers = [
  {
    name: "Uber",
    logo: "🚗",
    price: "₹185",
    rawPrice: 185,
    eta: "4 min",
    type: "UberGo",
    color: "from-white/10 to-white/5",
    border: "border-white/10",
    accent: "text-white",
  },
  {
    name: "Ola",
    logo: "🚙",
    price: "₹162",
    rawPrice: 162,
    eta: "6 min",
    type: "Mini",
    color: "from-green-500/10 to-green-500/5",
    border: "border-green-500/20",
    accent: "text-green-400",
  },
  {
    name: "Rapido",
    logo: "🛵",
    price: "₹89",
    rawPrice: 89,
    eta: "3 min",
    type: "Bike",
    color: "from-yellow-500/10 to-yellow-500/5",
    border: "border-yellow-500/20",
    accent: "text-yellow-400",
  },
];

export default function PriceComparison() {
  const cheapest = providers.reduce((a, b) => (a.rawPrice < b.rawPrice ? a : b));

  return (
    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-bold text-sm">Ride Comparison</h3>
        <span className="text-[10px] text-white/30 uppercase tracking-wider">Live Prices</span>
      </div>

      <div className="space-y-3">
        {providers.map((p, i) => {
          const isCheapest = p.name === cheapest.name;
          return (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              whileHover={{ x: 4 }}
              className={`relative flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-r ${p.color} border ${p.border} cursor-pointer transition-all duration-200 ${
                isCheapest ? "ring-1 ring-emerald-400/30 shadow-[0_0_16px_rgba(52,211,153,0.1)]" : ""
              }`}
            >
              {isCheapest && (
                <div className="absolute -top-2 left-3 px-2 py-0.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[9px] font-bold uppercase tracking-wider">
                  Best Deal
                </div>
              )}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl">
                  {p.logo}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{p.name}</div>
                  <div className="text-white/40 text-xs">{p.type} · {p.eta} away</div>
                </div>
              </div>

              <div className="text-right">
                <div className={`text-lg font-black ${isCheapest ? "text-emerald-400" : p.accent}`}>
                  {p.price}
                </div>
                <button className="text-[10px] text-white/40 hover:text-white/70 transition-colors">
                  Book →
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Fraud alert banner */}
      <div className="mt-4 p-3 rounded-xl bg-amber-400/5 border border-amber-400/20 flex items-start gap-2">
        <span className="text-amber-400 mt-0.5">🛡️</span>
        <div>
          <p className="text-amber-400 text-xs font-semibold">Fare Protection Active</p>
          <p className="text-white/40 text-[10px] mt-0.5">AI is monitoring for surge pricing anomalies.</p>
        </div>
      </div>
    </div>
  );
}