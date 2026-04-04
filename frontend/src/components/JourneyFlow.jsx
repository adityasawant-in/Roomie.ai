import { Bike, Train, Bus, Footprints, MapPin } from "lucide-react";

const iconMap = {
  auto: Bike,
  train: Train,
  bus: Bus,
  walk: Footprints
};

export default function JourneyFlow({ steps }) {

  if (!steps || steps.length === 0) return null;

  return (
    <div className="mt-6 bg-[#111] border border-white/10 rounded-2xl p-5">

      <h3 className="text-white font-bold text-lg mb-5">
        Journey Flow
      </h3>

      <div className="space-y-6">

        {steps.map((step, index) => {

          const Icon = iconMap[step.type] || MapPin;

          return (

            <div key={index} className="flex items-start gap-4">

              {/* Timeline */}
              <div className="flex flex-col items-center">

                <div className="w-10 h-10 rounded-full bg-[#c8f135]/20 flex items-center justify-center">
                  <Icon size={18} className="text-[#c8f135]" />
                </div>

                {index !== steps.length - 1 && (
                  <div className="w-[2px] h-10 bg-[#c8f135]/30 mt-1" />
                )}

              </div>

              {/* Step Info */}
              <div>

                <p className="text-white font-semibold text-sm">
                  {step.title}
                </p>

                {step.subtitle && (
                  <p className="text-white/40 text-xs mt-1">
                    {step.subtitle}
                  </p>
                )}

              </div>

            </div>

          );

        })}

      </div>

    </div>
  );
}