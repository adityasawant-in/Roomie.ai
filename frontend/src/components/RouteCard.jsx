import { motion } from "framer-motion";
import { Bike, Bus, Train, Clock, IndianRupee } from "lucide-react";

const iconMap = {
  bike: { Icon: Bike, bg: "bg-[#0ea5e9]/20", color: "text-[#0ea5e9]" },
  bus: { Icon: Bus, bg: "bg-[#a855f7]/20", color: "text-[#a855f7]" },
  train: { Icon: Train, bg: "bg-[#22c55e]/20", color: "text-[#22c55e]" },
};

export default function RouteCard({ route, index, isFastest, onClick }) {

  const { Icon, bg, color } = iconMap[route.type] || iconMap.bus;

  return (
    <motion.div
      onClick={onClick}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.02, translateY: -2 }}
      whileTap={{ scale: 0.98 }}
      className="relative bg-[#111] border border-white/8 rounded-2xl p-4 md:p-5 cursor-pointer overflow-hidden group h-full"
    >

      {/* Hover glow */}
      <div className="absolute inset-0 bg-[#c8f135]/0 group-hover:bg-[#c8f135]/3 transition-all rounded-2xl" />

      {/* FASTEST badge */}
      {isFastest && (
        <div className="absolute top-3 right-3 bg-[#0ea5e9] text-white text-[10px] font-black px-2.5 py-0.5 rounded-full tracking-widest">
          FASTEST
        </div>
      )}

      {/* Main row */}
      <div className="flex items-center gap-4">

        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
          <Icon size={22} className={color} strokeWidth={2} />
        </div>

        {/* Name + subtitle */}
        <div className="flex-1 min-w-0">

          <p
            className="text-white font-bold text-base truncate"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {route.name}
          </p>

          <p className="text-white/40 text-xs mt-0.5">
            {route.subtitle}
          </p>

        </div>

        {/* Duration */}
        <div className="text-right flex-shrink-0">

          <div className="flex items-center gap-1 justify-end">
            <Clock size={12} className="text-[#c8f135]" />
            <span
              className="text-white font-black text-lg"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              {route.duration}
            </span>
          </div>

          <p className="text-white/40 text-xs">
            {route.eta}
          </p>

        </div>

      </div>

      {/* Bottom row */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">

        <span className="text-white/30 text-xs">
          {route.tag}
        </span>

        {route.price && (
          <div className="flex items-center gap-0.5 text-white font-bold text-sm">
            <IndianRupee size={13} strokeWidth={2.5} />
            {route.price}
          </div>
        )}

      </div>

    </motion.div>
  );
}