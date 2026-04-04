import { motion } from "framer-motion";

export default function StatsCard({ icon: Icon, iconBg, label, value, sub, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03 }}
      className="bg-[#111] border border-white/8 rounded-2xl p-5 md:p-6 flex flex-col gap-3 cursor-default h-full"
    >
      <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`}>
        <Icon size={20} strokeWidth={2} />
      </div>
      <div>
        <p
          className="text-white/40 text-xs uppercase tracking-widest font-medium"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {label}
        </p>
        <p className="text-white font-black text-2xl md:text-3xl mt-1" style={{ fontFamily: "'Syne', sans-serif" }}>
          {value}
        </p>
        {sub && <p className="text-[#c8f135] text-xs mt-0.5 font-medium">{sub}</p>}
      </div>
    </motion.div>
  );
}