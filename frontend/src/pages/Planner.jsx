import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Map, SlidersHorizontal } from "lucide-react";
import RouteCard from "../components/RouteCard";
import { getUserLocation } from "../utils/location";
import MapView from "../components/MapView";
import FastestRoute from "../components/FastestRoute";
import JourneyFlow from "../components/JourneyFlow";
import { searchPlaces } from "../utils/geocode";

function getTrainFare(distanceKm) {

  if (distanceKm <= 50) return Math.max(10, Math.round(distanceKm * 0.8));
  if (distanceKm <= 200) return Math.round(distanceKm * 0.6);
  if (distanceKm <= 800) return Math.round(distanceKm * 0.9);

  return Math.round(distanceKm * 1.2);

}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Planner({ destination, setDestination }) {

  const [location, setLocation] = useState(null);
  const [destinationCoords, setDestinationCoords] = useState(null);
  const [routeCoords, setRouteCoords] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [journeySteps, setJourneySteps] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);

  useEffect(() => {

    const fetchLocation = async () => {
      try {
        const loc = await getUserLocation();
        setLocation(loc);
      } catch (err) {
        console.log("Location error:", err);
      }
    };

    fetchLocation();

  }, []);

  const handlePlanRoute = async () => {

    if (!destination || !location) return;

    let dest;

    if (selectedPlace) {

      dest = {
        lat: selectedPlace.lat,
        lng: selectedPlace.lng,
        name: selectedPlace.name
      };

    } else {

      const geo = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${destination}&format=json`
      );

      const geoData = await geo.json();

      if (!geoData.length) {
        alert("Location not found");
        return;
      }

      dest = {
        lat: parseFloat(geoData[0].lat),
        lng: parseFloat(geoData[0].lon),
        name: destination
      };

    }

    setDestinationCoords(dest);

    const route = await fetch(
      `https://router.project-osrm.org/route/v1/driving/${location.lng},${location.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson`
    );

    const routeData = await route.json();
    const routeInfo = routeData.routes[0];

    const coords = routeInfo.geometry.coordinates.map(
      (c) => [c[1], c[0]]
    );

    setRouteCoords(coords);

    const distanceKm = routeInfo.distance / 1000;

    const rapidoTime = Math.round((distanceKm / 35) * 60);
    const busTime = Math.round((distanceKm / 20) * 60);
    const trainTime = Math.round((distanceKm / 45) * 60);

    const routesData = [

      {
        id: 1,
        type: "bike",
        name: "Rapido",
        subtitle: "Doorstep pickup",
        duration: rapidoTime,
        price: Math.round(distanceKm * 8),
        tag: "Bike ride"
      },

      {
        id: 2,
        type: "bus",
        name: "Bus",
        subtitle: "Public transport",
        duration: busTime,
        price: Math.round(distanceKm * 2),
        tag: "Budget option"
      },

      {
        id: 3,
        type: "train",
        name: "Train",
        subtitle: "Rail transit",
        duration: trainTime,
        price: getTrainFare(distanceKm),
        tag: "Eco friendly"
      }

    ];

    const fastestTime = Math.min(...routesData.map(r => r.duration));

    const updatedRoutes = routesData.map(r => ({

      ...r,
      duration: `${r.duration} min`,
      fastest: r.duration === fastestTime

    }));

    setRoutes(updatedRoutes);

    if (distanceKm < 5) {

      setJourneySteps([
        { type: "walk", label: "Walk to destination" }
      ]);

    }

    else if (distanceKm < 20) {

      setJourneySteps([
        { type: "auto", label: "Auto to destination" }
      ]);

    }

    else if (distanceKm < 80) {

      setJourneySteps([
        { type: "auto", label: "Auto to nearest station" },
        { type: "train", label: "Train ride" },
        { type: "walk", label: "Walk to destination" }
      ]);

    }

    else {

      setJourneySteps([
        { type: "auto", label: "Auto to station" },
        { type: "train", label: "Express train" },
        { type: "bus", label: "Bus to destination" },
        { type: "walk", label: "Walk to final location" }
      ]);

    }

  };

  const openService = (route) => {

    if (!location || !destinationCoords) return;

    const start = `${location.lat},${location.lng}`;
    const end = `${destinationCoords.lat},${destinationCoords.lng}`;

    window.open(
      `https://www.google.com/maps/dir/${start}/${end}`,
      "_blank"
    );

  };

  return (

    <div className="max-w-6xl mx-auto px-4 md:px-8 pt-8 pb-6 space-y-8">

      <motion.div variants={fadeUp} initial="initial" animate="animate">

        <h1 className="text-white font-bold text-4xl">
          Route <span className="text-[#c8f135]">Planner</span>
        </h1>

        <p className="text-white/40 mt-1">
          AI-optimized routes with real-time travel estimates.
        </p>

      </motion.div>

      <div className="lg:grid lg:grid-cols-[380px_1fr] gap-8">

        <div className="space-y-4">

          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            className="bg-[#111] border border-white/10 rounded-2xl p-6 space-y-4"
          >

            <div className="flex items-center gap-4">

              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-[#0ea5e9]" />
                <div className="w-px h-8 bg-white/20" />
                <MapPin size={14} className="text-white/40" />
              </div>

              <div>

                <p className="text-white/30 text-xs uppercase">From</p>

                <p className="text-white font-semibold">

                  {location
                    ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`
                    : "Detecting location..."}

                </p>

              </div>

            </div>

            <div className="h-px bg-white/10" />

            <div className="flex items-center gap-4">

              <MapPin size={16} className="text-white/40" />

              <div className="flex-1">

                <p className="text-white/30 text-xs uppercase">To</p>

                <input
                  value={destination}
                  onChange={async (e) => {

                    const value = e.target.value;

                    setDestination(value);

                    const results = await searchPlaces(value);

                    setSuggestions(results);

                  }}
                  placeholder="Enter destination..."
                  className="w-full bg-transparent text-white outline-none"
                />

                {suggestions.length > 0 && (

                  <div className="bg-[#111] border border-white/10 rounded-xl mt-2">

                    {suggestions.map((place, i) => (

                      <div
                        key={i}
                        onClick={() => {

                          setDestination(place.name);
                          setSelectedPlace(place);
                          setSuggestions([]);

                        }}
                        className="p-3 hover:bg-white/5 cursor-pointer text-sm"
                      >

                        {place.name}

                      </div>

                    ))}

                  </div>

                )}

              </div>

            </div>

            <button
              onClick={handlePlanRoute}
              className="w-full bg-[#c8f135] text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2"
            >

              <Map size={18} />
              Plan Route

            </button>

          </motion.div>

          {journeySteps.length > 0 && (
            <JourneyFlow steps={journeySteps} />
          )}

        </div>

        <div>

          <div className="h-[420px] mb-6 rounded-2xl overflow-hidden">

            <MapView
              source={
                location
                  ? { lat: location.lat, lng: location.lng, name: "Your Location" }
                  : null
              }
              destination={destinationCoords}
              routeCoords={routeCoords}
            />

          </div>

          <div className="flex items-center justify-between mb-4">

            <h2 className="text-white font-bold text-xl">
              Optimized Routes
            </h2>

            <SlidersHorizontal size={18} className="text-white/40" />

          </div>

          <AnimatePresence>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {routes.map((route, i) => (

                <RouteCard
                  key={route.id}
                  route={route}
                  index={i}
                  isFastest={route.fastest}
                  onClick={() => openService(route)}
                />

              ))}

              <FastestRoute
                route={routes.find(r => r.fastest)}
                onClick={() => openService(routes.find(r => r.fastest))}
              />

            </div>

          </AnimatePresence>

        </div>

      </div>

    </div>

  );

}