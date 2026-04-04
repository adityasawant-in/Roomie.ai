import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Home from "./pages/Home";
import Planner from "./pages/Planner";
import Dashboard from "./pages/Dashboard";

import BottomNav from "./components/BottomNav";
import Navbar from "./components/Navbar";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.22 } },
};

export default function App() {

  const [activePage, setActivePage] = useState("home");

  // GLOBAL DESTINATION STATE (shared between Home & Planner)
  const [destination, setDestination] = useState("");

  const renderPage = () => {

    if (activePage === "home") {
      return (
        <Home
          setActivePage={setActivePage}
          setDestination={setDestination}
        />
      );
    }

    if (activePage === "planner") {
      return (
        <Planner
          destination={destination}
          setDestination={setDestination}
        />
      );
    }

    if (activePage === "dashboard") {
      return <Dashboard />;
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">

      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="pb-28 lg:pb-24">

        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>

      </main>

      <BottomNav
        activePage={activePage}
        setActivePage={setActivePage}
      />

    </div>
  );
}