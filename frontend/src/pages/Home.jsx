import { motion } from "framer-motion";
import { useState } from "react";
import { Briefcase, Home as HomeIcon, Train, Bus, ChevronRight, Map } from "lucide-react";
import SearchBar from "../components/SearchBar";
import WeatherAlert from "../components/WeatherAlert";

const quickCards = [
  { id: "work", label: "Work", sub: "12 min away", Icon: Briefcase, color: "text-white", bg: "bg-white/10" },
  { id: "home", label: "Home", sub: "24 min away", Icon: HomeIcon, color: "text-[#0ea5e9]", bg: "bg-[#0ea5e9]/15" },
];

const transitCards = [
  { id: "metro", label: "Nearest Metro", sub: "Central Station · 500m", Icon: Train, color: "text-[#a855f7]", bg: "bg-[#a855f7]/15" },
  { id: "bus", label: "Bus Station", sub: "North Avenue · Next in 4m", Icon: Bus, color: "text-[#22c55e]", bg: "bg-[#22c55e]/15" },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

export default function Home({ setActivePage, setDestination }) {
  const [searchValue, setSearchValue] = useState("");
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 pt-8 md:pt-12 pb-4 space-y-8 md:space-y-10">

      {/* ── Hero ── */}
      <motion.div
        variants={{ animate: { transition: { staggerChildren: 0.09 } } }}
        initial="initial"
        animate="animate"
        className="flex flex-col items-start lg:items-center lg:text-center"
      >
        {/* Eyebrow label */}
        <motion.p
          variants={fadeUp}
          className="font-display text-[#c8f135] text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase mb-3 leading-none"
        >
          System Ready
        </motion.p>

        {/* Main heading — scales from mobile to desktop without wrapping */}
        <motion.h1
          variants={fadeUp}
          className="font-display text-white font-bold
            text-[2.6rem] leading-[1.08] tracking-[-0.03em]
            sm:text-5xl sm:leading-[1.07] sm:tracking-[-0.03em]
            md:text-6xl md:leading-[1.06] md:tracking-[-0.035em]
            lg:text-7xl lg:leading-[1.05] lg:tracking-[-0.04em]
            max-w-[14ch] lg:max-w-none"
        >
          Your Galactic{" "}
          <span className="text-[#c8f135] whitespace-nowrap">Concierge.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={fadeUp}
          className="font-body text-white/40
            text-sm leading-relaxed
            sm:text-base sm:leading-relaxed
            md:text-lg md:leading-relaxed
            mt-4 max-w-sm sm:max-w-md lg:max-w-lg"
        >
          AI-powered routing. Real-time transit. Zero friction.
        </motion.p>
      </motion.div>

      {/* ── Search + CTA ── */}
      <div className="w-full max-w-2xl lg:mx-auto space-y-3">
        <SearchBar
          onSearch={(value) => {
            setSearchValue(value);
            setDestination(value);
            setActivePage("planner");
          }}
        />

        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          whileHover={{ scale: 1.02, boxShadow: "0 0 32px rgba(200,241,53,0.35)" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            setDestination(searchValue);
            setActivePage("planner");
          }}
          className="w-full bg-[#c8f135] text-black font-display font-bold
            text-sm sm:text-base tracking-widest rounded-2xl py-4 md:py-4.5
            flex items-center justify-center gap-3 transition-all leading-none"
        >
          <Map size={18} strokeWidth={2.5} />
          PLAN ROUTE
        </motion.button>
      </div>

      {/* ── Quick Jump ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
      >
        <div className="flex items-center justify-between mb-4 md:mb-5">
          <h2 className="font-display text-white font-bold
            text-lg leading-snug tracking-[-0.02em]
            sm:text-xl
            md:text-2xl">
            Quick Jump
          </h2>
          <span className="font-display text-white/30 text-[11px] font-semibold tracking-[0.18em] uppercase leading-none">
            Frequent
          </span>
        </div>

        {/* Work / Home: 2-col on mobile → 4-col on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-3 md:mb-4">
          {quickCards.map(({ id, label, sub, Icon, color, bg }) => (
            <motion.button
              key={id}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="bg-[#111] border border-white/8 rounded-2xl p-4 md:p-5 text-left hover:border-white/20 transition-all"
            >
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon size={20} className={color} strokeWidth={2} />
              </div>
              <p className="font-display text-white font-semibold text-sm leading-snug tracking-[-0.01em]">
                {label}
              </p>
              <p className="font-body text-white/40 text-xs mt-1 leading-snug">{sub}</p>
            </motion.button>
          ))}

          {/* Transit cards: full-width on mobile → normal cell on desktop */}
          {transitCards.map(({ id, label, sub, Icon, color, bg }) => (
            <motion.button
              key={id}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="col-span-2 lg:col-span-1 bg-[#111] border border-white/8 rounded-2xl p-4 md:p-5
                flex lg:flex-col items-center lg:items-start gap-4 lg:gap-3
                hover:border-white/20 transition-all"
            >
              <div className={`w-10 h-10 flex-shrink-0 ${bg} rounded-xl flex items-center justify-center`}>
                <Icon size={20} className={color} strokeWidth={2} />
              </div>
              <div className="flex-1 text-left">
                <p className="font-display text-white font-semibold text-sm leading-snug tracking-[-0.01em]">
                  {label}
                </p>
                <p className="font-body text-white/40 text-xs mt-1 leading-snug">{sub}</p>
              </div>
              <ChevronRight size={16} className="text-white/30 lg:hidden flex-shrink-0" />
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* ── Weather alert + AI Insight ── */}
      <div className="lg:grid lg:grid-cols-2 lg:gap-6">
        <WeatherAlert />

        {/* Desktop-only second card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="hidden lg:flex bg-[#111] border border-white/8 rounded-2xl p-6 flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#c8f135]/5 to-transparent pointer-events-none rounded-2xl" />
          <div>
            <p className="font-display text-[#c8f135] text-[11px] font-bold tracking-[0.2em] uppercase mb-1 leading-none">
              AI Insight
            </p>
            <h3 className="font-display text-white font-bold text-xl leading-snug tracking-[-0.02em] mt-2">
              Peak Hours Ahead
            </h3>
            <p className="font-body text-white/50 text-sm md:text-base leading-relaxed mt-2">
              Traffic surge expected between{" "}
              <span className="text-white font-semibold">5:30 – 7:00 PM</span>. Leave now via Metro to save ~22 min.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setActivePage("planner")}
            className="mt-5 self-start bg-white/10 hover:bg-white/15 text-white font-display font-semibold
              text-xs tracking-wide px-4 py-2.5 rounded-xl transition-all leading-none"
          >
            Plan Around It →
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}