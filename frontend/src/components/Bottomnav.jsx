import { Home, Map, BarChart2 } from "lucide-react";
import { motion } from "framer-motion";

const tabs = [
  { id: "home", label: "HOME", Icon: Home },
  { id: "planner", label: "PLANNER", Icon: Map },
  { id: "dashboard", label: "DASHBOARD", Icon: BarChart2 },
];

export default function BottomNav({ activePage, setActivePage }) {
  return (
    /* Hidden on desktop — desktop uses Navbar tabs instead */
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-50 px-4 pb-4">
      <div className="max-w-lg mx-auto bg-[#111]/90 backdrop-blur-2xl border border-white/10 rounded-2xl flex items-center justify-around px-2 py-3">
        {tabs.map(({ id, label, Icon }) => {
          const isActive = activePage === id;
          return (
            <button
              key={id}
              onClick={() => setActivePage(id)}
              className="relative flex flex-col items-center gap-1 px-6 py-1 rounded-xl transition-all"
            >
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-bg"
                  className="absolute inset-0 bg-[#c8f135]/15 rounded-xl"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <Icon
                size={20}
                strokeWidth={isActive ? 2.5 : 1.8}
                className={isActive ? "text-[#c8f135]" : "text-white/40"}
              />
              <span
                className={`text-[10px] font-bold tracking-widest ${isActive ? "text-[#c8f135]" : "text-white/40"}`}
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}