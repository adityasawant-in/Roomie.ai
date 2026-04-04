import { Navigation, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function SearchBar({ onSearch, placeholder = "Where do you want to go?" }) {
  const [query, setQuery] = useState("");

  const handleSubmit = () => {
    if (onSearch) onSearch(query);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.15, duration: 0.4 }}
      className="flex items-center gap-3 bg-[#161616] border border-white/10 rounded-2xl px-4 py-3.5 focus-within:border-[#c8f135]/40 transition-all"
    >
      <Navigation size={18} className="text-white/30 flex-shrink-0" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        placeholder={placeholder}
        className="flex-1 bg-transparent text-white/80 placeholder:text-white/25 text-sm md:text-base leading-snug outline-none font-body"
      />
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={handleSubmit}
        className="bg-[#c8f135] text-black rounded-xl p-2 flex items-center justify-center hover:bg-[#d8ff4a] transition-colors flex-shrink-0"
      >
        <ArrowRight size={16} strokeWidth={2.5} />
      </motion.button>
    </motion.div>
  );
}