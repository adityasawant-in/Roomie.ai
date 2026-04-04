import { Zap, CloudRain } from "lucide-react";
import { motion } from "framer-motion";

export default function WeatherAlert() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.4 }}
      className="bg-[#111] border border-white/8 rounded-2xl p-5 md:p-6 relative overflow-hidden h-full"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#c8f135]/5 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-start justify-between mb-3">
        <div>
          <p
            className="text-[#c8f135] text-[10px] font-black tracking-widest uppercase mb-1"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Live Intelligence
          </p>
          <div className="flex items-center gap-2">
            <CloudRain size={18} className="text-white" />
            <h3 className="text-white font-black text-lg" style={{ fontFamily: "'Syne', sans-serif" }}>
              Weather Alert
            </h3>
          </div>
        </div>
        <div className="bg-white/10 border border-white/10 rounded-full p-2 flex-shrink-0">
          <Zap size={16} className="text-[#c8f135]" fill="#c8f135" />
        </div>
      </div>

      <p className="text-white/60 text-sm leading-relaxed">
        Light rain expected in{" "}
        <span className="text-white font-bold">15 minutes</span>. Consider the Metro for your next route to stay dry.
      </p>

      <div className="flex gap-1.5 mt-4">
        <div className="h-1 w-8 bg-white rounded-full" />
        <div className="h-1 w-4 bg-white/30 rounded-full" />
        <div className="h-1 w-4 bg-white/30 rounded-full" />
      </div>
    </motion.div>
  );
}