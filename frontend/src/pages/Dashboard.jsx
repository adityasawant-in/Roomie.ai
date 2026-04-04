import { motion } from "framer-motion";
import { Rocket, Wallet, Clock, ArrowUpRight } from "lucide-react";
import StatsCard from "../components/Statscard";

const recentRoutes = [
  { id: 1, from: "Indiranagar", to: "Whitefield", dist: "14.2 km", time: "32 mins", mode: "AI Optimized", saving: 140, img: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=80&q=80" },
  { id: 2, from: "Airport", to: "Express", dist: "32.5 km", time: "45 mins", mode: "Metro Link", saving: 320, img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=80&q=80" },
  { id: 3, from: "HSR Layout", to: "Cluster", dist: "5.8 km", time: "18 mins", mode: "Multi-modal", saving: 85, img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=80&q=80" },
  { id: 4, from: "Koramangala", to: "MG Road", dist: "8.1 km", time: "22 mins", mode: "Rapido", saving: 60, img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=80&q=80" },
  { id: 5, from: "Yelahanka", to: "Electronic City", dist: "28.4 km", time: "55 mins", mode: "AI Optimized", saving: 210, img: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=80&q=80" },
  { id: 6, from: "Hebbal", to: "Silk Board", dist: "18.7 km", time: "40 mins", mode: "Metro Link", saving: 175, img: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=80&q=80" },
];

const days = ["M", "T", "W", "T", "F", "S", "S"];
const barHeights = [55, 80, 40, 95, 70, 30, 60];

export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 pt-6 md:pt-10 pb-4 space-y-6 md:space-y-8">

      {/* ── Title ── */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
          Real-Time Travel Intelligence
        </p>
        <h1 className="text-white font-black text-3xl md:text-4xl" style={{ fontFamily: "'Syne', sans-serif" }}>
          Performance <span className="text-[#c8f135]">Snapshot</span>
        </h1>
      </motion.div>

      {/* ── Stats: hero + 2 side cards on mobile → 3-col on desktop ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Hero stat — spans 1 col on mobile, 1 of 3 on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          whileHover={{ scale: 1.02 }}
          className="bg-[#111] border border-white/8 rounded-2xl p-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#c8f135]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-[#c8f135]/15 rounded-xl flex items-center justify-center">
              <Rocket size={22} className="text-[#c8f135]" strokeWidth={2} />
            </div>
            <span className="text-[#c8f135] text-xs font-black tracking-widest" style={{ fontFamily: "'Syne', sans-serif" }}>
              +12% VS LAST MONTH
            </span>
          </div>
          <p className="text-white/40 text-xs uppercase tracking-widest font-bold mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
            Trips Planned
          </p>
          <p className="text-white font-black text-5xl md:text-6xl" style={{ fontFamily: "'Syne', sans-serif" }}>248</p>
        </motion.div>

        <StatsCard
          icon={Wallet}
          iconBg="bg-[#0ea5e9]/15 text-[#0ea5e9]"
          label="Money Saved"
          value="₹12,450"
          sub="This month"
          index={1}
        />
        <StatsCard
          icon={Clock}
          iconBg="bg-[#a855f7]/15 text-[#a855f7]"
          label="Avg. Time"
          value="42 min"
          sub="Per trip"
          index={2}
        />
      </div>

      {/* ── Weekly chart ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="bg-[#111] border border-white/8 rounded-2xl p-5 md:p-6"
      >
        <div className="flex items-center justify-between mb-1">
          <div>
            <h3 className="text-white font-black text-base md:text-lg" style={{ fontFamily: "'Syne', sans-serif" }}>
              Weekly Mobility
            </h3>
            <p className="text-white/30 text-xs">Total distance efficiency per day</p>
          </div>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#c8f135]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#0ea5e9]" />
          </div>
        </div>

        <div className="flex items-end gap-2 md:gap-4 mt-5 h-24 md:h-32">
          {days.map((day, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.4 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ height: `${barHeights[i]}%`, originY: 1 }}
                className={`w-full rounded-md ${i === 3 ? "bg-[#c8f135]" : "bg-white/15 hover:bg-white/25 transition-colors"}`}
              />
              <span className="text-white/30 text-[10px] md:text-xs" style={{ fontFamily: "'Syne', sans-serif" }}>{day}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Recent Routes ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.4 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-black text-lg md:text-xl" style={{ fontFamily: "'Syne', sans-serif" }}>
            Recent Routes
          </h2>
          <button
            className="text-[#c8f135] text-xs font-black tracking-widest uppercase hover:text-white transition-colors"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            View All
          </button>
        </div>

        {/* Mobile: single col | md: 2-col | lg: 3-col */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {recentRoutes.map(({ id, from, to, dist, time, mode, saving, img }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.07, duration: 0.4 }}
              whileHover={{ scale: 1.02 }}
              className="bg-[#111] border border-white/8 rounded-2xl p-4 flex items-center gap-4 cursor-pointer hover:border-white/20 transition-all"
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                <img src={img} alt={from} className="w-full h-full object-cover opacity-70" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-bold text-sm truncate" style={{ fontFamily: "'Syne', sans-serif" }}>
                  {from} → {to}
                </p>
                <p className="text-white/40 text-xs mt-0.5 truncate">{dist} · {time} · {mode}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <div
                  className="flex items-center gap-0.5 text-[#c8f135] font-black text-sm"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  <span>-₹{saving}</span>
                  <ArrowUpRight size={12} strokeWidth={3} />
                </div>
                <p className="text-white/30 text-[10px] uppercase tracking-wider">savings</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}