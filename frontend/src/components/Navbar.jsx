import { Menu, Map, BarChart2, Home } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { loginWithGoogle, logoutUser } from "../services/authService";
import useAuth from "../utils/useAuth";

const tabs = [
  { id: "home", label: "Home", Icon: Home },
  { id: "planner", label: "Planner", Icon: Map },
  { id: "dashboard", label: "Dashboard", Icon: BarChart2 },
];

export default function Navbar({ activePage, setActivePage }) {

  const user = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8 flex items-center justify-between h-14 md:h-16">

        {/* Left: hamburger + logo */}
        <div className="flex items-center gap-3">
          <button className="text-[#c8f135] hover:text-white transition-colors lg:hidden">
            <Menu size={22} strokeWidth={2} />
          </button>
          <span className="font-display text-[#c8f135] font-bold text-xl tracking-tight">
            Roomie.ai
          </span>
        </div>

        {/* Center navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/5 rounded-2xl p-1">
          {tabs.map(({ id, label, Icon }) => {
            const isActive = activePage === id;

            return (
              <button
                key={id}
                onClick={() => setActivePage(id)}
                className={`relative flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                  isActive ? "text-black" : "text-white/50 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="desktop-nav-pill"
                    className="absolute inset-0 bg-[#c8f135] rounded-xl"
                  />
                )}

                <Icon size={15} className="relative z-10" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="relative">

          {user ? (
            <>
              <div
                onClick={() => setOpen(!open)}
                className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#c8f135]/40 hover:ring-[#c8f135] cursor-pointer"
              >
                <img
                  src={user.photoURL}
                  alt="profile"
                  className="w-full h-full object-cover"
                />
              </div>

              {open && (
                <div className="absolute right-0 mt-2 bg-[#111] border border-white/10 rounded-lg shadow-lg p-2">
                  <button
                    onClick={logoutUser}
                    className="text-sm text-white hover:text-red-400 px-3 py-1"
                  >
                    Logout
                  </button>
                </div>
              )}
            </>
          ) : (
            <button
              onClick={loginWithGoogle}
              className="bg-[#c8f135] text-black px-4 py-1.5 rounded-lg text-sm font-semibold"
            >
              Login
            </button>
          )}

        </div>

      </div>
    </motion.header>
  );
}