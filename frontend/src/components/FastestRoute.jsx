import { Bike, Bus, Train, Zap } from "lucide-react";

const iconMap = {
  bike: Bike,
  bus: Bus,
  train: Train
};

export default function FastestRoute({ route, onClick }) {

  if (!route) return null;

  const Icon = iconMap[route.type] || Bus;

  return (
    <div
      onClick={onClick}
      className="mt-6 bg-[#0f172a] border border-[#c8f135]/30 rounded-2xl p-5 flex items-center justify-between cursor-pointer hover:scale-[1.02] transition-all"
    >

      {/* LEFT SIDE */}
      <div className="flex items-center gap-4">

        <div className="w-12 h-12 rounded-xl bg-[#c8f135]/20 flex items-center justify-center">
          <Icon size={24} className="text-[#c8f135]" />
        </div>

        <div>

          <p className="text-[#c8f135] text-xs font-bold uppercase tracking-widest">
            Fastest Option
          </p>

          <p className="text-white font-bold text-lg">
            {route.name}
          </p>

          <p className="text-white/40 text-sm">
            {route.duration} • {route.eta}
          </p>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-2 text-[#c8f135]">

        <Zap size={18} />
        <span className="font-bold">Best</span>

      </div>

    </div>
  );
}